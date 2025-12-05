import { NextResponse } from "next/server";
import { MongoClient, GridFSBucket } from "mongodb";

const mongoClient = new MongoClient(process.env.MONGODB_URI);

export async function POST(request){

    try{
        const formData = await request.formData();
        const file = formData.get('file');

        if(!file){
            return NextResponse.json({ erro: 'Nenhum arquivo enviado.' }, { status: 400 });
        }

        // 1. Prepara o arquivo (Buffer)
        const bytes = await file.arrayBuffer();
        const buffer = Buffer.from(bytes);

        // 2. Conecta e Salva no MongoDB (GridFS)
        await mongoClient.connect();
        const db = mongoClient.db('baseDocs');
        const bucket = new GridFSBucket(db, {bucketName: 'arquivosPdf'})

        const uploadPromise = new Promise((resolve, reject) => {
            const uploadStream = bucket.openUploadStream(file.name, {
                contentType: file.type,
                metadata: { origem: 'api_upload_estudos' }
            });

            uploadStream.on('finish', () => resolve(uploadStream.id));
            uploadStream.on('error', (error) => reject(error));
            uploadStream.end(buffer);
        });

        const novoId = await uploadPromise;

        const n8nFormData = new FormData();

        n8nFormData.append("file", file);
        n8nFormData.append("id_mongo", novoId);

        const webhookUrl = 'http://localhost:5679/webhook-test/enviar-arquivos';

        const n8nResponse = await fetch(webhookUrl, {
            method: 'POST',
            body: n8nFormData,
        });

        if(!n8nResponse.ok){
            console.error("Erro n8n: ", await n8nResponse.text());
        }

        return NextResponse.json({ status: "Enviado" }, { status: 200 });

    } catch(err) {
        console.error("Erro Fatal: ", err);
        return NextResponse.json(
            { erro: 'Falha no processamento', detalhe: err.message },
            { status: 500 }
        );
    }
}