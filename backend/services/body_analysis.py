from openai import OpenAI
import os, json
from dotenv import load_dotenv
from pathlib import Path
from dotenv import load_dotenv
# Load .env with absolute path
env_path = Path(__file__).parent.parent / '.env'
load_dotenv(dotenv_path=env_path, override=True)

client = OpenAI(
    api_key=os.getenv("GROK_API_KEY"),
    base_url="https://api.x.ai/v1"
)

BODY_SHAPE_RULES = {
    "hourglass": {
        "icon": "⌛",
        "tip": "Your balanced proportions suit fitted silhouettes beautifully.",
        "recommended_sections": ["DRESSES", "TOPS"],
        "styles": ["wrap dresses", "fitted blazers", "bodycon dresses", "high-waist pants"],
        "avoid": "boxy or shapeless cuts"
    },
    "pear": {
        "icon": "🍐",
        "tip": "Draw attention upward with structured tops and flowing A-line bottoms.",
        "recommended_sections": ["TOPS", "DRESSES"],
        "styles": ["A-line skirts", "wide-leg pants", "boat neck tops", "structured blazers"],
        "avoid": "skinny pants or tight skirts"
    },
    "apple": {
        "icon": "🍎",
        "tip": "Empire waist and V-necklines create an elegant elongating effect.",
        "recommended_sections": ["DRESSES", "TOPS"],
        "styles": ["empire waist dresses", "v-neck tops", "wrap dresses"],
        "avoid": "tight waistbands or crop tops"
    },
    "rectangle": {
        "icon": "▭",
        "tip": "Create curves with layering and belts to define your silhouette.",
        "recommended_sections": ["TOPS", "BOTTOMS", "DRESSES"],
        "styles": ["ruffled tops", "peplum tops", "belted dresses", "layered looks"],
        "avoid": "straight shapeless cuts"
    },
    "inverted_triangle": {
        "icon": "▽",
        "tip": "Balance your silhouette with fuller skirts and statement bottoms.",
        "recommended_sections": ["BOTTOMS", "SHOES"],
        "styles": ["A-line skirts", "flared pants", "wide-leg trousers"],
        "avoid": "shoulder pads or puff sleeves"
    }
}

def analyze_body_shape(image_base64: str) -> dict:
    try:
        response = client.chat.completions.create(
            model="grok-2-vision-latest",
            messages=[{
                "role": "user",
                "content": [
                    {
                        "type": "image_url",
                        "image_url": {
                            "url": f"data:image/jpeg;base64,{image_base64}"
                        }
                    },
                    {
                        "type": "text",
                        "text": """You are a professional fashion stylist.
Analyze this person's body shape from the photo.
Return ONLY valid JSON, no markdown, no explanation:
{
  "body_shape": "hourglass or pear or apple or rectangle or inverted_triangle",
  "confidence": 0.85,
  "estimated_size": "XS or S or M or L or XL",
  "shoulder_width": "narrow or medium or broad",
  "hip_width": "narrow or medium or wide",
  "waist": "defined or moderate or undefined",
  "analysis_note": "one professional sentence about their figure"
}"""
                    }
                ]
            }],
            max_tokens=300
        )

        result = response.choices[0].message.content.strip()

        # Clean markdown if present
        if "```" in result:
            parts = result.split("```")
            result = parts[1] if len(parts) > 1 else parts[0]
            if result.startswith("json"):
                result = result[4:]

        data = json.loads(result.strip())
        shape = data.get("body_shape", "rectangle")
        data["rules"] = BODY_SHAPE_RULES.get(shape, BODY_SHAPE_RULES["rectangle"])
        return data

    except Exception as e:
        print(f"Body analysis error: {e}")
        return {
            "body_shape": "rectangle",
            "confidence": 0.7,
            "estimated_size": "M",
            "shoulder_width": "medium",
            "hip_width": "medium",
            "waist": "moderate",
            "analysis_note": "Classic proportions that suit many styles.",
            "rules": BODY_SHAPE_RULES["rectangle"]
        }