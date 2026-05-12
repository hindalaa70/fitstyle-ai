from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from routers import analysis, tryon

app = FastAPI(
    title="FitStyle AI API",
    version="1.0.0"
)

app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:3000", "http://localhost:3001"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

app.include_router(analysis.router)
app.include_router(tryon.router)

@app.get("/")
def root():
    return {"message": "FitStyle AI API 🎉", "status": "running"}