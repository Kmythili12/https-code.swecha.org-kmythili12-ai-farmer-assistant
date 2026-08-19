import json
import os
from typing import List, Dict, Any, Tuple
from app.rag.vector_store import vector_store_instance
from app.schemas.domain import SourceItem
import logging

logger = logging.getLogger(__name__)

class RAGService:
    def __init__(self):
        self.vector_store = vector_store_instance

    def load_initial_agriculture_data(self, data_path: str):
        if not os.path.exists(data_path):
            logger.warning(f"Agriculture data file not found at {data_path}")
            return

        with open(data_path, "r", encoding="utf-8") as f:
            crops_data = json.load(f)

        documents = []
        for crop in crops_data:
            crop_name = crop.get("crop_name", "")
            telugu_name = crop.get("telugu_name", "")
            crop_id = crop.get("id", "")
            
            # Document chunk 1: Overview, Soil & Sowing
            doc1 = {
                "id": f"{crop_id}_overview",
                "title": f"{crop_name} ({telugu_name}) Cultivation Overview & Soil",
                "crop_id": crop_id,
                "source": "Agricultural Knowledge Base - Overview",
                "content": f"Crop: {crop_name} ({telugu_name}). Soil types: {', '.join(crop.get('soil_type', []))}. Seasons: {', '.join(crop.get('seasons', []))}. Sowing period: {crop.get('sowing_period', '')}. Ideal temp: {crop.get('ideal_temperature', '')}. Summary: {crop.get('summary', '')}"
            }
            documents.append(doc1)

            # Document chunk 2: Irrigation & Fertilizer
            doc2 = {
                "id": f"{crop_id}_fertilizer_irrigation",
                "title": f"{crop_name} Fertilizer & Irrigation Guidelines",
                "crop_id": crop_id,
                "source": "Agricultural Knowledge Base - Fertilizer & Irrigation",
                "content": f"Crop: {crop_name}. Fertilizer guidelines: {crop.get('fertilizer_guidelines', '')}. Irrigation advice: {crop.get('irrigation_advice', '')}. Water requirement: {crop.get('water_requirement', '')}."
            }
            documents.append(doc2)

            # Document chunk 3: Diseases & Pests & Precautions
            diseases_str = "; ".join([f"{d.get('name')}: {d.get('symptoms')} (Prevention: {d.get('prevention')})" for d in crop.get("common_diseases", [])])
            pests_str = ", ".join(crop.get("common_pests", []))
            doc3 = {
                "id": f"{crop_id}_diseases_pests",
                "title": f"{crop_name} Diseases, Pests & Safety Precautions",
                "crop_id": crop_id,
                "source": "Agricultural Knowledge Base - Protection & Safety",
                "content": f"Crop: {crop_name}. Common diseases: {diseases_str}. Pests: {pests_str}. Precautions: {crop.get('precautions', '')}."
            }
            documents.append(doc3)

        self.vector_store.add_documents(documents)
        logger.info(f"Ingested {len(documents)} document chunks into RAG pipeline.")

    def retrieve_relevant_context(self, query: str, top_k: int = 2) -> Tuple[str, List[SourceItem]]:
        retrieved = self.vector_store.search(query, top_k=top_k)
        if not retrieved:
            return "", []

        context_blocks = []
        sources = []
        for doc in retrieved:
            context_blocks.append(f"[{doc.get('title')}]: {doc.get('content')}")
            sources.append(SourceItem(
                title=doc.get("title", "Agricultural Guide"),
                source=doc.get("source", "Agricultural Knowledge Base"),
                snippet=doc.get("content", "")[:120] + "...",
                crop=doc.get("crop_id")
            ))

        context_str = "\n\n".join(context_blocks)
        return context_str, sources

rag_service = RAGService()
