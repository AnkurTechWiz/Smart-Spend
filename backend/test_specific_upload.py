import httpx
from PIL import Image, ImageDraw, ImageFont
import re

def create_receipt_image():
    # Large enough to hold text
    img = Image.new('RGB', (800, 800), color=(255, 255, 255))
    d = ImageDraw.Draw(img)
    
    text = """
    GSTIN : 07AAACG2015H1ZN
                        TAX INVOICE
                HARI MAYA ENTERPRISES
    HOUSE NO 21, GROUND FLOOR, NARAINA, DELHI 110028
    
    Billed to:                            Shipped to:
    S V S Garments                        S V S Garments
    SHOP NO 123, MAIN ROAD                SHOP NO 123, MAIN ROAD
    AZAD MARKET                           AZAD MARKET
    
    S.N.  Description of Goods          Qty Unit      Price      Amount
    1.  Foundation knitted girl sets    100  Boxes    240.00    24000.00
    2.  Girl night suits                110  Boxes    186.00    20451.00
    
    CGST 2.5% 2344.40
    SGST 2.5% 2344.40
    Grand Total 93,633.00
    """
    
    # Try using default font
    d.text((50, 50), text, fill=(0, 0, 0))
    img.save("test_receipt.png")

def test_api():
    create_receipt_image()
    with open("test_receipt.png", "rb") as f:
        files = {"file": ("test_receipt.png", f, "image/png")}
        with httpx.Client(timeout=60.0) as client:
            resp = client.post("http://localhost:8000/upload/receipt", files=files)
            print("Status:", resp.status_code)
            print("Response:", resp.text)

if __name__ == "__main__":
    test_api()
