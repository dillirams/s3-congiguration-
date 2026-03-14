import express from 'express'
import { appRouter } from './src/routes';
import cors from 'cors'
const app=express();

app.use(express.json())
app.use(cors());

app.use('/v1',appRouter)



app.listen(3000, ()=>{
    console.log("the app is listening to port 3000");
})