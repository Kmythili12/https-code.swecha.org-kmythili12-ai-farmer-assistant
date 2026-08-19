import logging
import json
from pathlib import Path
from typing import List, Dict, Any
from app.schemas.domain import CropRecommendationRequest, CropRecommendationResponse, RecommendationReason

logger = logging.getLogger(__name__)

class CropRecommendationEngine:
    def __init__(self):
        self.crops_data = self._load_crops_data()

    def _load_crops_data(self) -> List[Dict[str, Any]]:
        base_dir = Path(__file__).resolve().parent.parent.parent.parent
        data_path = base_dir / "data" / "agriculture" / "crops_data.json"

        if not data_path.exists():
            logger.warning(f"Crops data file not found at {data_path}, using fallback.")
            return []

        try:
            with open(data_path, "r", encoding="utf-8") as f:
                return json.load(f)
        except Exception as e:
            logger.error(f"Error loading crops_data.json: {e}")
            return []

    def recommend(self, req: Any) -> CropRecommendationResponse:
        if hasattr(req, "soil_type"):
            soil_type = req.soil_type
            season = req.season
            water_availability = req.water_availability
        else:
            soil_type = "red"
            season = "kharif"
            water_availability = "medium"

        soil_type_norm = soil_type.lower().strip()
        season_norm = season.lower().strip()
        water_norm = water_availability.lower().strip()

        results = []
        for crop in self.crops_data:
            score = 50
            reasons = []

            # 1. Soil Match Check
            crop_soils = [s.lower() for s in crop.get("soil_type", [])]
            if any(soil_type_norm in s for s in crop_soils):
                score += 25
                reasons.append(f"Highly compatible with {soil_type} soil type.")
            else:
                reasons.append(f"Tolerant to selected soil with proper soil amendment.")

            # 2. Season Match Check
            crop_seasons = [s.lower() for s in crop.get("seasons", [])]
            if any(season_norm in s for s in crop_seasons) or "annual / perennial" in [s.lower() for s in crop.get("seasons", [])]:
                score += 15
                reasons.append(f"Ideal for the {season.capitalize()} cropping season.")

            # 3. Water Requirement Check
            req_w = crop.get("water_requirement", "Medium").lower()
            if water_norm == "high" and "high" in req_w:
                score += 10
                reasons.append("Sufficient water available for high water-demand crop.")
            elif water_norm == "medium" and ("medium" in req_w or "low to medium" in req_w):
                score += 10
                reasons.append("Matches medium irrigation availability.")
            elif water_norm == "low" and ("low" in req_w or "low to medium" in req_w):
                score += 10
                reasons.append("Drought-tolerant crop suitable for rainfed / low-water condition.")
            elif "very high" in req_w:
                reasons.append("Requires careful irrigation scheduling (Very High water requirement).")

            results.append(RecommendationReason(
                crop_name=crop.get("crop_name"),
                telugu_name=crop.get("telugu_name"),
                score=min(100, score),
                reasons=reasons,
                water_requirement=crop.get("water_requirement", "Medium"),
                telugu_water_requirement=crop.get("telugu_water_requirement", "మధ్యస్థం"),
                ideal_season=", ".join(crop.get("seasons", [])),
                telugu_seasons=crop.get("telugu_seasons", "ఖరీఫ్"),
                precautions=crop.get("precautions", ""),
                telugu_precautions=crop.get("telugu_precautions", "")
            ))

        # Sort recommendations by score descending
        results.sort(key=lambda x: x.score, reverse=True)

        summary = f"Evaluated {len(results)} crops against soil: '{soil_type}', season: '{season}', water: '{water_availability}'."
        return CropRecommendationResponse(
            recommendations=results,
            summary_advice=summary
        )

crop_service = CropRecommendationEngine()
crop_engine = crop_service
