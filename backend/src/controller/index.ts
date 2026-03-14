import { PutObjectCommand } from "@aws-sdk/client-s3";
import { getSignedUrl } from "@aws-sdk/s3-request-presigner";
import type { Request, Response } from "express";
import { v4 as uuid } from "uuid";
import { s3 } from "../config/s3";

export async function  upload(req:Request, res:Response) {
    try{

        const {fileType}=req.body;
        const fileName=`${uuid()}`

        const command=new PutObjectCommand({
            Bucket:"dilli-app-media-storage"!,
            Key:fileName,
            ContentType:fileType
        })

        const uploadUrl= await getSignedUrl(s3, command, {
            expiresIn:60
        })

        const fileUrl = `https://dilli-app-media-storage.s3.eu-north-1.amazonaws.com/${fileName}`;

        res.status(200).json({
            uploadUrl,
            fileUrl
        })

    }catch(e){
         console.error(e);
      res.status(500).json({ error: "Failed to generate upload URL" });
    }
}