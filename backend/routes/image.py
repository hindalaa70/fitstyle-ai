from fastapi import APIRouter, UploadFile, File, HTTPException
from pydantic import BaseModel
import sys
import os
sys.path.insert(0, os.path.dirname(os.path.dirname(os.path.abspath(__file__))))
# from services.pose_service import pose_service
from services.ollama_service import ollama_service
from models.database import get_db
import base64

router = APIRouter()

class RecommendRequest(BaseModel):
    bodyType: str
    skinTone: str
    occasion: str

@router.post("/analyze")
async def analyze_image(file: UploadFile = File(...)):
    contents = await file.read()
    image_path = f"temp_{file.filename}"
    with open(image_path, "wb") as f:
        f.write(contents)
    
    try:
        return ollama_service.analyze_person_image(image_path)
    finally:
        os.remove(image_path)

@router.post("/recommend")
async def recommend_outfits(request: RecommendRequest):
    recommendations = ollama_service.recommend_outfits(request.bodyType, request.skinTone, request.occasion)
    return recommendations
