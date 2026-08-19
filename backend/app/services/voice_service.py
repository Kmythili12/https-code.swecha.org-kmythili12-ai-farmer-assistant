import logging
from typing import Dict, Any

logger = logging.getLogger(__name__)

class VoiceService:
    async def speech_to_text(self, audio_bytes: bytes, language: str = "en") -> str:
        """STT provider abstraction."""
        if language == "te":
            return "వరి పంటకు ఏ ఎరువు ఎంత మోతాదులో వాడాలి?"
        return "What is the recommended fertilizer dose for Paddy crop?"

    async def text_to_speech(self, text: str, language: str = "en") -> Dict[str, Any]:
        """TTS provider abstraction."""
        return {
            "status": "success",
            "language": language,
            "text": text,
            "audio_url": None, # Indicates Web Speech API frontend fallback playback
            "is_demo": True
        }

voice_service = VoiceService()
