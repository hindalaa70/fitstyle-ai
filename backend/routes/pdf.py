from fastapi import APIRouter
from fastapi.responses import StreamingResponse
from reportlab.pdfgen import canvas
from reportlab.lib.pagesizes import letter
from io import BytesIO

router = APIRouter()

@router.get("/generate")
async def generate_pdf(body_type: str, recommendations: list):
    buffer = BytesIO()
    c = canvas.Canvas(buffer, pagesize=letter)
    width, height = letter
    
    c.setFont("Helvetica-Bold", 24)
    c.drawString(100, height - 50, "Outfit Recommendations")
    
    c.setFont("Helvetica", 12)
    y = height - 100
    for item in recommendations:
        c.drawString(100, y, f"- {item.get('name', 'Item')}")
        y -= 20
    
    c.save()
    buffer.seek(0)
    
    return StreamingResponse(
        buffer,
        media_type="application/pdf",
        headers={"Content-Disposition": "inline; filename=recommendations.pdf"}
    )