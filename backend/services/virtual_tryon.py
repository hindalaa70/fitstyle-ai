import os
import base64
import httpx
import tempfile
import time
from pathlib import Path
from dotenv import load_dotenv

# ===== Load .env =====
env_path = Path(__file__).parent.parent / '.env'
load_dotenv(dotenv_path=env_path, override=True)

HF_TOKEN = os.getenv("HF_TOKEN")
print(f"🤗 HF Token: {'YES - ' + HF_TOKEN[:8] if HF_TOKEN else 'NO'}")

if HF_TOKEN:
    os.environ["HUGGING_FACE_HUB_TOKEN"] = HF_TOKEN
    os.environ["HF_TOKEN"] = HF_TOKEN


# ===================================================
# HELPERS
# ===================================================

def save_person_image(b64: str) -> str:
    """Save and resize person image for AI processing"""
    if "base64," in b64:
        b64 = b64.split("base64,")[1]
    data = base64.b64decode(b64)

    from PIL import Image
    import io as io_mod

    img    = Image.open(io_mod.BytesIO(data)).convert("RGB")
    w, h   = img.size
    min_w  = 512
    min_h  = 768

    # Resize if too small
    if w < min_w or h < min_h:
        ratio = max(min_w / w, min_h / h)
        new_w = int(w * ratio)
        new_h = int(h * ratio)
        img   = img.resize((new_w, new_h), Image.LANCZOS)
        print(f"  📐 Resized person: {w}x{h} → {new_w}x{new_h}")

    buf = io_mod.BytesIO()
    img.save(buf, format="JPEG", quality=95)
    buf.seek(0)
    data = buf.read()

    tmp = tempfile.NamedTemporaryFile(delete=False, suffix=".jpg")
    tmp.write(data)
    tmp.close()
    print(f"👤 Person: {len(data):,} bytes → {tmp.name}")
    return tmp.name


def download_and_prepare_garment(url: str) -> str:
    """
    Download garment and place on white 768x1024 canvas.
    IDM-VTON works best with garments on white background.
    """
    headers  = {"User-Agent": "Mozilla/5.0 (Windows NT 10.0; Win64; x64)"}
    base_url = url.split('?')[0]
    urls     = [
        url,
        base_url + '?w=768&fit=crop&q=90',
        base_url + '?w=500&fit=crop&q=90',
        base_url + '?w=500&q=90',
        base_url + '?w=400&q=90',
        base_url,
    ]

    seen, unique = set(), []
    for u in urls:
        if u not in seen:
            seen.add(u)
            unique.append(u)

    last_error   = None
    garment_data = None

    for try_url in unique:
        try:
            print(f"  📥 {try_url[:65]}...")
            resp = httpx.get(
                try_url, timeout=30,
                follow_redirects=True, headers=headers
            )
            if resp.status_code == 200 and len(resp.content) > 1000:
                garment_data = resp.content
                print(f"👗 Downloaded: {len(garment_data):,} bytes")
                break
            print(f"  ⚠️  HTTP {resp.status_code}")
            last_error = f"HTTP {resp.status_code}"
        except Exception as e:
            last_error = str(e)
            print(f"  ❌ {e}")

    if not garment_data:
        raise Exception(f"All garment URLs failed: {last_error}")

    # Place garment on white 768x1024 canvas (ideal for IDM-VTON)
    from PIL import Image
    import io as io_mod

    img      = Image.open(io_mod.BytesIO(garment_data)).convert("RGBA")
    w, h     = img.size
    target_w = 768
    target_h = 1024
    canvas   = Image.new("RGB", (target_w, target_h), (255, 255, 255))

    # Scale to 85% of canvas maintaining aspect ratio
    scale   = min(target_w / w, target_h / h) * 0.85
    new_w   = int(w * scale)
    new_h   = int(h * scale)
    resized = img.resize((new_w, new_h), Image.LANCZOS)

    # Center on canvas
    off_x = (target_w - new_w) // 2
    off_y = (target_h - new_h) // 2

    if resized.mode == 'RGBA':
        canvas.paste(resized, (off_x, off_y), resized)
    else:
        canvas.paste(resized.convert("RGB"), (off_x, off_y))

    buf = io_mod.BytesIO()
    canvas.save(buf, format="JPEG", quality=95)
    buf.seek(0)
    prepared = buf.read()

    tmp = tempfile.NamedTemporaryFile(delete=False, suffix=".jpg")
    tmp.write(prepared)
    tmp.close()
    print(f"👗 Garment prepared: {len(prepared):,} bytes "
          f"({target_w}x{target_h} white bg)")
    return tmp.name


def extract_b64(result) -> str:
    """Extract base64 string from any Gradio result format"""
    print(f"📦 Result type : {type(result)}")
    print(f"📦 Result value: {str(result)[:400]}")

    def read_path(p):
        if not p or str(p).lower() in ['none', '']:
            return None
        p = str(p)
        if os.path.exists(p):
            with open(p, 'rb') as f:
                data = f.read()
            if len(data) > 1000:
                print(f"  ✅ File: {len(data):,} bytes")
                return base64.b64encode(data).decode()
        if p.startswith('http'):
            try:
                r = httpx.get(p, timeout=60)
                if len(r.content) > 1000:
                    print(f"  ✅ URL: {len(r.content):,} bytes")
                    return base64.b64encode(r.content).decode()
            except Exception as e:
                print(f"  URL error: {e}")
        return None

    candidates = []
    if isinstance(result, (list, tuple)):
        for item in result:
            if isinstance(item, dict):
                for key in ['url', 'path', 'image', 'value', 'name']:
                    if item.get(key):
                        candidates.append(item[key])
            elif isinstance(item, (list, tuple)):
                for sub in item:
                    if sub:
                        candidates.append(str(sub))
            elif item:
                candidates.append(str(item))
    elif isinstance(result, dict):
        for key in ['url', 'path', 'image', 'value', 'name']:
            if result.get(key):
                candidates.append(result[key])
    elif result:
        candidates.append(str(result))

    print(f"📍 Candidates: {candidates[:3]}")
    for p in candidates:
        b64 = read_path(p)
        if b64:
            return b64

    raise Exception(f"No image in result: {str(result)[:200]}")


# ===================================================
# IDM-VTON MIRROR SPACES
# ===================================================

IDM_SPACES = [
    "Nymbo/Virtual-Try-On",
    "yisol/IDM-VTON",
    "yisol/IDM-VTON-DC",
    "multimodalart/virtual-try-on",
]


def try_idmvton_space(
    space: str,
    person_path: str,
    garment_path: str,
    desc: str
) -> str:
    from gradio_client import Client, handle_file

    print(f"  🔗 Connecting to {space}...")
    try:
        client = Client(space, hf_token=HF_TOKEN)
    except TypeError:
        client = Client(space)

    print(f"  🚀 Running try-on: {desc[:40]}...")
    result = client.predict(
        dict={
            "background": handle_file(person_path),
            "layers":     [],
            "composite":  None,
        },
        garm_img        = handle_file(garment_path),
        garment_des     = desc,
        is_checked      = True,
        is_checked_crop = False,
        denoise_steps   = 30,
        seed            = 42,
        api_name        = "/tryon"
    )
    return extract_b64(result)


def try_all_idmvton(
    person_path: str,
    garment_path: str,
    desc: str
) -> str:
    """Try all IDM-VTON mirror spaces"""
    last_error = None

    for space in IDM_SPACES:
        for attempt in range(2):
            try:
                if attempt > 0:
                    print(f"  ⏳ Retry {space} in 5s...")
                    time.sleep(5)

                b64 = try_idmvton_space(
                    space, person_path, garment_path, desc
                )
                if b64:
                    print(f"  🎉 SUCCESS: {space}")
                    return b64

            except Exception as e:
                last_error = str(e)
                skip_errors = [
                    "RUNTIME_ERROR",
                    "find a function",
                    "401",
                    "invalid state",
                    "404",
                ]
                if any(s in str(e) for s in skip_errors):
                    print(f"  ⏭️  {space} skipped: {str(e)[:60]}")
                    break
                print(f"  ❌ {space} attempt {attempt+1}: {str(e)[:80]}")

    raise Exception(
        f"All IDM-VTON spaces failed. Last: {last_error}"
    )


def try_kolors(person_path: str, garment_path: str, desc: str) -> str:
    from gradio_client import Client, handle_file
    print("🎨 Kolors Virtual Try-On...")

    try:
        client = Client(
            "Kwai-Kolors/Kolors-Virtual-Try-On",
            hf_token=HF_TOKEN
        )
    except TypeError:
        client = Client("Kwai-Kolors/Kolors-Virtual-Try-On")

    try:
        info  = client.view_api(return_format="dict")
        named = list(info.get('named_endpoints', {}).keys())
        print(f"  Endpoints: {named}")
    except Exception as e:
        print(f"  view_api: {e}")
        named = []

    for api in named + ["/tryon", "/predict", "/run", "/infer"]:
        try:
            print(f"  → {api}...")
            result = client.predict(
                handle_file(person_path),
                handle_file(garment_path),
                api_name=api
            )
            return extract_b64(result)
        except Exception as e:
            print(f"    {api}: {str(e)[:60]}")

    for i in range(4):
        try:
            print(f"  → fn_index={i}...")
            result = client.predict(
                handle_file(person_path),
                handle_file(garment_path),
                fn_index=i
            )
            return extract_b64(result)
        except Exception as e:
            print(f"    fn={i}: {str(e)[:60]}")

    raise Exception("All Kolors attempts failed")


def try_catvton(person_path: str, garment_path: str, desc: str) -> str:
    from gradio_client import Client, handle_file
    print("🐱 CatVTON...")

    try:
        client = Client("zhengchong/CatVTON", hf_token=HF_TOKEN)
    except TypeError:
        client = Client("zhengchong/CatVTON")

    try:
        info  = client.view_api(return_format="dict")
        named = list(info.get('named_endpoints', {}).keys())
        print(f"  Endpoints: {named}")
    except Exception as e:
        named = []

    for api in named + ["/submit", "/predict", "/tryon", "/run"]:
        try:
            print(f"  → {api}...")
            result = client.predict(
                handle_file(person_path),
                handle_file(garment_path),
                "upper",
                api_name=api
            )
            return extract_b64(result)
        except Exception as e:
            print(f"    {api}: {str(e)[:60]}")

    raise Exception("All CatVTON attempts failed")


# ===================================================
# MAIN FUNCTION
# ===================================================

def try_on_garment(
    person_image_base64: str,
    garment_image_url:   str,
    garment_description: str
) -> dict:

    person_path  = None
    garment_path = None

    try:
        print(f"\n{'='*55}")
        print(f"🚀 Virtual Try-On: {garment_description}")
        print(f"🤗 HF: {'YES' if HF_TOKEN else 'NO'}")
        print(f"{'='*55}")

        person_path  = save_person_image(person_image_base64)
        garment_path = download_and_prepare_garment(garment_image_url)

        ai_methods = [
            ("IDM-VTON-Mirrors", try_all_idmvton),
            ("Kolors",           try_kolors),
            ("CatVTON",          try_catvton),
        ]

        last_error = None
        for name, fn in ai_methods:
            try:
                print(f"\n{'─'*40}")
                print(f"🔄 {name}")
                print(f"{'─'*40}")
                b64 = fn(person_path, garment_path, garment_description)
                if b64:
                    print(f"\n🎉🎉 SUCCESS: {name}!")
                    return {
                        "success":      True,
                        "result_image": f"data:image/jpeg;base64,{b64}",
                        "space_used":   name,
                    }
            except Exception as e:
                last_error = str(e)
                print(f"❌ {name}: {str(e)[:120]}")

        return {
            "success": False,
            "error":   (
                "AI try-on is temporarily busy. "
                "Please wait 2–3 minutes and try again. "
                f"({str(last_error)[:80] if last_error else ''})"
            )
        }

    except Exception as e:
        import traceback
        print(traceback.format_exc())
        return {"success": False, "error": str(e)}

    finally:
        for p in [person_path, garment_path]:
            if p and os.path.exists(p):
                try:
                    os.unlink(p)
                    print(f"🗑️  Cleaned: {p}")
                except Exception:
                    pass