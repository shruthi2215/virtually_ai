from fastapi import FastAPI, File, UploadFile
from fastapi.responses import JSONResponse
from pipeline import generate_image

app = FastAPI()

@app.post("/microservice/vton")
async def vton(file: UploadFile = File(...)):
    image_bytes = await file.read()

    try:
        result_base64 = generate_image(image_bytes)

        return JSONResponse({
            "image": result_base64
        })

    except Exception as e:
        return JSONResponse({"error": str(e)}, status_code=500)
