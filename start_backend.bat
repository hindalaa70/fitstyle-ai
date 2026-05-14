@echo off
cd /d "C:\Users\DPQUSD250111\Downloads\fitstyle-ai (3)\backend"
python -c "import uvicorn; uvicorn.run('main:app', host='0.0.0.0', port=8000)"