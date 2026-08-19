from fastapi import APIRouter
from app.schemas.domain import IngestResponse
from app.rag.rag_service import rag_service

router = APIRouter()

@router.post("/rag/ingest", response_model=IngestResponse)
async def ingest_documents():
    rag_service.load_initial_agriculture_data("data/agriculture/crops_data.json")
    return IngestResponse(status="success", documents_ingested=len(rag_service.vector_store.documents))
