"use client"; // Obrigatório para usar botões, inputs e estados no Next.js

import { useState } from "react";

export default function Home() {
  const [file, setFile] = useState(null);
  const [mensagem, setMensagem] = useState("");

  // Função chamada quando o usuário clica em "Enviar"
  const handleUpload = async (e) => {
    e.preventDefault(); // Evita que a página recarregue sozinha

    if (!file) {
      setMensagem("Por favor, selecione um arquivo.");
      return;
    }

    setMensagem("Enviando...");

    try {
      // 1. Criamos o pacote de dados (FormData)
      const data = new FormData();
      // 'file' deve ser o mesmo nome que usamos no route.js: formData.get('file')
      data.append("file", file);

      // 2. Disparamos para a nossa API
      const response = await fetch("/api/enviar-arquivo", {
        method: "POST",
        body: data,
        // Nota: Não defina 'Content-Type' aqui. O navegador faz isso automaticamente para uploads.
      });

      const result = await response.json();

      if (response.ok) {
        setMensagem(`Sucesso! ID salvo: ${result.mongo_id}`);
      } else {
        setMensagem(`Erro: ${result.erro}`);
      }
    } catch (error) {
      setMensagem("Erro ao tentar conectar na API.");
      console.error(error);
    }
  };

  return (
    <div style={{ padding: "50px", fontFamily: "sans-serif" }}>
      <h1>Teste de Upload de Arquivos</h1>
      
      <form onSubmit={handleUpload} style={{ display: "flex", flexDirection: "column", gap: "20px", maxWidth: "400px" }}>
        
        {/* Input simples de arquivo */}
        <input 
          type="file" 
          onChange={(e) => setFile(e.target.files[0])} 
        />

        <button 
          type="submit" 
          style={{ padding: "10px", cursor: "pointer", backgroundColor: "#0070f3", color: "white", border: "none", borderRadius: "5px" }}
        >
          Enviar para o Banco
        </button>

      </form>

      {/* Exibe mensagens de status */}
      {mensagem && (
        <p style={{ marginTop: "20px", padding: "10px", backgroundColor: "#f0f0f0", borderRadius: "5px" }}>
          {mensagem}
        </p>
      )}
    </div>
  );
}