import express from "express";

import router from "./routes/authJwtRoutes.mjs";
import dotenv from 'dotenv'
import mongoose from "mongoose";
dotenv.config()
const app = express()
const port = 8080;

app.use(express.json())




app.use("/api", router)

mongoose.connect(process.env.MongoDB_URI)
    .then(() => console.log("Mongodb Connected"))
    .catch(err => console.error("Error in Connection of Mongodb"))


app.listen(port, ()=> {
    console.log(`Server is listening at the post of http://localhost:${port}`)
})
