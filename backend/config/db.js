import mongoose from "mongoose";
let consoleStars = "****************************************";
const connectToMongoDB = async () => {
    try {
        await mongoose.connect(process.env.MONGODB_URL)
        console.log(consoleStars);
        console.log("🍃 Connected to MongoDB successfully");
        console.log(consoleStars);
    } catch (error) {
        console.log(consoleStars);
        console.error("🛑 Error connecting to MongoDB:", error);
        console.log(consoleStars);
    }
};
export default connectToMongoDB;