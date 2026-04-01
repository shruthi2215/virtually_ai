import requests
import base64

HF_API_URL = "https://api-inference.huggingface.co/models/stabilityai/stable-diffusion-2-inpainting"
HF_TOKEN = "YOUR_HF_TOKEN"

headers = {
    "Authorization": f"Bearer {HF_TOKEN}"
}

def generate_image(image_bytes):
    response = requests.post(
        HF_API_URL,
        headers=headers,
        data=image_bytes
    )

    if response.status_code != 200:
        raise Exception(response.text)

    return base64.b64encode(response.content).decode("utf-8")
