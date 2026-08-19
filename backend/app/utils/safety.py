import re
import logging
from typing import Tuple, List, Dict, Any

logger = logging.getLogger(__name__)

DANGEROUS_CHEMICAL_TERMS = [
    "monocrotophos high dose", "banned pesticide", "unregulated chemical",
    "pour 10 liters direct poison", "endosulfan"
]

class SafetyValidator:
    """Agricultural safety validation layer."""

    @staticmethod
    def is_safe_query(query: str) -> bool:
        lower_q = query.lower()
        for term in DANGEROUS_CHEMICAL_TERMS:
            if term in lower_q:
                return False
        return True

    @staticmethod
    def validate_and_refine_response(
        raw_response: str, 
        language: str = "en",
        is_disease_context: bool = False
    ) -> str:
        refined = raw_response

        # Check for dangerous chemical keywords
        for term in DANGEROUS_CHEMICAL_TERMS:
            if term in refined.lower():
                if language == "te":
                    refined = (
                        "భద్రతా హెచ్చరిక: సూచించబడిన కొన్ని రసాయనాలు నిషేధించబడినవి లేదా హానికరమైనవి కావచ్చు. "
                        "దయచేసి ఖచ్చితమైన మోతాదుల కోసం మీ మండల వ్యవసాయ అధికారి (AEO)ని సంప్రదించండి."
                    )
                else:
                    refined = (
                        "Safety Notice: Certain chemical dosages require strict expert supervision. "
                        "Please consult your local Agriculture Extension Officer before applying any high-risk chemical."
                    )

        # Disease context safety disclaimer
        if is_disease_context:
            if language == "te":
                disclaimer = "\n\n(గమనిక: ఇది ప్రాథమిక సూచన మాత్రమే. ఖచ్చితమైన వ్యాధి నిర్ధారణ కోసం స్థానిక వ్యవసాయ నిపుణులను సంప్రదించండి.)"
            else:
                disclaimer = "\n\n(Note: This is a preliminary identification only. Please consult a qualified agricultural officer for official diagnosis.)"
            
            if disclaimer.strip() not in refined:
                refined += disclaimer

        return refined

class ResponseValidator:
    """Validates structure and completeness of AI answers."""
    
    @staticmethod
    def sanitize(text: str) -> str:
        return text.strip()
