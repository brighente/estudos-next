module.exports = [
"[externals]/next/dist/compiled/next-server/app-page-turbo.runtime.dev.js [external] (next/dist/compiled/next-server/app-page-turbo.runtime.dev.js, cjs)", ((__turbopack_context__, module, exports) => {

const mod = __turbopack_context__.x("next/dist/compiled/next-server/app-page-turbo.runtime.dev.js", () => require("next/dist/compiled/next-server/app-page-turbo.runtime.dev.js"));

module.exports = mod;
}),
"[project]/Área de trabalho/Contato/Next.js/Contato API/estudos-next/src/app/page.js [app-ssr] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "default",
    ()=>Home
]);
var __TURBOPACK__imported__module__$5b$project$5d2fc1$rea__de__trabalho$2f$Contato$2f$Next$2e$js$2f$Contato__API$2f$estudos$2d$next$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/Área de trabalho/Contato/Next.js/Contato API/estudos-next/node_modules/next/dist/server/route-modules/app-page/vendored/ssr/react-jsx-dev-runtime.js [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2fc1$rea__de__trabalho$2f$Contato$2f$Next$2e$js$2f$Contato__API$2f$estudos$2d$next$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/Área de trabalho/Contato/Next.js/Contato API/estudos-next/node_modules/next/dist/server/route-modules/app-page/vendored/ssr/react.js [app-ssr] (ecmascript)");
"use client"; // Obrigatório para usar botões, inputs e estados no Next.js
;
;
function Home() {
    const [file, setFile] = (0, __TURBOPACK__imported__module__$5b$project$5d2fc1$rea__de__trabalho$2f$Contato$2f$Next$2e$js$2f$Contato__API$2f$estudos$2d$next$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])(null);
    const [mensagem, setMensagem] = (0, __TURBOPACK__imported__module__$5b$project$5d2fc1$rea__de__trabalho$2f$Contato$2f$Next$2e$js$2f$Contato__API$2f$estudos$2d$next$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])("");
    // Função chamada quando o usuário clica em "Enviar"
    const handleUpload = async (e)=>{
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
                body: data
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
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2fc1$rea__de__trabalho$2f$Contato$2f$Next$2e$js$2f$Contato__API$2f$estudos$2d$next$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
        style: {
            padding: "50px",
            fontFamily: "sans-serif"
        },
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2fc1$rea__de__trabalho$2f$Contato$2f$Next$2e$js$2f$Contato__API$2f$estudos$2d$next$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("h1", {
                children: "Teste de Upload de Arquivos"
            }, void 0, false, {
                fileName: "[project]/Área de trabalho/Contato/Next.js/Contato API/estudos-next/src/app/page.js",
                lineNumber: 48,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2fc1$rea__de__trabalho$2f$Contato$2f$Next$2e$js$2f$Contato__API$2f$estudos$2d$next$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("form", {
                onSubmit: handleUpload,
                style: {
                    display: "flex",
                    flexDirection: "column",
                    gap: "20px",
                    maxWidth: "400px"
                },
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2fc1$rea__de__trabalho$2f$Contato$2f$Next$2e$js$2f$Contato__API$2f$estudos$2d$next$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("input", {
                        type: "file",
                        onChange: (e)=>setFile(e.target.files[0])
                    }, void 0, false, {
                        fileName: "[project]/Área de trabalho/Contato/Next.js/Contato API/estudos-next/src/app/page.js",
                        lineNumber: 53,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2fc1$rea__de__trabalho$2f$Contato$2f$Next$2e$js$2f$Contato__API$2f$estudos$2d$next$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                        type: "submit",
                        style: {
                            padding: "10px",
                            cursor: "pointer",
                            backgroundColor: "#0070f3",
                            color: "white",
                            border: "none",
                            borderRadius: "5px"
                        },
                        children: "Enviar para o Banco"
                    }, void 0, false, {
                        fileName: "[project]/Área de trabalho/Contato/Next.js/Contato API/estudos-next/src/app/page.js",
                        lineNumber: 58,
                        columnNumber: 9
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/Área de trabalho/Contato/Next.js/Contato API/estudos-next/src/app/page.js",
                lineNumber: 50,
                columnNumber: 7
            }, this),
            mensagem && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2fc1$rea__de__trabalho$2f$Contato$2f$Next$2e$js$2f$Contato__API$2f$estudos$2d$next$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                style: {
                    marginTop: "20px",
                    padding: "10px",
                    backgroundColor: "#f0f0f0",
                    borderRadius: "5px"
                },
                children: mensagem
            }, void 0, false, {
                fileName: "[project]/Área de trabalho/Contato/Next.js/Contato API/estudos-next/src/app/page.js",
                lineNumber: 69,
                columnNumber: 9
            }, this)
        ]
    }, void 0, true, {
        fileName: "[project]/Área de trabalho/Contato/Next.js/Contato API/estudos-next/src/app/page.js",
        lineNumber: 47,
        columnNumber: 5
    }, this);
}
}),
"[project]/Área de trabalho/Contato/Next.js/Contato API/estudos-next/node_modules/next/dist/server/route-modules/app-page/module.compiled.js [app-ssr] (ecmascript)", ((__turbopack_context__, module, exports) => {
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
"[project]/Área de trabalho/Contato/Next.js/Contato API/estudos-next/node_modules/next/dist/server/route-modules/app-page/vendored/ssr/react-jsx-dev-runtime.js [app-ssr] (ecmascript)", ((__turbopack_context__, module, exports) => {
"use strict";

module.exports = __turbopack_context__.r("[project]/Área de trabalho/Contato/Next.js/Contato API/estudos-next/node_modules/next/dist/server/route-modules/app-page/module.compiled.js [app-ssr] (ecmascript)").vendored['react-ssr'].ReactJsxDevRuntime; //# sourceMappingURL=react-jsx-dev-runtime.js.map
}),
"[project]/Área de trabalho/Contato/Next.js/Contato API/estudos-next/node_modules/next/dist/server/route-modules/app-page/vendored/ssr/react.js [app-ssr] (ecmascript)", ((__turbopack_context__, module, exports) => {
"use strict";

module.exports = __turbopack_context__.r("[project]/Área de trabalho/Contato/Next.js/Contato API/estudos-next/node_modules/next/dist/server/route-modules/app-page/module.compiled.js [app-ssr] (ecmascript)").vendored['react-ssr'].React; //# sourceMappingURL=react.js.map
}),
];

//# sourceMappingURL=%5Broot-of-the-server%5D__9c5d9912._.js.map