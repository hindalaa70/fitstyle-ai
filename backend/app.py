from flask import Flask, request, jsonify, send_file
from flask_cors import CORS
import sqlite3
import json
import os
import io

app = Flask(__name__)
CORS(app)

DATABASE = "fitstyle.db"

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
    conn.commit()
    conn.close()

@app.route("/")
def read_root():
    return {"message": "FitStyle AI API"}

@app.route("/api/image/analyze", methods=["POST"])
def analyze_image():
    if 'file' not in request.files:
        return {"error": "No file"}, 400
    file = request.files['file']
    return {
        "bodyType": "average",
        "height": "Average",
        "skinTone": "warm",
        "weight": "medium"
    }

@app.route("/api/image/recommend", methods=["POST"])
def recommend_outfits():
    data = request.json
    occasion = data.get("occasion", "casual")
    return [
        {"name": f"Classic {occasion} Suit", "description": f"Elegant {occasion} outfit", "colorPalette": ["navy", "white"]},
        {"name": f"Casual {occasion} Dress", "description": f"Comfortable {occasion} wear", "colorPalette": ["beige", "tan"]},
        {"name": f"Formal {occasion} Set", "description": f"Premium {occasion} attire", "colorPalette": ["black", "gold"]}
    ]

@app.route("/api/pdf/generate", methods=["GET"])
def generate_pdf():
    from reportlab.pdfgen import canvas
    recommendations = request.args.get("recommendations", '[{"name": "Test", "description": "Test"}]')
    buffer = io.BytesIO()
    c = canvas.Canvas(buffer, pagesize=(612, 792))
    c.setFont("Helvetica-Bold", 24)
    c.drawString(100, 700, "Outfit Recommendations")
    c.setFont("Helvetica", 12)
    y = 650
    for item in json.loads(recommendations):
        c.drawString(100, y, f"- {item.get('name', 'Item')}")
        y -= 20
    c.save()
    buffer.seek(0)
    return send_file(buffer, as_attachment=True, download_name="recommendations.pdf", mimetype="application/pdf")

@app.route("/api/ollama/chat", methods=["POST"])
def ollama_chat():
    data = request.json
    prompt = data.get("prompt", "")
    try:
        import ollama
        client = ollama.Client(host="http://localhost:11434")
        response = client.generate(model="llama3.1", prompt=prompt, stream=False)
        return {"response": response['response']}
    except Exception as e:
        return {"response": f"Local model not available: {str(e)}"}

if __name__ == "__main__":
    init_db()
    app.run(host="0.0.0.0", port=8080, debug=True)