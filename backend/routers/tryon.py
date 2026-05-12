from fastapi import APIRouter, HTTPException
from pydantic import BaseModel
from services.virtual_tryon import try_on_garment

router = APIRouter(prefix="/api", tags=["TryOn"])

class TryOnRequest(BaseModel):
    person_image:       str
    garment_image_url:  str
    garment_description: str

@router.post("/tryon")
async def virtual_try_on(request: TryOnRequest):
    print(f"🎯 Try-on request for: {request.garment_description}")
    result = try_on_garment(
        request.person_image,
        request.garment_image_url,
        request.garment_description
    )
    if result["success"]:
        return result
    else:
        raise HTTPException(status_code=500, detail=result.get("error", "Try-on failed"))