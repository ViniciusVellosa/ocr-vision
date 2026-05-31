# OCR Vision — Reconhecimento Óptico de Caracteres com Tesseract, FastAPI e React

> **Disciplina:** Inteligência Artificial  
> **Professor:** Prof. Dr. André Luiz da Silva  
> **Aluno:** Vinicius G. Vellosa  
> **Curso:** Engenharia de Computação — UNIARA  
> **Ano:** 2025

---

## Sumário

1. [Descrição do Projeto](#1-descrição-do-projeto)
2. [Fundamentação Teórica](#2-fundamentação-teórica)
3. [Tecnologias Utilizadas](#3-tecnologias-utilizadas)
4. [Arquitetura do Sistema](#4-arquitetura-do-sistema)
5. [Estrutura de Arquivos](#5-estrutura-de-arquivos)
6. [Pré-requisitos](#6-pré-requisitos)
7. [Como Executar](#7-como-executar)
8. [Endpoints da API](#8-endpoints-da-api)
9. [Funcionalidades da Interface](#9-funcionalidades-da-interface)
10. [Exemplos de Uso](#10-exemplos-de-uso)
11. [Referências](#11-referências)

---

## 1. Descrição do Projeto

Este projeto consiste no desenvolvimento de uma aplicação web completa para **Reconhecimento Óptico de Caracteres (OCR)**, construída como atividade prática da disciplina de Inteligência Artificial. O sistema permite que o usuário envie uma imagem contendo texto — digitalizado, impresso ou manuscrito — e receba como resposta o conteúdo textual extraído automaticamente.

A aplicação é composta por dois serviços independentes, cada um executado em seu próprio container Docker:

- **Backend:** API REST desenvolvida em Python com FastAPI, responsável pelo processamento OCR via Tesseract.
- **Frontend:** Interface web moderna desenvolvida em React, servida por Nginx.

O objetivo é demonstrar, de forma prática, como técnicas de Inteligência Artificial — especificamente visão computacional e reconhecimento de padrões — podem ser aplicadas na automação de leitura e digitalização de documentos.

---

## 2. Fundamentação Teórica

### 2.1 O que é OCR?

OCR (*Optical Character Recognition*) é uma tecnologia de Inteligência Artificial que permite a conversão de imagens contendo texto em dados digitais editáveis e pesquisáveis. Seu funcionamento envolve etapas encadeadas de visão computacional:

| Etapa | Descrição |
|---|---|
| **Pré-processamento** | Conversão para escala de cinza, binarização, remoção de ruídos e correção de inclinação |
| **Segmentação** | Separação da imagem em blocos, linhas, palavras e caracteres individuais |
| **Reconhecimento** | Identificação de cada caractere via algoritmos clássicos ou redes neurais |
| **Pós-processamento** | Correção de erros e estruturação do texto reconhecido |

### 2.2 Tesseract OCR

O **Tesseract** é um motor OCR de código aberto, originalmente desenvolvido pela HP nos anos 1980 e atualmente mantido pelo Google. É considerado um dos mais precisos e completos disponíveis, com suporte a mais de 100 idiomas. Internamente, utiliza **LSTMs** (*Long Short-Term Memory*) — uma arquitetura de Rede Neural Recorrente — para o reconhecimento de sequências de caracteres, o que representa um avanço significativo em relação aos métodos tradicionais de correspondência de padrões.

### 2.3 Aplicações de OCR em Inteligência Artificial

O OCR está presente em diversas aplicações de IA do mundo real:

- **Digitalização de documentos históricos** — arquivos, contratos e recibos
- **Automação de processos** — leitura de formulários e notas fiscais
- **Acessibilidade** — leitores de texto para pessoas com deficiência visual
- **Reconhecimento de placas veiculares** — segurança e monitoramento de tráfego
- **Processamento de textos manuscritos** — análise de formulários escritos à mão

---

## 3. Tecnologias Utilizadas

| Camada | Tecnologia | Versão | Função |
|---|---|---|---|
| OCR Engine | Tesseract OCR | 4.1.1 | Motor de reconhecimento de caracteres |
| Backend | Python | 3.11 | Linguagem principal da API |
| API Framework | FastAPI | 0.111.0 | Servidor HTTP e documentação automática |
| Servidor ASGI | Uvicorn | 0.30.1 | Execução assíncrona da API |
| Processamento de imagem | Pillow | 10.3.0 | Leitura e manipulação de imagens |
| Wrapper OCR | pytesseract | 0.3.13 | Interface Python para o Tesseract |
| Frontend | React | 18.2.0 | Interface do usuário |
| Servidor Web | Nginx | Alpine | Servir o build do React |
| Containerização | Docker + Compose | — | Isolamento e orquestração dos serviços |

---

## 4. Arquitetura do Sistema

```
┌─────────────────────────────────────────────────────┐
│                     Docker Compose                   │
│                                                      │
│  ┌──────────────────┐      ┌──────────────────────┐  │
│  │   FRONTEND       │      │      BACKEND         │  │
│  │  React + Nginx   │─────▶│  FastAPI + Tesseract │  │
│  │  porta: 3000     │ HTTP │  porta: 8000         │  │
│  └──────────────────┘      └──────────────────────┘  │
│                                                      │
└─────────────────────────────────────────────────────┘
         ▲
         │ Usuário (navegador)
```

**Fluxo de uma requisição:**

1. O usuário acessa `http://localhost:3000` e envia uma imagem via interface
2. O frontend realiza uma requisição `POST /ocr` para o backend em `http://localhost:8000`
3. O backend processa a imagem com `pytesseract` (que aciona o Tesseract internamente)
4. O texto extraído é retornado em JSON e exibido na interface

---

## 5. Estrutura de Arquivos

```
ocr-project/
│
├── docker-compose.yml          # Orquestração dos containers
│
├── backend/
│   ├── main.py                 # API FastAPI com endpoints OCR
│   ├── requirements.txt        # Dependências Python
│   └── Dockerfile              # Imagem com Python + Tesseract
│
└── frontend/
    ├── src/
    │   ├── App.js              # Componente principal React
    │   ├── App.css             # Estilos da interface
    │   └── index.js            # Entry point
    ├── public/
    │   └── index.html          # HTML base
    ├── package.json            # Dependências Node
    ├── nginx.conf              # Configuração do servidor web
    └── Dockerfile              # Build React + Nginx (multi-stage)
```

---

## 6. Pré-requisitos

- [Docker](https://www.docker.com/products/docker-desktop) instalado e em execução
- [Docker Compose](https://docs.docker.com/compose/) (já incluso no Docker Desktop)
- Porta **3000** e **8000** disponíveis na máquina

---

## 7. Como Executar

### Passo 1 — Clone ou organize os arquivos na estrutura acima

### Passo 2 — Execute com Docker Compose

```bash
docker-compose up --build
```

> Na primeira execução, o Docker irá baixar as imagens base, instalar o Tesseract e compilar o frontend. Isso pode levar alguns minutos.

### Passo 3 — Acesse a aplicação

| Endereço | Descrição |
|---|---|
| http://localhost:3000 | Interface web (frontend) |
| http://localhost:8000/docs | Documentação interativa da API (Swagger UI) |

### Passo 4 — Encerrar

```bash
# Parar os containers
docker-compose down
```

---

## 8. Endpoints da API

### `POST /ocr`

Recebe uma imagem e retorna o texto extraído.

**Parâmetros:**

| Nome | Tipo | Obrigatório | Padrão | Descrição |
|---|---|---|---|---|
| `file` | File | Sim | — | Imagem (PNG, JPEG, TIFF, BMP, WEBP) |
| `lang` | string | Não | `por` | Idioma OCR: `por`, `eng` ou `por+eng` |

**Exemplo de requisição (`curl`):**

```bash
curl -X POST "http://localhost:8000/ocr" \
  -F "file=@imagem.png" \
  -F "lang=por"
```

**Exemplo de resposta:**

```json
{
  "filename": "imagem.png",
  "language": "por",
  "text": "Texto extraído da imagem...",
  "characters": 35,
  "words": 5
}
```

### `GET /langs`

Lista os idiomas disponíveis no Tesseract instalado.

### `GET /health`

Verifica se a API está em funcionamento.

---

## 9. Funcionalidades da Interface

- **Drag & Drop** — arrastar a imagem diretamente para a área de upload
- **Preview** — visualização da imagem antes de processar
- **Seleção de idioma** — Português, Inglês ou ambos simultaneamente
- **Resultado detalhado** — texto extraído com contagem de palavras e caracteres
- **Copiar com um clique** — botão para copiar o texto para a área de transferência
- **Tratamento de erros** — mensagens claras para arquivos inválidos ou falhas de processamento

---

## 10. Exemplos de Uso

A API aceita qualquer imagem com texto legível. Alguns casos de uso práticos:

- Digitalização de documentos impressos ou fotografados
- Leitura de textos em imagens capturadas por câmera
- Extração de texto de capturas de tela (*screenshots*)
- Processamento de formulários ou recibos digitalizados

Para imagens com texto em português e inglês misturados, utilize o parâmetro `lang=por+eng`.

---

## 11. Referências

GOOGLE. **Tesseract OCR**. Disponível em: https://github.com/tesseract-ocr/tesseract. Acesso em: 2025.

FASTAPI. **FastAPI Documentation**. Disponível em: https://fastapi.tiangolo.com. Acesso em: 2025.

PYTHON SOFTWARE FOUNDATION. **Pillow (PIL Fork) Documentation**. Disponível em: https://pillow.readthedocs.io. Acesso em: 2025.

DOCKER INC. **Docker Documentation**. Disponível em: https://docs.docker.com. Acesso em: 2025.

SILVA, André Luiz da. **Inteligência Artificial — OCR (Reconhecimento Óptico de Caracteres)**. Material de aula. UNIARA, 2025.
