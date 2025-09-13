import express from "express";
import { createServer } from "http";
import mongoose from "mongoose";
import { Server } from "socket.io";

const app = express();
const server = createServer(app);

const io = new Server(server, {
    cors: { origin : "*"},
});


const PORT = process.env.PORT || 8000;

const start = async () =>{
  const connectDB = async ()=> {
    try{
        if (!process.env.MONGODB_URI) {
            throw new Error("MONGODB_URI is not defined in .env file");
        }

        await mongoose.connect(process.env.MONGODB_URI, {
            dbName: "LinkUp",
        });

        console.log("Connected to MongoDB");
    } catch (err: any){
       console.error("MongoDb connecion error:", err.message);
       process.exit(1);
    }
  };

  await connectDB();

  server.listen(PORT,() =>{
    console.log(`Server is running on prort ${PORT}`);
  })
};

start();





