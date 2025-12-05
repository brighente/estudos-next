"use client";

import { useState } from "react";

export default function Home() {
  const [file, setFile] = useState(null);
  const [mensagem, setMensagem] = useState(null); // Agora pode ser objeto { texto, tipo }
  const [loading, setLoading] = useState(false);

  const handleUpload = async (e) => {
    e.preventDefault();

    if (!file) {
      setMensagem({ texto: "Por favor, selecione um arquivo.", tipo: "erro" });
      return;
    }

    setLoading(true);
    setMensagem({ texto: "Enviando...", tipo: "info" });

    try {
      const data = new FormData();
      data.append("file", file);

      // --- AQUI ESTÁ A CORREÇÃO DA ROTA ---
      const response = await fetch("/api/upload", {
        method: "POST",
        body: data,
      });

      const result = await response.json();

      if (response.ok) {
        setMensagem({ 
          texto: `Sucesso! Arquivo salvo no Mongo e enviado ao Webhook. ID: ${result.mongo_id}`, 
          tipo: "sucesso" 
        });
        setFile(null); // Limpa o input (opcional)
        // Resetar o formulário visualmente
        e.target.reset(); 
      } else {
        setMensagem({ 
          texto: `Erro: ${result.erro || "Falha desconhecida"}`, 
          tipo: "erro" 
        });
      }
    } catch (error) {
      setMensagem({ texto: "Erro ao tentar conectar na API.", tipo: "erro" });
      console.error(error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div style={styles.container}>
      <div style={styles.card}>
        <h1 style={styles.title}>🚀 Upload de Arquivos</h1>
        <p style={styles.subtitle}>Teste de envio para MongoDB + Webhook</p>
        
        <form onSubmit={handleUpload} style={styles.form}>
          <div style={styles.inputGroup}>
            <label htmlFor="fileInput" style={styles.label}>Selecione o arquivo:</label>
            <input 
              id="fileInput"
              type="file" 
              onChange={(e) => setFile(e.target.files[0])}
              style={styles.input}
              disabled={loading}
            />
          </div>

          <button 
            type="submit" 
            disabled={loading}
            style={{
              ...styles.button,
              backgroundColor: loading ? "#ccc" : "#0070f3",
              cursor: loading ? "not-allowed" : "pointer"
            }}
          >
            {loading ? "Enviando..." : "Enviar Arquivo"}
          </button>
        </form>

        {mensagem && (
          <div style={{
            ...styles.messageBox,
            backgroundColor: mensagem.tipo === "erro" ? "#ffebee" : 
                             mensagem.tipo === "sucesso" ? "#e8f5e9" : "#e3f2fd",
            color: mensagem.tipo === "erro" ? "#c62828" : 
                   mensagem.tipo === "sucesso" ? "#2e7d32" : "#0d47a1"
          }}>
            {mensagem.texto}
          </div>
        )}
      </div>
    </div>
  );
}

// Estilos CSS-in-JS simples para organização
const styles = {
  container: {
    minHeight: "100vh",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: "#f4f4f9",
    fontFamily: "'Segoe UI', Tahoma, Geneva, Verdana, sans-serif",
  },
  card: {
    backgroundColor: "white",
    padding: "2rem",
    borderRadius: "12px",
    boxShadow: "0 4px 20px rgba(0,0,0,0.1)",
    width: "100%",
    maxWidth: "450px",
    textAlign: "center",
  },
  title: {
    margin: "0 0 10px 0",
    color: "#333",
    fontSize: "1.8rem",
  },
  subtitle: {
    margin: "0 0 30px 0",
    color: "#666",
    fontSize: "0.9rem",
  },
  form: {
    display: "flex",
    flexDirection: "column",
    gap: "20px",
  },
  inputGroup: {
    textAlign: "left",
  },
  label: {
    display: "block",
    marginBottom: "8px",
    fontWeight: "600",
    color: "#444",
    fontSize: "0.9rem",
  },
  input: {
    width: "100%",
    padding: "10px",
    border: "1px solid #ddd",
    borderRadius: "6px",
    fontSize: "14px",
  },
  button: {
    padding: "12px",
    color: "white",
    border: "none",
    borderRadius: "6px",
    fontWeight: "bold",
    fontSize: "1rem",
    transition: "background 0.3s",
    marginTop: "10px",
  },
  messageBox: {
    marginTop: "20px",
    padding: "15px",
    borderRadius: "6px",
    fontSize: "0.9rem",
    textAlign: "left",
    lineHeight: "1.4",
  }
};