module.exports = [
"[externals]/next/dist/compiled/next-server/app-page-turbo.runtime.dev.js [external] (next/dist/compiled/next-server/app-page-turbo.runtime.dev.js, cjs)", ((__turbopack_context__, module, exports) => {

const mod = __turbopack_context__.x("next/dist/compiled/next-server/app-page-turbo.runtime.dev.js", () => require("next/dist/compiled/next-server/app-page-turbo.runtime.dev.js"));

module.exports = mod;
}),
"[project]/Área de trabalho/Contato/Next.js/Estudos-Next/testes-contato/src/app/page.js [app-ssr] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "default",
    ()=>Home
]);
var __TURBOPACK__imported__module__$5b$project$5d2fc1$rea__de__trabalho$2f$Contato$2f$Next$2e$js$2f$Estudos$2d$Next$2f$testes$2d$contato$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/Área de trabalho/Contato/Next.js/Estudos-Next/testes-contato/node_modules/next/dist/server/route-modules/app-page/vendored/ssr/react-jsx-dev-runtime.js [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2fc1$rea__de__trabalho$2f$Contato$2f$Next$2e$js$2f$Estudos$2d$Next$2f$testes$2d$contato$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/Área de trabalho/Contato/Next.js/Estudos-Next/testes-contato/node_modules/next/dist/server/route-modules/app-page/vendored/ssr/react.js [app-ssr] (ecmascript)");
"use client";
;
;
function Home() {
    const [file, setFile] = (0, __TURBOPACK__imported__module__$5b$project$5d2fc1$rea__de__trabalho$2f$Contato$2f$Next$2e$js$2f$Estudos$2d$Next$2f$testes$2d$contato$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])(null);
    const [mensagem, setMensagem] = (0, __TURBOPACK__imported__module__$5b$project$5d2fc1$rea__de__trabalho$2f$Contato$2f$Next$2e$js$2f$Estudos$2d$Next$2f$testes$2d$contato$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])(null); // Agora pode ser objeto { texto, tipo }
    const [loading, setLoading] = (0, __TURBOPACK__imported__module__$5b$project$5d2fc1$rea__de__trabalho$2f$Contato$2f$Next$2e$js$2f$Estudos$2d$Next$2f$testes$2d$contato$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])(false);
    const handleUpload = async (e)=>{
        e.preventDefault();
        if (!file) {
            setMensagem({
                texto: "Por favor, selecione um arquivo.",
                tipo: "erro"
            });
            return;
        }
        setLoading(true);
        setMensagem({
            texto: "Enviando...",
            tipo: "info"
        });
        try {
            const data = new FormData();
            data.append("file", file);
            // --- AQUI ESTÁ A CORREÇÃO DA ROTA ---
            const response = await fetch("/api/upload", {
                method: "POST",
                body: data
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
            setMensagem({
                texto: "Erro ao tentar conectar na API.",
                tipo: "erro"
            });
            console.error(error);
        } finally{
            setLoading(false);
        }
    };
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2fc1$rea__de__trabalho$2f$Contato$2f$Next$2e$js$2f$Estudos$2d$Next$2f$testes$2d$contato$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
        style: styles.container,
        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2fc1$rea__de__trabalho$2f$Contato$2f$Next$2e$js$2f$Estudos$2d$Next$2f$testes$2d$contato$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
            style: styles.card,
            children: [
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2fc1$rea__de__trabalho$2f$Contato$2f$Next$2e$js$2f$Estudos$2d$Next$2f$testes$2d$contato$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("h1", {
                    style: styles.title,
                    children: "🚀 Upload de Arquivos"
                }, void 0, false, {
                    fileName: "[project]/Área de trabalho/Contato/Next.js/Estudos-Next/testes-contato/src/app/page.js",
                    lineNumber: 58,
                    columnNumber: 9
                }, this),
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2fc1$rea__de__trabalho$2f$Contato$2f$Next$2e$js$2f$Estudos$2d$Next$2f$testes$2d$contato$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                    style: styles.subtitle,
                    children: "Teste de envio para MongoDB + Webhook"
                }, void 0, false, {
                    fileName: "[project]/Área de trabalho/Contato/Next.js/Estudos-Next/testes-contato/src/app/page.js",
                    lineNumber: 59,
                    columnNumber: 9
                }, this),
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2fc1$rea__de__trabalho$2f$Contato$2f$Next$2e$js$2f$Estudos$2d$Next$2f$testes$2d$contato$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("form", {
                    onSubmit: handleUpload,
                    style: styles.form,
                    children: [
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2fc1$rea__de__trabalho$2f$Contato$2f$Next$2e$js$2f$Estudos$2d$Next$2f$testes$2d$contato$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                            style: styles.inputGroup,
                            children: [
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2fc1$rea__de__trabalho$2f$Contato$2f$Next$2e$js$2f$Estudos$2d$Next$2f$testes$2d$contato$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("label", {
                                    htmlFor: "fileInput",
                                    style: styles.label,
                                    children: "Selecione o arquivo:"
                                }, void 0, false, {
                                    fileName: "[project]/Área de trabalho/Contato/Next.js/Estudos-Next/testes-contato/src/app/page.js",
                                    lineNumber: 63,
                                    columnNumber: 13
                                }, this),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2fc1$rea__de__trabalho$2f$Contato$2f$Next$2e$js$2f$Estudos$2d$Next$2f$testes$2d$contato$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("input", {
                                    id: "fileInput",
                                    type: "file",
                                    onChange: (e)=>setFile(e.target.files[0]),
                                    style: styles.input,
                                    disabled: loading
                                }, void 0, false, {
                                    fileName: "[project]/Área de trabalho/Contato/Next.js/Estudos-Next/testes-contato/src/app/page.js",
                                    lineNumber: 64,
                                    columnNumber: 13
                                }, this)
                            ]
                        }, void 0, true, {
                            fileName: "[project]/Área de trabalho/Contato/Next.js/Estudos-Next/testes-contato/src/app/page.js",
                            lineNumber: 62,
                            columnNumber: 11
                        }, this),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2fc1$rea__de__trabalho$2f$Contato$2f$Next$2e$js$2f$Estudos$2d$Next$2f$testes$2d$contato$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                            type: "submit",
                            disabled: loading,
                            style: {
                                ...styles.button,
                                backgroundColor: loading ? "#ccc" : "#0070f3",
                                cursor: loading ? "not-allowed" : "pointer"
                            },
                            children: loading ? "Enviando..." : "Enviar Arquivo"
                        }, void 0, false, {
                            fileName: "[project]/Área de trabalho/Contato/Next.js/Estudos-Next/testes-contato/src/app/page.js",
                            lineNumber: 73,
                            columnNumber: 11
                        }, this)
                    ]
                }, void 0, true, {
                    fileName: "[project]/Área de trabalho/Contato/Next.js/Estudos-Next/testes-contato/src/app/page.js",
                    lineNumber: 61,
                    columnNumber: 9
                }, this),
                mensagem && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2fc1$rea__de__trabalho$2f$Contato$2f$Next$2e$js$2f$Estudos$2d$Next$2f$testes$2d$contato$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                    style: {
                        ...styles.messageBox,
                        backgroundColor: mensagem.tipo === "erro" ? "#ffebee" : mensagem.tipo === "sucesso" ? "#e8f5e9" : "#e3f2fd",
                        color: mensagem.tipo === "erro" ? "#c62828" : mensagem.tipo === "sucesso" ? "#2e7d32" : "#0d47a1"
                    },
                    children: mensagem.texto
                }, void 0, false, {
                    fileName: "[project]/Área de trabalho/Contato/Next.js/Estudos-Next/testes-contato/src/app/page.js",
                    lineNumber: 87,
                    columnNumber: 11
                }, this)
            ]
        }, void 0, true, {
            fileName: "[project]/Área de trabalho/Contato/Next.js/Estudos-Next/testes-contato/src/app/page.js",
            lineNumber: 57,
            columnNumber: 7
        }, this)
    }, void 0, false, {
        fileName: "[project]/Área de trabalho/Contato/Next.js/Estudos-Next/testes-contato/src/app/page.js",
        lineNumber: 56,
        columnNumber: 5
    }, this);
}
// Estilos CSS-in-JS simples para organização
const styles = {
    container: {
        minHeight: "100vh",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        backgroundColor: "#f4f4f9",
        fontFamily: "'Segoe UI', Tahoma, Geneva, Verdana, sans-serif"
    },
    card: {
        backgroundColor: "white",
        padding: "2rem",
        borderRadius: "12px",
        boxShadow: "0 4px 20px rgba(0,0,0,0.1)",
        width: "100%",
        maxWidth: "450px",
        textAlign: "center"
    },
    title: {
        margin: "0 0 10px 0",
        color: "#333",
        fontSize: "1.8rem"
    },
    subtitle: {
        margin: "0 0 30px 0",
        color: "#666",
        fontSize: "0.9rem"
    },
    form: {
        display: "flex",
        flexDirection: "column",
        gap: "20px"
    },
    inputGroup: {
        textAlign: "left"
    },
    label: {
        display: "block",
        marginBottom: "8px",
        fontWeight: "600",
        color: "#444",
        fontSize: "0.9rem"
    },
    input: {
        width: "100%",
        padding: "10px",
        border: "1px solid #ddd",
        borderRadius: "6px",
        fontSize: "14px"
    },
    button: {
        padding: "12px",
        color: "white",
        border: "none",
        borderRadius: "6px",
        fontWeight: "bold",
        fontSize: "1rem",
        transition: "background 0.3s",
        marginTop: "10px"
    },
    messageBox: {
        marginTop: "20px",
        padding: "15px",
        borderRadius: "6px",
        fontSize: "0.9rem",
        textAlign: "left",
        lineHeight: "1.4"
    }
};
}),
"[project]/Área de trabalho/Contato/Next.js/Estudos-Next/testes-contato/node_modules/next/dist/server/route-modules/app-page/module.compiled.js [app-ssr] (ecmascript)", ((__turbopack_context__, module, exports) => {
"use strict";

if ("TURBOPACK compile-time falsy", 0) //TURBOPACK unreachable
;
else {
    if ("TURBOPACK compile-time falsy", 0) //TURBOPACK unreachable
    ;
    else {
        if ("TURBOPACK compile-time truthy", 1) {
            if ("TURBOPACK compile-time truthy", 1) {
                module.exports = __turbopack_context__.r("[externals]/next/dist/compiled/next-server/app-page-turbo.runtime.dev.js [external] (next/dist/compiled/next-server/app-page-turbo.runtime.dev.js, cjs)");
            } else //TURBOPACK unreachable
            ;
        } else //TURBOPACK unreachable
        ;
    }
} //# sourceMappingURL=module.compiled.js.map
}),
"[project]/Área de trabalho/Contato/Next.js/Estudos-Next/testes-contato/node_modules/next/dist/server/route-modules/app-page/vendored/ssr/react-jsx-dev-runtime.js [app-ssr] (ecmascript)", ((__turbopack_context__, module, exports) => {
"use strict";

module.exports = __turbopack_context__.r("[project]/Área de trabalho/Contato/Next.js/Estudos-Next/testes-contato/node_modules/next/dist/server/route-modules/app-page/module.compiled.js [app-ssr] (ecmascript)").vendored['react-ssr'].ReactJsxDevRuntime; //# sourceMappingURL=react-jsx-dev-runtime.js.map
}),
"[project]/Área de trabalho/Contato/Next.js/Estudos-Next/testes-contato/node_modules/next/dist/server/route-modules/app-page/vendored/ssr/react.js [app-ssr] (ecmascript)", ((__turbopack_context__, module, exports) => {
"use strict";

module.exports = __turbopack_context__.r("[project]/Área de trabalho/Contato/Next.js/Estudos-Next/testes-contato/node_modules/next/dist/server/route-modules/app-page/module.compiled.js [app-ssr] (ecmascript)").vendored['react-ssr'].React; //# sourceMappingURL=react.js.map
}),
];

//# sourceMappingURL=%5Broot-of-the-server%5D__4f13fc56._.js.map