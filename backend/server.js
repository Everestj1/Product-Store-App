import express from 'express'
import dotenv from 'dotenv'
import { connectDb } from './config/db.js'
import router from './routes/productRoutes.js'
import cors from 'cors'
import path from 'path'


dotenv.config({quiet:true})
const app = express()
const __dirname = path.resolve()

app.use(express.json())
app.use(cors())

// Middleware
app.use("/api", router)

if(process.env.NODE_ENV === "production"){
    app.use(express.static(path.join(__dirname, "/frontend/dist")));
    app.get((req,res) => {
        res.sendFile(path.resolve(__dirname, "frontend", "dist", "index.html"))
    });
}

connectDb().then(() => {
        console.log("Database Connected.")
        const server = app.listen(process.env.PORT, () => {
        const addr = server.address();
        const host = addr.address === '::' ? "localhost" : addr.address;
        const PORT = addr.port;
        console.log(`Server started at http://${host}:${PORT}`);
    })
})
