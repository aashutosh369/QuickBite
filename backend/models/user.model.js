import mongoose from "mongoose"; 

const userSchema = new mongoose.Schema({
    fullName:{
        type:String,
        required:true,
    },
    email:{
        type:String,
        required:true,
        unique:true,
    },
    password:{
        type:String,
        required:true,
    },
    mobile:{
        type:Number,
        required:true,
    },
    role:{
        type:String,
        emum:["user","owner","deliveryBoy"],
        required:true,
    }
},{
    timestamp:true
})

const User = mongoose.model("User",userSchema);
export default User;