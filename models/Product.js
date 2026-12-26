import mongoose from "mongoose";

const productSchema = new mongoose.Schema({
    name: {
        type: String,
        required: true,
        minlength:3,
        maxlength:50,
        trim:true,
    },
    price:{
        type:Number,
        required:true,
        min:500,
        max:1000000,
    },
    brand:{
        type: String,
        required: true,
        minlength:3,
        maxlength:50,
        trim:true,
    },
    count:{
        type:Number,
        required:false,
        default:0,
    },
    category:{
        type: String,
        enum:["computer", "phone", "watch"],
        default: "computer",
        required:true
    },
    product_img:{
        type: String,
        required: false,
        default: ""
    },
    isActive:{
        type:Boolean,
        default:true
    },
    seller: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "User",
        required: true
    }
},
{
    timestamps:true
}
)
const Product = mongoose.model("Product", productSchema)
export default Product;