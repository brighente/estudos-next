import { NextResponse } from "next/server";
import { MongoClient, GridFSBucket, ObjectId } from "mongodb";

const mongoClient = new MongoClient(process.env.MONGODB_URI);

export async function GET(request){

}
