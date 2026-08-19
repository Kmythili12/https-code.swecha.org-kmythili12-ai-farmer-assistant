import logging
from typing import Dict, Any
from app.schemas.domain import DiseaseAnalysisResponse

logger = logging.getLogger(__name__)

class DiseaseDetectionService:
    """Disease detection service with transparent demo analysis & safety disclaimers."""

    async def analyze_crop_image(self, filename: str, content_type: str, image_bytes: bytes) -> DiseaseAnalysisResponse:
        filename_lower = filename.lower()

        if "tomato" in filename_lower:
            return DiseaseAnalysisResponse(
                crop="Tomato",
                possible_disease="Early Blight (Alternaria solani)",
                telugu_name="టమాటా ఆకు మచ్చ తెగులు",
                confidence=0.87,
                symptoms=[
                    "Dark brown spots with concentric target-like rings on lower mature leaves.",
                    "Yellowing of leaf tissue surrounding primary lesions.",
                    "Stem lesions leading to premature leaf drop."
                ],
                management=[
                    "Remove and destroy infected lower leaves.",
                    "Avoid overhead watering; use drip irrigation to keep foliage dry.",
                    "Apply copper-based protective spray under guidance of local agricultural extension officer."
                ],
                warning="IMPORTANT SAFETY NOTICE: This is a preliminary computer vision analysis based on visual patterns. Always verify with local Krishi Vigyan Kendra (KVK) officers before applying chemical sprays.",
                is_demo=True
            )
        elif "cotton" in filename_lower:
            return DiseaseAnalysisResponse(
                crop="Cotton",
                possible_disease="Bollworm Damage / Leaf Curl Virus",
                telugu_name="పత్తి గులాబీ రంగు పురుగు / ఆకు ముడుత తెగులు",
                confidence=0.82,
                symptoms=[
                    "Upward curling of young leaf margins.",
                    "Vein thickening on leaf undersides.",
                    "Small rosette-like flowers."
                ],
                management=[
                    "Install yellow sticky traps for whitefly vector monitoring.",
                    "Spray Neem seed kernel extract (NSKE 5%) as an organic preventive measure.",
                    "Maintain field hygiene by destroying crop residues post harvest."
                ],
                warning="IMPORTANT SAFETY NOTICE: This analysis is a helper tool for early detection. Do not apply unverified chemical mixtures.",
                is_demo=True
            )
        else:
            # Default paddy/general crop mock result
            return DiseaseAnalysisResponse(
                crop="Paddy / Rice",
                possible_disease="Paddy Leaf Blast (Pyricularia oryzae)",
                telugu_name="వరి అగ్గి తెగులు (బ్లాస్ట్)",
                confidence=0.89,
                symptoms=[
                    "Spindle-shaped (diamond-like) lesions with grayish-white centers and reddish-brown margins.",
                    "Lesions enlarge and coalesce causing leaf desiccation.",
                    "Nodal infection leading to stem breakage in advanced stages."
                ],
                management=[
                    "Avoid excessive Nitrogen fertilizer application.",
                    "Maintain 2-5 cm standing water in paddy fields.",
                    "Use certified disease-resistant seed varieties for the next sowing cycle."
                ],
                warning="IMPORTANT SAFETY NOTICE: This result represents a POSSIBLE identification based on uploaded visual symptoms. Please present this image to your nearest Agriculture Extension Officer (AEO) for field confirmation.",
                is_demo=True
            )

disease_service = DiseaseDetectionService()
