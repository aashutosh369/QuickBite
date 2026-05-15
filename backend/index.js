import express from "express";
import dotenv from "dotenv";
import connectToMongoDB from "./config/db.js";
dotenv.config();
const app = express();
const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
    connectToMongoDB();
    console.log("****************************************");
    console.log(`📡 Server is running on port ${PORT}`);
});
