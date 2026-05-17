import express from "express";
import dotenv from "dotenv";
dotenv.config();
import connectToMongoDB from "./config/db.js";
import cookieParser from "cookie-parser";
import authRouter from "./routes/auth.routes.js";
import cors from "cors";
const app = express();
const PORT = process.env.PORT || 5000;

app.use(express.json());
app.use(cookieParser());
app.use(cors({
    origin:"http://localhost:5173",
    credentials:true
}));
app.use("api/auth",authRouter);

app.listen(PORT, () => {
    connectToMongoDB();
    console.log("****************************************");
    console.log(`📡 Server is running on port ${PORT}`);
});
