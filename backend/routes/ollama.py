from fastapi import APIRouter
import sys
import os
sys.path.insert(0, os.path.dirname(os.path.dirname(os.path.abspath(__file__))))
from services.ollama_service import ollama_service

router = APIRouter()

@router.post("/chat")
async def chat(prompt: str, model: str = "llama3.1"):
    response = ollama_service.generate_response(prompt, model)
    return {"response": response}

@router.post("/vision")
async def vision(image_path: str, prompt: str, model: str = "llava"):
    response = ollama_service.analyze_image(image_path, prompt, model)
    return {"response": response}