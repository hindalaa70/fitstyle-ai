import uvicorn
from fastapi import FastAPI, UploadFile, File
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel
from typing import List, Dict
import sqlite3
import json
import os
import sys
import tempfile

sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from services.ollama_service import ollama_service
from routes import auth, image, ollama, pdf

app = FastAPI(title="FitStyle AI", version="1.0.0")

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

app.include_router(auth.router, prefix="/api/auth", tags=["auth"])
app.include_router(image.router, prefix="/api/image", tags=["image"])
app.include_router(ollama.router, prefix="/api/ollama", tags=["ollama"])
app.include_router(pdf.router, prefix="/api/pdf", tags=["pdf"])

DATABASE = os.path.join(os.path.dirname(os.path.abspath(__file__)), "fitstyle.db")

class RecommendRequest(BaseModel):
    bodyType: str
    skinTone: str
    occasion: str

class ChatRequest(BaseModel):
    prompt: str
    model: str = "llama3.1"

def init_db():
    conn = sqlite3.connect(DATABASE)
    cursor = conn.cursor()
    cursor.execute("""
        CREATE TABLE IF NOT EXISTS users (
            id INTEGER PRIMARY KEY AUTOINCREMENT,
            email TEXT UNIQUE NOT NULL,
            password TEXT NOT NULL
        )
    """)
    cursor.execute("""
        CREATE TABLE IF NOT EXISTS products (
            id INTEGER PRIMARY KEY AUTOINCREMENT,
            name TEXT NOT NULL,
            category TEXT NOT NULL,
            price REAL NOT NULL,
            image_url TEXT,
            description TEXT
        )
    """)
    conn.commit()
    conn.close()

@app.on_event("startup")
def startup():
    init_db()

@app.get("/")
def read_root():
    return {"message": "FitStyle AI API"}

@app.post("/api/image/analyze")
async def analyze_image(file: UploadFile = File(...)):
    contents = await file.read()
    suffix = os.path.splitext(file.filename or "upload.jpg")[1] or ".jpg"
    temp_file = tempfile.NamedTemporaryFile(delete=False, suffix=suffix)
    try:
        temp_file.write(contents)
        temp_file.close()
        return ollama_service.analyze_person_image(temp_file.name)
    finally:
        try:
            os.remove(temp_file.name)
        except OSError:
            pass

@app.post("/api/image/product/analyze")
async def analyze_product_image(file: UploadFile = File(...)):
    contents = await file.read()
    suffix = os.path.splitext(file.filename or "product.jpg")[1] or ".jpg"
    temp_file = tempfile.NamedTemporaryFile(delete=False, suffix=suffix)
    try:
        temp_file.write(contents)
        temp_file.close()
        return ollama_service.analyze_product_image(temp_file.name)
    finally:
        try:
            os.remove(temp_file.name)
        except OSError:
            pass

@app.post("/api/image/recommend")
async def recommend_outfits(request: RecommendRequest):
    return ollama_service.recommend_outfits(request.bodyType, request.skinTone, request.occasion)

@app.get("/api/pdf/generate")
async def generate_pdf(body_type: str, recommendations: str):
    from io import BytesIO
    from reportlab.pdfgen import canvas
    from fastapi.responses import StreamingResponse
    
    buffer = BytesIO()
    c = canvas.Canvas(buffer, pagesize=(612, 792))
    width, height = 612, 792
    
    c.setFont("Helvetica-Bold", 24)
    c.drawString(100, height - 50, "Outfit Recommendations")
    
    c.setFont("Helvetica", 12)
    y = height - 100
    recs = json.loads(recommendations)
    for item in recs:
        c.drawString(100, y, f"- {item.get('name', 'Item')}")
        y -= 20
    
    c.save()
    buffer.seek(0)
    
    return StreamingResponse(
        buffer,
        media_type="application/pdf",
        headers={"Content-Disposition": "inline; filename=recommendations.pdf"}
    )

@app.post("/api/ollama/chat")
async def ollama_chat(request: ChatRequest):
    try:
        response = ollama_service.generate_response(request.prompt, request.model)
        return {"response": response}
    except Exception as e:
        return {"response": f"Local model not available: {str(e)}. Using fallback."}

if __name__ == "__main__":
    uvicorn.run(app, host="0.0.0.0", port=8000)
