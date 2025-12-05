module.exports = [
"[externals]/next/dist/compiled/next-server/app-route-turbo.runtime.dev.js [external] (next/dist/compiled/next-server/app-route-turbo.runtime.dev.js, cjs)", ((__turbopack_context__, module, exports) => {

const mod = __turbopack_context__.x("next/dist/compiled/next-server/app-route-turbo.runtime.dev.js", () => require("next/dist/compiled/next-server/app-route-turbo.runtime.dev.js"));

module.exports = mod;
}),
"[externals]/next/dist/compiled/@opentelemetry/api [external] (next/dist/compiled/@opentelemetry/api, cjs)", ((__turbopack_context__, module, exports) => {

const mod = __turbopack_context__.x("next/dist/compiled/@opentelemetry/api", () => require("next/dist/compiled/@opentelemetry/api"));

module.exports = mod;
}),
"[externals]/next/dist/compiled/next-server/app-page-turbo.runtime.dev.js [external] (next/dist/compiled/next-server/app-page-turbo.runtime.dev.js, cjs)", ((__turbopack_context__, module, exports) => {

const mod = __turbopack_context__.x("next/dist/compiled/next-server/app-page-turbo.runtime.dev.js", () => require("next/dist/compiled/next-server/app-page-turbo.runtime.dev.js"));

module.exports = mod;
}),
"[externals]/next/dist/server/app-render/work-unit-async-storage.external.js [external] (next/dist/server/app-render/work-unit-async-storage.external.js, cjs)", ((__turbopack_context__, module, exports) => {

const mod = __turbopack_context__.x("next/dist/server/app-render/work-unit-async-storage.external.js", () => require("next/dist/server/app-render/work-unit-async-storage.external.js"));

module.exports = mod;
}),
"[externals]/next/dist/server/app-render/work-async-storage.external.js [external] (next/dist/server/app-render/work-async-storage.external.js, cjs)", ((__turbopack_context__, module, exports) => {

const mod = __turbopack_context__.x("next/dist/server/app-render/work-async-storage.external.js", () => require("next/dist/server/app-render/work-async-storage.external.js"));

module.exports = mod;
}),
"[externals]/next/dist/shared/lib/no-fallback-error.external.js [external] (next/dist/shared/lib/no-fallback-error.external.js, cjs)", ((__turbopack_context__, module, exports) => {

const mod = __turbopack_context__.x("next/dist/shared/lib/no-fallback-error.external.js", () => require("next/dist/shared/lib/no-fallback-error.external.js"));

module.exports = mod;
}),
"[externals]/next/dist/server/app-render/after-task-async-storage.external.js [external] (next/dist/server/app-render/after-task-async-storage.external.js, cjs)", ((__turbopack_context__, module, exports) => {

const mod = __turbopack_context__.x("next/dist/server/app-render/after-task-async-storage.external.js", () => require("next/dist/server/app-render/after-task-async-storage.external.js"));

module.exports = mod;
}),
"[externals]/mongodb [external] (mongodb, cjs)", ((__turbopack_context__, module, exports) => {

const mod = __turbopack_context__.x("mongodb", () => require("mongodb"));

module.exports = mod;
}),
"[project]/Área de trabalho/Contato/Next.js/Estudos-Next/testes-contato/src/app/api/upload/route.js [app-route] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "POST",
    ()=>POST
]);
var __TURBOPACK__imported__module__$5b$project$5d2fc1$rea__de__trabalho$2f$Contato$2f$Next$2e$js$2f$Estudos$2d$Next$2f$testes$2d$contato$2f$node_modules$2f$next$2f$server$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/Área de trabalho/Contato/Next.js/Estudos-Next/testes-contato/node_modules/next/server.js [app-route] (ecmascript)");
var __TURBOPACK__imported__module__$5b$externals$5d2f$mongodb__$5b$external$5d$__$28$mongodb$2c$__cjs$29$__ = __turbopack_context__.i("[externals]/mongodb [external] (mongodb, cjs)");
;
;
const mongoClient = new __TURBOPACK__imported__module__$5b$externals$5d2f$mongodb__$5b$external$5d$__$28$mongodb$2c$__cjs$29$__["MongoClient"](process.env.MONGODB_URI);
async function POST(request) {
    try {
        const formData = await request.formData();
        const file = formData.get('file');
        if (!file) {
            return __TURBOPACK__imported__module__$5b$project$5d2fc1$rea__de__trabalho$2f$Contato$2f$Next$2e$js$2f$Estudos$2d$Next$2f$testes$2d$contato$2f$node_modules$2f$next$2f$server$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__["NextResponse"].json({
                erro: 'Nenhum arquivo enviado.'
            }, {
                status: 400
            });
        }
        // 1. Prepara o arquivo (Buffer)
        const bytes = await file.arrayBuffer();
        const buffer = Buffer.from(bytes);
        // 2. Conecta e Salva no MongoDB (GridFS)
        await mongoClient.connect();
        const db = mongoClient.db('baseDocs');
        const bucket = new __TURBOPACK__imported__module__$5b$externals$5d2f$mongodb__$5b$external$5d$__$28$mongodb$2c$__cjs$29$__["GridFSBucket"](db, {
            bucketName: 'arquivosPdf'
        });
        const uploadPromise = new Promise((resolve, reject)=>{
            const uploadStream = bucket.openUploadStream(file.name, {
                contentType: file.type,
                metadata: {
                    origem: 'api_upload_estudos'
                }
            });
            uploadStream.on('finish', ()=>resolve(uploadStream.id));
            uploadStream.on('error', (error)=>reject(error));
            uploadStream.end(buffer);
        });
        const novoId = await uploadPromise;
        const n8nFormData = new FormData();
        n8nFormData.append("file", file);
        n8nFormData.append("id_mongo", novoId);
        const webhookUrl = 'http://localhost:5679/webhook-test/enviar-arquivos';
        const n8nResponse = await fetch(webhookUrl, {
            method: 'POST',
            body: n8nFormData
        });
        if (!n8nResponse.ok) {
            console.error("Erro n8n: ", await n8nResponse.text());
        }
        return __TURBOPACK__imported__module__$5b$project$5d2fc1$rea__de__trabalho$2f$Contato$2f$Next$2e$js$2f$Estudos$2d$Next$2f$testes$2d$contato$2f$node_modules$2f$next$2f$server$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__["NextResponse"].json({
            status: "Enviado"
        }, {
            status: 200
        });
    } catch (err) {
        console.error("Erro Fatal: ", err);
        return __TURBOPACK__imported__module__$5b$project$5d2fc1$rea__de__trabalho$2f$Contato$2f$Next$2e$js$2f$Estudos$2d$Next$2f$testes$2d$contato$2f$node_modules$2f$next$2f$server$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__["NextResponse"].json({
            erro: 'Falha no processamento',
            detalhe: err.message
        }, {
            status: 500
        });
    }
}
}),
];

//# sourceMappingURL=%5Broot-of-the-server%5D__78697544._.js.map