# Imagem base Python slim (leve e compatível com apt)
FROM python:3.11-slim

# Metadados
LABEL maintainer="Vinicius G. Vellosa"
LABEL description="API OCR com Tesseract + FastAPI"

# Evita prompts interativos durante instalação de pacotes
ENV DEBIAN_FRONTEND=noninteractive

# Instala Tesseract OCR + idiomas (inglês e português)
RUN apt-get update && apt-get install -y \
    tesseract-ocr \
    tesseract-ocr-por \
    tesseract-ocr-eng \
    libglib2.0-0 \
    libsm6 \
    libxext6 \
    libxrender-dev \
    && apt-get clean \
    && rm -rf /var/lib/apt/lists/*

# Define diretório de trabalho
WORKDIR /app

# Copia e instala dependências Python
COPY requirements.txt .
RUN pip install --no-cache-dir -r requirements.txt

# Copia o código da API
COPY main.py .

# Expõe a porta 8000
EXPOSE 8000

# Comando para iniciar a API
CMD ["uvicorn", "main:app", "--host", "0.0.0.0", "--port", "8000"]
