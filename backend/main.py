from fastapi import FastAPI, File, UploadFile, HTTPException
from fastapi.responses import JSONResponse
from fastapi.middleware.cors import CORSMiddleware
import pytesseract
from PIL import Image
from io import BytesIO

app = FastAPI(
    title="OCR API - Tesseract",
    description="API para extração de texto de imagens usando Tesseract OCR",
    version="1.0.0"
)

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

ALLOWED_TYPES = {"image/png", "image/jpeg", "image/jpg", "image/tiff", "image/bmp", "image/webp"}


@app.get("/")
def root():
    return {"message": "OCR API está funcionando!", "docs": "/docs"}


@app.get("/health")
def health():
    return {"status": "ok"}


@app.post("/ocr")
async def extract_text(
    file: UploadFile = File(...),
    lang: str = "por"
):
    if file.content_type not in ALLOWED_TYPES:
        raise HTTPException(
            status_code=400,
            detail=f"Tipo de arquivo não suportado: '{file.content_type}'. Use PNG, JPEG, TIFF, BMP ou WEBP."
        )

    contents = await file.read()

    if len(contents) == 0:
        raise HTTPException(status_code=400, detail="Arquivo vazio.")

    try:
        img = Image.open(BytesIO(contents))
    except Exception:
        raise HTTPException(status_code=400, detail="Não foi possível abrir a imagem.")

    try:
        texto = pytesseract.image_to_string(img, lang=lang)
    except pytesseract.pytesseract.TesseractError as e:
        raise HTTPException(
            status_code=500,
            detail=f"Erro no Tesseract: {str(e)}. Verifique se o idioma '{lang}' está instalado."
        )

    texto_limpo = texto.strip()

    return JSONResponse(content={
        "filename": file.filename,
        "language": lang,
        "text": texto_limpo,
        "characters": len(texto_limpo),
        "words": len(texto_limpo.split()) if texto_limpo else 0
    })


@app.get("/langs")
def list_languages():
    try:
        langs = pytesseract.get_languages(config='')
        return {"available_languages": langs}
    except Exception as e:
        raise HTTPException(status_code=500, detail=f"Erro ao listar idiomas: {str(e)}")
