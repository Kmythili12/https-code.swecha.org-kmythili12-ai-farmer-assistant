from fastapi import APIRouter, UploadFile, File, HTTPException
from app.schemas.domain import DiseaseAnalysisResponse
from app.services.disease_service import disease_service

router = APIRouter()

@router.post("/disease/analyze", response_model=DiseaseAnalysisResponse)
async def analyze_disease(file: UploadFile = File(...)):
    if not file.content_type.startswith("image/"):
        raise HTTPException(status_code=400, detail="Uploaded file must be an image (JPEG, PNG, WebP)")
    
    contents = await file.read()
    if len(contents) == 0:
        raise HTTPException(status_code=400, detail="Uploaded file is empty")

    return await disease_service.analyze_crop_image(
        filename=file.filename or "leaf.jpg",
        content_type=file.content_type,
        image_bytes=contents
    )
