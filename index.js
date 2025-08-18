import express from "express"
import cors from "cors"
import Route from "./Routes/Route.js"
import * as dotenv from 'dotenv';

const app = express()

app.use(cors())
app.use(express.json())
app.use(express.urlencoded({ extended: true }))
dotenv.config();  
app.use(Route)

const PORT = process.env.PORT || 3003

app.listen(PORT, () => {
    console.log(`this server is listening at http://localhost:${PORT}`)
    
})