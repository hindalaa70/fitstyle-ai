import ollama
from typing import List, Dict
import json
import re

class OllamaService:
    def __init__(self, base_url: str = "http://localhost:11434"):
        self.client = ollama.Client(host=base_url)
    
    def generate_response(self, prompt: str, model: str = "llama3.1") -> str:
        response = self.client.generate(
            model=model,
            prompt=prompt,
            stream=False
        )
        return response['response']
    
    def analyze_image(self, image_path: str, prompt: str, model: str = "llava") -> str:
        response = self.client.generate(
            model=model,
            prompt=prompt,
            images=[image_path],
            stream=False
        )
        return response['response']

    def generate_json(self, prompt: str, fallback, model: str = "llama3.1"):
        try:
            response = self.generate_response(prompt, model)
            return self._parse_json(response)
        except Exception:
            return fallback

    def analyze_person_image(self, image_path: str) -> Dict:
        prompt = """Analyze this person for fashion fit only. Return strict JSON with:
height, weight, skinTone, bodyType, details, faceFeatures.
Use short descriptive strings. Do not include markdown."""
        fallback = {
            "height": "Average",
            "weight": "medium",
            "skinTone": "neutral",
            "bodyType": "average",
            "details": "Balanced proportions suitable for versatile styling.",
            "faceFeatures": "Photo uploaded for local styling analysis."
        }

        try:
            response = self.analyze_image(image_path, prompt)
            return {**fallback, **self._parse_json(response)}
        except Exception:
            return fallback

    def analyze_product_image(self, image_path: str) -> Dict:
        prompt = """Analyze this clothing item for a luxury fashion catalog. Return strict JSON with:
name, category, description, price, fabric, occasion.
Do not include markdown."""
        fallback = {
            "name": "Local Atelier Piece",
            "category": "dress",
            "description": "Locally analyzed fashion item ready for catalog review.",
            "price": "$100",
            "fabric": "mixed fabric",
            "occasion": "casual"
        }

        try:
            response = self.analyze_image(image_path, prompt)
            return {**fallback, **self._parse_json(response)}
        except Exception:
            return fallback
    
    def recommend_outfits(self, body_type: str, skin_tone: str, occasion: str) -> List[Dict]:
        prompt = f"""Recommend 3 outfit styles for a {body_type} body type with {skin_tone} skin tone for a {occasion} occasion.
Return only a JSON array. Each item must have name, description, and colorPalette as an array of 2-4 color names."""
        fallback = [
            {"name": f"Classic {occasion} Suit", "description": f"Polished {occasion} styling tailored for a {body_type} silhouette.", "colorPalette": ["navy", "ivory"]},
            {"name": f"Soft {occasion} Edit", "description": f"Balanced pieces that flatter {skin_tone} undertones with easy movement.", "colorPalette": ["rose", "charcoal"]},
            {"name": f"Statement {occasion} Set", "description": "A confident layered look with a refined accessory finish.", "colorPalette": ["black", "gold"]}
        ]
        result = self.generate_json(prompt, fallback)
        return result if isinstance(result, list) else fallback

    def _parse_json(self, response: str):
        try:
            return json.loads(response)
        except json.JSONDecodeError:
            match = re.search(r"```(?:json)?\s*(.*?)\s*```", response, re.DOTALL)
            if match:
                return json.loads(match.group(1))

            start_candidates = [idx for idx in (response.find("{"), response.find("[")) if idx != -1]
            if not start_candidates:
                raise

            start = min(start_candidates)
            end = max(response.rfind("}"), response.rfind("]"))
            return json.loads(response[start:end + 1])

ollama_service = OllamaService()
