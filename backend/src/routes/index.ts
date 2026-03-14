import { Router } from "express";
import { upload } from "../controller";
export const appRouter=Router();

appRouter.post('/upload', upload)