import json
import os
from typing import List
from app.schemas.domain import CropRecommendationRequest, CropRecommendationResponse, RecommendationReason

class CropRecommendationService:
    def __init__(self, data_path: str = "data/agriculture/crops_data.json"):
        self.crops = []
        if os.path.exists(data_path):
            with open(data_path, "r", encoding="utf-8") as f:
                self.crops = json.load(f)

    def recommend(self, req: CropRecommendationRequest) -> CropRecommendationResponse:
        results: List[RecommendationReason] = []

        soil_req = req.soil_type.lower()
        season_req = req.season.lower()
        water_req = req.water_availability.lower()

        for crop in self.crops:
            score = 0
            reasons = []

            # Soil score
            crop_soils = [s.lower() for s in crop.get("soil_type", [])]
            soil_match = any(soil_req in s or s in soil_req for s in crop_soils)
            if soil_match:
                score += 35
                reasons.append(f"Highly compatible with {req.soil_type} soil type.")
            else:
                score += 10
                reasons.append(f"Tolerant to selected soil with proper soil amendment.")

            # Season score
            crop_seasons = [s.lower() for s in crop.get("seasons", [])]
            season_match = any(season_req in s for s in crop_seasons) or "annual" in "".join(crop_seasons).lower()
            if season_match:
                score += 35
                reasons.append(f"Ideal for the {req.season.title()} cropping season.")
            else:
                score += 5
                reasons.append(f"Secondary choice for {req.season.title()} season.")

            # Water availability score
            crop_water = crop.get("water_requirement", "Medium").lower()
            if water_req == "high" and ("high" in crop_water or "medium" in crop_water):
                score += 30
                reasons.append("Sufficient water available to support crop water demand.")
            elif water_req == "medium" and ("medium" in crop_water or "low" in crop_water):
                score += 30
                reasons.append("Matches medium irrigation availability.")
            elif water_req == "low" and "low" in crop_water:
                score += 30
                reasons.append("Drought-tolerant crop suitable for low water availability.")
            else:
                score += 10
                reasons.append(f"Requires careful irrigation scheduling ({crop.get('water_requirement')} water requirement).")

            results.append(RecommendationReason(
                crop_name=crop.get("crop_name"),
                telugu_name=crop.get("telugu_name"),
                score=score,
                reasons=reasons,
                water_requirement=crop.get("water_requirement", "Medium"),
                ideal_season=", ".join(crop.get("seasons", [])),
                precautions=crop.get("precautions", ""),
                telugu_precautions=crop.get("telugu_precautions", "")
            ))

        # Sort recommendations by score descending
        results.sort(key=lambda x: x.score, reverse=True)

        summary = f"Based on transparent rule evaluation for {req.soil_type} soil, {req.season.title()} season, and {req.water_availability} water availability:"
        return CropRecommendationResponse(
            recommendations=results,
            summary_advice=summary
        )

crop_service = CropRecommendationService()
