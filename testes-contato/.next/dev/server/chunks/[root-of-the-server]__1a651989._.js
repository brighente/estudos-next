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
"[project]/Área de trabalho/Contato/Next.js/Contato API/estudos-next/src/app/api/enviar-arquivo/route.js [app-route] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "POST",
    ()=>POST
]);
var __TURBOPACK__imported__module__$5b$project$5d2fc1$rea__de__trabalho$2f$Contato$2f$Next$2e$js$2f$Contato__API$2f$estudos$2d$next$2f$node_modules$2f$next$2f$server$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/Área de trabalho/Contato/Next.js/Contato API/estudos-next/node_modules/next/server.js [app-route] (ecmascript)");
var __TURBOPACK__imported__module__$5b$externals$5d2f$mongodb__$5b$external$5d$__$28$mongodb$2c$__cjs$29$__ = __turbopack_context__.i("[externals]/mongodb [external] (mongodb, cjs)");
;
;
const mongoClient = new __TURBOPACK__imported__module__$5b$externals$5d2f$mongodb__$5b$external$5d$__$28$mongodb$2c$__cjs$29$__["MongoClient"](process.env.MONGODB_URI);
async function POST(request) {
    try {
        // O navegador envia os arquivos dentro de um 'FormData' (como um formulário HTML)
        // O request.formData() lê esses dados brutos
        const formData = await request.formData();
        // Pegamos o arquivo específico pelo nome do campo (key) 'file'.
        const arquivo = formData.get('file');
        if (!arquivo) {
            return __TURBOPACK__imported__module__$5b$project$5d2fc1$rea__de__trabalho$2f$Contato$2f$Next$2e$js$2f$Contato__API$2f$estudos$2d$next$2f$node_modules$2f$next$2f$server$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__["NextResponse"].json({
                erro: 'Nenhum arquivo enviado.'
            }, {
                status: 400
            });
        }
        // O 'file' está em formato Web (Blob/File API)
        // O node.js não sabe lidar com isso nativamente, ele precisa de um 'buffer'
        const bytes = await arquivo.arrayBuffer();
        const buffer = Buffer.from(bytes);
        // Inicia a conexão com o banco onde estão os arquivos
        await mongoClient.connect();
        const db = mongoClient.db('baseDocs');
        // Inicializa o GridFS, que vai quebrar o arquivo em pedaços
        const bucket = new __TURBOPACK__imported__module__$5b$externals$5d2f$mongodb__$5b$external$5d$__$28$mongodb$2c$__cjs$29$__["GridFSBucket"](db, {
            bucketName: 'arquivosPdf'
        });
        const uploadPromise = new Promise((resolve, reject)=>{
            const uploadStream = bucket.openUploadStream(arquivo.name, {
                contentType: arquivo.type,
                metadata: {
                    origem: 'api_upload_estudos'
                }
            });
            uploadStream.on('finish', ()=>{
                resolve(uploadStream.id);
            });
            uploadStream.on('error', (error)=>{
                reject(error);
            });
            uploadStream.end(buffer);
        });
        const novoId = await uploadPromise;
        return __TURBOPACK__imported__module__$5b$project$5d2fc1$rea__de__trabalho$2f$Contato$2f$Next$2e$js$2f$Contato__API$2f$estudos$2d$next$2f$node_modules$2f$next$2f$server$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__["NextResponse"].json({
            mensagem: 'Sucesso!',
            mongo_id: novoId
        }, {
            status: 201
        });
    } catch (err) {
        console.error("Fatal Error: ", err);
        return __TURBOPACK__imported__module__$5b$project$5d2fc1$rea__de__trabalho$2f$Contato$2f$Next$2e$js$2f$Contato__API$2f$estudos$2d$next$2f$node_modules$2f$next$2f$server$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__["NextResponse"].json({
            erro: 'Falha no processamento',
            detalhe: err.message
        }, {
            status: 500
        });
    }
}
}),
];

//# sourceMappingURL=%5Broot-of-the-server%5D__1a651989._.js.map