import express from "express";
import cors from "cors";
import "dotenv/config";
import { connectDB } from "./config/db.js";
import authRouter from "./routes/authRoutes.js";
import mediaRouter from "./routes/mediaRoute.js";
import albumRouter from "./routes/albumRoutes.js";

const app = express();

//middleware
app.use(cors());
app.use(express.json({limit: "50mb"}));

//connect database
connectDB()

//API Routes
app.get("/",(_req, res)=> res.send("server is live"));
app.use("/api/auth",authRouter)
app.use("/api/media",mediaRouter)
app.use("/api/album", albumRouter)

app.use((error, _req, res , next)=> {
    console.error(error);
    res.status(500).json({message: error.message || "Internal Server Error!"})
})

const port = process.env.PORT || 3000;
app.listen(port,()=>console.log(`Server is running at http://localhost:${port}`));