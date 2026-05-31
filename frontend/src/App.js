import React, { useState, useRef, useCallback } from 'react';
import './App.css';

const API_URL = process.env.REACT_APP_API_URL || 'http://localhost:8000';

const LANG_OPTIONS = [
  { value: 'por', label: 'Português' },
  { value: 'eng', label: 'Inglês' },
  { value: 'por+eng', label: 'Português + Inglês' },
];

function App() {
  const [file, setFile] = useState(null);
  const [preview, setPreview] = useState(null);
  const [lang, setLang] = useState('por');
  const [result, setResult] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [dragging, setDragging] = useState(false);
  const [copied, setCopied] = useState(false);
  const fileInputRef = useRef(null);

  const handleFile = (f) => {
    if (!f) return;
    setFile(f);
    setResult(null);
    setError(null);
    const reader = new FileReader();
    reader.onload = (e) => setPreview(e.target.result);
    reader.readAsDataURL(f);
  };

  const handleDrop = useCallback((e) => {
    e.preventDefault();
    setDragging(false);
    const f = e.dataTransfer.files[0];
    if (f) handleFile(f);
  }, []);

  const handleDragOver = (e) => { e.preventDefault(); setDragging(true); };
  const handleDragLeave = () => setDragging(false);

  const handleSubmit = async () => {
    if (!file) return;
    setLoading(true);
    setError(null);
    setResult(null);

    const formData = new FormData();
    formData.append('file', file);
    formData.append('lang', lang);

    try {
      const res = await fetch(`${API_URL}/ocr?lang=${lang}`, {
        method: 'POST',
        body: formData,
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.detail || 'Erro desconhecido');
      setResult(data);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  const handleCopy = () => {
    if (result?.text) {
      navigator.clipboard.writeText(result.text);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    }
  };

  const handleReset = () => {
    setFile(null);
    setPreview(null);
    setResult(null);
    setError(null);
  };

  return (
    <div className="app">
      <div className="bg-grid" />
      <div className="bg-glow" />

      <header className="header">
        <div className="logo">
          <span className="logo-icon">◈</span>
          <span className="logo-text">OCR<span className="logo-accent">vision</span></span>
        </div>
        <p className="header-sub">Extração de texto por reconhecimento óptico de caracteres</p>
      </header>

      <main className="main">
        <div className="card upload-card">
          <div className="card-label">01 — IMAGEM</div>

          <div
            className={`dropzone ${dragging ? 'dragging' : ''} ${preview ? 'has-preview' : ''}`}
            onDrop={handleDrop}
            onDragOver={handleDragOver}
            onDragLeave={handleDragLeave}
            onClick={() => !preview && fileInputRef.current.click()}
          >
            {preview ? (
              <div className="preview-wrap">
                <img src={preview} alt="preview" className="preview-img" />
                <button className="preview-remove" onClick={(e) => { e.stopPropagation(); handleReset(); }}>
                  ✕ remover
                </button>
              </div>
            ) : (
              <div className="dropzone-inner">
                <div className="drop-icon">⬡</div>
                <p className="drop-title">Arraste uma imagem aqui</p>
                <p className="drop-sub">ou clique para selecionar</p>
                <p className="drop-formats">PNG · JPEG · TIFF · BMP · WEBP</p>
              </div>
            )}
          </div>

          <input
            ref={fileInputRef}
            type="file"
            accept="image/*"
            style={{ display: 'none' }}
            onChange={(e) => handleFile(e.target.files[0])}
          />

          {file && (
            <div className="file-info">
              <span className="file-name">{file.name}</span>
              <span className="file-size">{(file.size / 1024).toFixed(1)} KB</span>
            </div>
          )}
        </div>

        <div className="card config-card">
          <div className="card-label">02 — IDIOMA</div>
          <div className="lang-group">
            {LANG_OPTIONS.map((opt) => (
              <button
                key={opt.value}
                className={`lang-btn ${lang === opt.value ? 'active' : ''}`}
                onClick={() => setLang(opt.value)}
              >
                {opt.label}
              </button>
            ))}
          </div>

          <button
            className={`run-btn ${loading ? 'loading' : ''}`}
            onClick={handleSubmit}
            disabled={!file || loading}
          >
            {loading ? (
              <span className="btn-loading">
                <span className="spinner" /> Processando...
              </span>
            ) : (
              <span>Extrair Texto →</span>
            )}
          </button>
        </div>

        {error && (
          <div className="card error-card">
            <div className="card-label">ERRO</div>
            <p className="error-msg">{error}</p>
          </div>
        )}

        {result && (
          <div className="card result-card">
            <div className="result-header">
              <div className="card-label">03 — RESULTADO</div>
              <div className="result-meta">
                <span className="meta-pill">{result.words} palavras</span>
                <span className="meta-pill">{result.characters} caracteres</span>
                <span className="meta-pill lang-pill">{result.language}</span>
              </div>
            </div>

            <div className="result-text-wrap">
              {result.text ? (
                <pre className="result-text">{result.text}</pre>
              ) : (
                <p className="no-text">Nenhum texto detectado na imagem.</p>
              )}
            </div>

            {result.text && (
              <button className="copy-btn" onClick={handleCopy}>
                {copied ? '✓ Copiado!' : '⎘ Copiar texto'}
              </button>
            )}
          </div>
        )}
      </main>

      <footer className="footer">
        Powered by Tesseract OCR · FastAPI · React
      </footer>
    </div>
  );
}

export default App;
