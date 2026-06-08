import httpx
import os
from PIL import Image, ImageDraw

def create_dummy_receipt():
    img = Image.new('RGB', (400, 600), color=(255, 255, 255))
    d = ImageDraw.Draw(img)
    text = "HARI MAYA ENTERPRISES\nTotal 2500"
    d.text((10,10), text, fill=(0,0,0))
    img.save("dummy.png")

def test_upload():
    create_dummy_receipt()
    with open("dummy.png", "rb") as f:
        files = {"file": ("dummy.png", f, "image/png")}
        # Adjust URL to point to backend directly
        with httpx.Client(timeout=60.0) as client:
            resp = client.post("http://localhost:8000/upload/receipt", files=files)
            print("Status:", resp.status_code)
            print("Response:", resp.text)

if __name__ == "__main__":
    test_upload()
