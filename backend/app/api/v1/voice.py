from fastapi import APIRouter, UploadFile, File, Form
from app.services.voice_service import voice_service

router = APIRouter()

@router.post("/voice/stt")
async def speech_to_text(file: UploadFile = File(...), language: str = Form("en")):
    contents = await file.read()
    text = await voice_service.speech_to_text(contents, language=language)
    return {"text": text, "language": language}

@router.post("/voice/tts")
async def text_to_speech(text: str = Form(...), language: str = Form("en")):
    return await voice_service.text_to_speech(text, language=language)
