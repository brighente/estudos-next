import { NextResponse } from "next/server";
import { MongoClient, GridFSBucket } from "mongodb";

const mongoClient = new MongoClient(process.env.MONGODB_URI);

export async function POST(request){

    try{
        // O navegador envia os arquivos dentro de um 'FormData' (como um formulário HTML)
        // O request.formData() lê esses dados brutos
        const formData = await request.formData();
        
        // Pegamos o arquivo específico pelo nome do campo (key) 'file'.
        const arquivo = formData.get('file');

        if(!arquivo){
            return NextResponse.json({ erro: 'Nenhum arquivo enviado.' }, { status: 400 });
        }

        // O 'file' está em formato Web (Blob/File API)
        // O node.js não sabe lidar com isso nativamente, ele precisa de um 'buffer'
        const bytes = await arquivo.arrayBuffer();
        const buffer = Buffer.from(bytes);

        // Inicia a conexão com o banco onde estão os arquivos
        await mongoClient.connect();
        const db = mongoClient.db('baseDocs');

        // Inicializa o GridFS, que vai quebrar o arquivo em pedaços
        const bucket = new GridFSBucket(db, {bucketName: 'arquivosPdf'})


        const uploadPromise = new Promise((resolve, reject) => {

            const uploadStream = bucket.openUploadStream(arquivo.name, {
                contentType: arquivo.type,
                metadata: {
                    origem: 'api_upload_estudos'
                }
            });

            uploadStream.on('finish', () => {
                resolve(uploadStream.id);
            });

            uploadStream.on('error', (error) => {
                reject(error);
            });

            uploadStream.end(buffer);
        });

        const novoId = await uploadPromise;

        return NextResponse.json({
            mensagem: 'Sucesso!',
            mongo_id: novoId,
        }, { status: 201 });

    } catch(err) {
        console.error("Fatal Error: ", err);
        return NextResponse.json(
            { erro: 'Falha no processamento', detalhe: err.message },
            { status: 500 }
        );
    }
}
