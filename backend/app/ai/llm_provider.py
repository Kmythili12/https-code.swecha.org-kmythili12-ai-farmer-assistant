import logging
import os
import httpx
from typing import List, Dict, Any, Optional
from app.core.config import settings

logger = logging.getLogger(__name__)

class LLMConfigurationError(RuntimeError):
    pass

class BaseLLMProvider:
    is_demo = True

    async def generate_response(self, prompt: str, system_prompt: str, language: str = "en") -> str:
        raise NotImplementedError

class MockLLMProvider(BaseLLMProvider):
    """Canned offline responses for local development and demo mode."""

    async def generate_response(self, prompt: str, system_prompt: str, language: str = "en") -> str:
        lower_prompt = prompt.lower()
        
        # Check if context was passed in system prompt
        context_str = ""
        if "Context Information:" in system_prompt or "వ్యవసాయ సమాచారం:" in system_prompt:
            context_str = system_prompt

        if language == "te":
            if "ఎరువు" in lower_prompt or "fertilizer" in lower_prompt or "వరి" in lower_prompt or "paddy" in lower_prompt:
                return (
                    "వరి పంటకు ఎన్.పి.కె (NPK) నిష్పత్తి 120:60:60 కిలోలు/హెక్టారుకు సమతుల్యంగా వాడాలి. "
                    "నత్రజని (Nitrogen) ఎరువును 3 విడతలుగా (నారు నాటేటప్పుడు 50%, పిలకలు వేసే దశలో 25%, చిరుపొట్ట దశలో 25%) వేయడం మంచిది. "
                    "మరిన్ని వివరాల కోసం మీ స్థానిక వ్యవసాయ అధికారి (AEO)ని సంప్రదించండి."
                )
            elif "నీరు" in lower_prompt or "irrigation" in lower_prompt or "తడి" in lower_prompt:
                return (
                    "పిలక దశ మరియు పూత దశలో పొలంలో 2-5 సెం.మీ నీరు నిల్వ ఉండేలా చూసుకోండి. "
                    "కోతకు 10 రోజుల ముందు పొలంలో నీటిని పూర్తిగా తీసివేయాలి."
                )
            elif "తెగులు" in lower_prompt or "disease" in lower_prompt or "పురుగు" in lower_prompt:
                return (
                    "తెగులు నివారణకు పంట మార్పిడి పద్ధతులు పాటించాలి మరియు ఆర్గానిక్ నియంత్రణ పద్ధతులు ఉపయోగించాలి. "
                    "తీవ్రమైన పురుగుల ప్రభావం ఉంటే రసాయన పురుగుమందుల మోతాదు కోసం సమీప కేవీకే (KVK) నిపుణులను సంప్రదించండి."
                )
            else:
                return (
                    "నమస్తే! మీ వ్యవసాయ ప్రశ్నకు ధన్యవాదాలు. పంటల సాగు, నీటి యాజమాన్యం, ఎరువుల సమతుల్యత మరియు వాతావరణ ఆధారిత సలహాల కొరకు నేను సిద్ధంగా ఉన్నాను. "
                    "సరైన దిగుబడి కోసం నేల పరీక్ష కార్డు ప్రకారం ఎరువులు వాడటం శ్రేయస్కరం."
                )
        else:
            if "fertilizer" in lower_prompt or "paddy" in lower_prompt or "rice" in lower_prompt:
                return (
                    "For Paddy, the recommended NPK ratio is 120:60:60 kg/ha. "
                    "Apply Nitrogen in 3 split doses: 50% basal dose during transplanting, 25% at active tillering stage, and 25% at panicle initiation stage. "
                    "Ensure phosphorus and potassium are applied basal. Consult your local Agriculture Extension Officer for micro-nutrient recommendations."
                )
            elif "water" in lower_prompt or "irrigation" in lower_prompt:
                return (
                    "Maintain 2-5 cm of standing water during tillering and flowering stages for paddy. "
                    "Drain water completely 10 days before harvesting to facilitate uniform grain drying."
                )
            elif "disease" in lower_prompt or "pest" in lower_prompt or "spray" in lower_prompt:
                return (
                    "Identify the disease symptoms carefully. For fungal spots, field sanitation and balanced nitrogen application help reduce spread. "
                    "Avoid applying high chemical pesticide doses without verification from certified Krishi Vigyan Kendra (KVK) experts."
                )
            else:
                return (
                    "Hello! Based on agricultural guidelines, maintaining balanced NPK fertilization, proper irrigation scheduling, "
                    "and monitoring pests early are vital for optimal crop yields. Please refer to the specific crop section or consult local agricultural extensions for tailored support."
                )

class OpenAIProvider(BaseLLMProvider):
    is_demo = False

    def __init__(self, api_key: str, model: str = "gpt-4o-mini"):
        self.api_key = api_key
        self.model = model
        self.url = "https://api.openai.com/v1/chat/completions"

    async def generate_response(self, prompt: str, system_prompt: str, language: str = "en") -> str:
        headers = {
            "Authorization": f"Bearer {self.api_key}",
            "Content-Type": "application/json"
        }
        payload = {
            "model": self.model,
            "messages": [
                {"role": "system", "content": system_prompt},
                {"role": "user", "content": prompt}
            ],
            "temperature": 0.3
        }
        async with httpx.AsyncClient(timeout=45.0) as client:
            resp = await client.post(self.url, json=payload, headers=headers)
            resp.raise_for_status()
            data = resp.json()
            answer = data["choices"][0]["message"]["content"]
            if not isinstance(answer, str) or not answer.strip():
                raise RuntimeError("The LLM provider returned an empty answer.")
            return answer.strip()

def get_llm_provider() -> BaseLLMProvider:
    provider = settings.LLM_PROVIDER.strip().lower()
    if provider == "mock":
        return MockLLMProvider()
    if provider == "openai":
        api_key = (settings.LLM_API_KEY or os.getenv("OPENAI_API_KEY") or "").strip()
        if not api_key:
            raise LLMConfigurationError(
                "OpenAI is selected but neither LLM_API_KEY nor OPENAI_API_KEY is configured."
            )
        return OpenAIProvider(api_key=api_key, model=settings.LLM_MODEL)
    raise LLMConfigurationError(
        f"Unsupported LLM_PROVIDER '{settings.LLM_PROVIDER}'. Choose 'openai' or 'mock'."
    )
