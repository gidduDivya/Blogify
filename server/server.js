import express from "express";
import cors from "cors";

const app=express();

// Middlewares
app.use(cors());
app.use(express.json());

app.get("/",(req,res)=>{
    console.log("api's are working.")
})
app.listen(process.env.PORT,()=>{
    console.log(`Server is running on port ${process.env.PORT}`);
})

