import type  {Request, Response, NextFunction} from "express";
import express from "express";
import route from "./route";
import {connectRedis} from "../lib/redis";

const app = express();
app.use(express.json());

connectRedis();

app.get("/", async(req:Request, res:Response)=>{
    try{
       return res.status(200).json({message:"Server is running Okay!", status:200});
    }catch(error){
        console.log(error);
        return res.status(500).json({message:"Internal Server Error!", status:500});
    }
});

app.use("/api", route);

app.use((req:Request, res:Response, next:NextFunction)=>{
    return res.status(404).json({message:"request end point not found", status:404});
});

export default app;