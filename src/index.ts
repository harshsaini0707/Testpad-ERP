import express from "express";
import dotenv from "dotenv"
dotenv.config();
import { connectDB } from "./lib/dbConnection";
import { error } from "console";

const app =  express();

const PORT = process.env.PORT ?  +process.env.PORT : 3000;



app.get('/health' , async(req,res)=>{
    return res.status(200).send("Health Okay!!")
})


connectDB()
.then(()=>{
    app.listen(PORT , ()=>{
    console.log(`http://localhost:${PORT}`);
    
    console.log("Server Started🚀🚀")
})
})
.catch((error)=>{
    console.log(error);
})
