import { ObjectId } from "mongodb";
import Product from "../models/Product.js";
import { Definer } from "../lib/mistake.js";

export let getAllProducts = async(req, res) => {
    try {
         let products = await Product.find()
        
           if(!products) {
               return res.status(400).json({ message: "No Products!!!" });
           }
            
        
            res.json({
                message:"All products!",
                data: products
            })
    } catch (error) {
          return res.status(400).json({
              message: "No id with that product!!!",
              errors: Object.values(error.errors).map((e) => e.message)
              });s
    }
}

export let getlookProducts = async(req, res) => {
    try {
         let products = await Product.aggregate([
            {$match: {price:5000}},
            {
                $lookup:{
                    from: "users",
                    localField:"seller",
                    foreignField:"_id",
                    as: "owner"
                }
            },
            {$unwind: "$owner"}
         ])
        
           if(!products) {
               return res.status(400).json({ message: "No Products!!!" });
           }
            
        
            res.json({
                message:"All products!",
                data: products
            })
    } catch (error) {
          return res.status(400).json({
              message: "No id with that product!!!",
              errors: Object.values(error.errors).map((e) => e.message)
              });s
    }
}

export let getProduct = async (req,res) =>{ 
   try {
        let id = new ObjectId(req.params.id);
        let product = await Product.findOne({_id: id}).populate("seller", "name email role")
  
         res.json({
          message:"Successful",
          data: product
      })
     } catch (error) {
         return res.status(400).json({
              message: "No id with that product!!!",
              errors: Object.values(error.errors).map((e) => e.message)
              });
     }
}



export let createProduct = async (req,res) => {
     try {
      let {name, price, brand, count, category} = req.body;
      let seller = new ObjectId(req.user.id)
      if(!name || !price || !brand || !count || !category){
            return res.status(400).json({ message: "Barcha ma'lumotlar kiritilishi kerak!!!" });
        }

      const imagePath = req.file ? `uploads/${req.file.filename}` : null;

      const product = await Product.create({
         name: name.trim().toLowerCase(),
         price, 
         brand,
         count,
         category,
         product_img: imagePath,
         seller
      })

      res.status(201).json({
         message:"Product created!!!",
         product
      })
      
   } catch (error) {
      return res.status(400).json({
            message: Definer.product_err1,
            errors: Object.values(error.errors).map((e) => e.message)
            });
   }
}