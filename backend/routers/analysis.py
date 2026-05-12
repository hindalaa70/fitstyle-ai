from fastapi import APIRouter, File, UploadFile, HTTPException
import base64
from services.body_analysis import analyze_body_shape

router = APIRouter(prefix="/api", tags=["Analysis"])

@router.post("/analyze")
async def analyze_image(file: UploadFile = File(...)):
    try:
        contents = await file.read()
        image_base64 = base64.b64encode(contents).decode("utf-8")
        result = analyze_body_shape(image_base64)
        return {"success": True, "analysis": result}
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))