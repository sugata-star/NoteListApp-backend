import mongoose from "mongoose"
import dotenv from 'dotenv/config'

export async function dbConnect() {

    try {
        await mongoose.connect(process.env.URL)
        console.log("mongodb connected");
        
    } catch (error) {
          console.log("mongodb not connected");
    }
    
}