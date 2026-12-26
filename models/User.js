import mongoose from "mongoose";


const addressSchema = new mongoose.Schema({
    city: {type: String, required:true},
    street: {type:String, required:true},
},
    {_id: false}
)


const userSchema = new mongoose.Schema({
    name: {
        type: String,
        required: true,
        minlength:5,
        maxlength:50,
        trim:true,
    },
    email:{
        type: String,
        required:true,
        trim:true,
        unique: true
    },
    password: {
        type: String, 
        minlength: 8,
        required:true,
        select: false
    },
    role: { 
        type: String, 
        enum: ["user", "seller", "admin"], 
        default: "user" 
    },
    mb_image: {
        type: String,
        required: false,
        default: ""
    },
    address:{
        type: String,
        required:false,
        default: ""
    },
    isActive:{
        type:Boolean,
        default:true
    }  
},
{
    timestamps:true
}
)

userSchema.index({email: 1, name:1}, {unique:true})

const User = mongoose.model("User", userSchema)

export default User;