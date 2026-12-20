import logging
import httpx
from fastapi import APIRouter, HTTPException
from app.schemas.domain import ChatRequest, ChatResponse
from app.ai.prompts import SYSTEM_PROMPT_EN, SYSTEM_PROMPT_TE
from app.ai.llm_provider import LLMConfigurationError, get_llm_provider
from app.rag.rag_service import rag_service
from app.utils.safety import SafetyValidator
from app.services.profile_service import profile_service

router = APIRouter()
logger = logging.getLogger(__name__)

@router.post("/chat", response_model=ChatResponse)
async def chat_endpoint(req: ChatRequest):
    if not req.message or not req.message.strip():
        raise HTTPException(status_code=400, detail="Message cannot be empty")

    if not SafetyValidator.is_safe_query(req.message):
        return ChatResponse(
            answer="హెచ్చరిక: మీ సందేశంలో కొన్ని ప్రమాదకరమైన రసాయనాలు ఉన్నాయి. దయచేసి మండల వ్యవసాయ అధికారిని సంప్రదించండి." if req.language == "te" else "Warning: Your message contains safety-restricted chemical terms. Please consult an authorized Agriculture Extension Officer.",
            language=req.language,
            sources=[],
            is_demo=True
        )

    # Detect language (force Telugu if requested language is 'te' or Telugu keywords are present)
    lang = req.language.lower()
    if lang == "te" or any(w in req.message for w in ["వరి", "ఎరువు", "పంట", "తెగులు", "నీరు", "వేరుశనగ", "పత్తి", "మొక్కజొన్న", "చేనికి"]):
        lang = "te"

    # Farmer profile customization
    profile = req.farmer_profile or profile_service.get_profile().model_dump()
    prof_str = f"Soil: {profile.get('soil_type')}, Location: {profile.get('location')}, District: {profile.get('district')}, Crops: {profile.get('major_crops')}"

    # RAG Retrieval
    context_str, sources = rag_service.retrieve_relevant_context(req.message, top_k=2)

    # Prompt Selection
    system_template = SYSTEM_PROMPT_TE if lang == "te" else SYSTEM_PROMPT_EN
    system_prompt = system_template.format(
        farmer_profile=prof_str,
        context=context_str if context_str else "లభ్యమైన సమాచారం లేదు." if lang == "te" else "No additional documents retrieved.",
        question=req.message
    )

    # LLM Generation
    try:
        llm = get_llm_provider()
    except LLMConfigurationError as exc:
        raise HTTPException(status_code=503, detail=str(exc)) from exc

    try:
        raw_answer = await llm.generate_response(
            prompt=req.message,
            system_prompt=system_prompt,
            language=lang
        )
    except httpx.TimeoutException as exc:
        logger.warning("LLM provider request timed out.")
        raise HTTPException(status_code=504, detail="The AI provider timed out.") from exc
    except httpx.HTTPStatusError as exc:
        logger.warning("LLM provider returned HTTP %s.", exc.response.status_code)
        raise HTTPException(
            status_code=502,
            detail="The AI provider rejected the request. Check the provider configuration and API key."
        ) from exc
    except httpx.RequestError as exc:
        logger.warning("Could not reach the LLM provider.")
        raise HTTPException(status_code=502, detail="The AI provider is unreachable.") from exc

    # Safety Refinement
    final_answer = SafetyValidator.validate_and_refine_response(raw_answer, language=lang)

    return ChatResponse(
        answer=final_answer,
        language=lang,
        sources=sources,
        session_id=req.session_id or "session_default",
        is_demo=getattr(llm, "is_demo", True)
    )
