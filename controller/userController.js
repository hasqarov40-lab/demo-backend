import express from "express";
import mongoose from "mongoose";
import { ObjectId } from "mongodb";
import bcrypt from "bcrypt"
import User from "../models/User.js";
import { Definer } from "../lib/mistake.js";

export let getAllUsers =  async (req,res) => {
    try {
        console.log(req.query);
        const students = await User.find().sort({createdAt: 1});
        res.json({
            number_students: students.length,
            AllStudents: students
        })
    } catch (error) {
        return res.status(500).json({ message: "Studentlarni olishda xato!!!" });
    }
}

export let getFilteredUsers = async (req,res) => {
    try {
        let {age, page, limit} = req.query;
        page = Number(page)
        limit = Number(limit)

        let users = await User.find(
            {age: {$gt: Number(age)}}
            // {isActive: {$exists: false}}
            // {name: {$regex: "S", $options: "i"}}
        ).skip((page-1) * limit).limit(limit)

        res.json({
            message:"success",
            quantity: users.length,
            users: users
        })
        
    } catch (error) {
        return res.status(500).json({ message: "Studentlarni olishda xato!!!" });
    }
}

export let getUser =  async (req, res) => {
    try {
        let id = new ObjectId(req.params.id);
        console.log(id);
        
        const student = await User.findById(id)
        
        if(!student){
            return res.status(404).json({message:"Student not found with that ID!!!"})
        }

        res.json({
            student
        })
    } catch (error) {
        console.log(req.params.id);
        
        res.status(400).json({ message: "ID notogri yoki sorov xato!!!", error: error.message });
    }
}

export let createUser = async (req,res) => {
    try {
        
        let {name, email, password} = req.body;
        if(!name || !email || !password){
            return res.status(400).json({ message: "Barcha ma'lumotlar kiritilishi kerak!!!" });
        }
        if (typeof password !== "string" || password.length < 8) {
            return res.status(400).json({ message: "Parol kamida 8 belgi bo'lsin" });
        }

        const normalizedEmail = String(email).trim().toLowerCase();
        const exists = await User.findOne({ email: normalizedEmail });
        if(exists) {
            return res.status(409).json({ message: "you already signed up with that email!!!" });
        }

        const hashedPassword = await bcrypt.hash(password, 12)



        const user = await User.create({
            name: name.trim().toLowerCase(),
            email: normalizedEmail,
            password: hashedPassword,
        })

        return res.status(201).json({
            message: "Created Successfully!",
            data: user
        })

    } catch (error) {
        return res.status(400).json({
            message: "Ma’lumotlar noto‘g‘ri",
            errors: error.message
            });
    }
   
}

export let updateUser = async (req, res) => {
    try {
        

        const imagePath = req.file ? `uploads/${req.file.filename}` : null;

        
        let id = new ObjectId(req.params.id);

        let result = await User.findByIdAndUpdate(
            id,
            {
               mb_image: imagePath || null
            },
            {
                new:true,
                runValidators:true
            }
        )

         if(!result){
             res.status(404).json({message:"User not found with that ID!!!"})
        }

        res.json({
            result
        })

    } catch (error) {
        res.status(400).json({
            message:"Update failed!!!",
            error: error.message
        })
    }
   
}

export let updateUserSkill = async (req, res) => {
    try {
        
        let {skill} = req.body
    
        
        let id = new ObjectId(req.params.id);

        let result = await User.findByIdAndUpdate(
            id,
            {
               $pull:{skills: skill}
            },
            {
                new:true,
                runValidators:true
            }
        )

         if(!result){
            return res.status(404).json({message: Definer.general_err2})
        }

        res.json({
            result
        })

    } catch (error) {
        res.status(400).json({
            message:"Update failed!!!",
            error: error.message
        })
    }
   
}

export let aggregatUsers = async (req, res) => {
    try {
        
    
        
        // let id = new ObjectId(req.params.id);

        let result = await User.aggregate([
            {$match: {isActive:true}},
            {$unwind: "$skills"}

        //    {
        //      $project:{
        //         name: 1,
        //         age:1,
        //         address:1,
        //         skills:1,
        //         _id: 0,

        //     }
        //    }

            // { 
            //     $group:{
            //         _id: "$age"
            //     }
            // },
            // {$sort: {age: 1}},
            // {$limit: 2}
        ])

         if(!result){
            return res.status(404).json({message:"User not found with that ID!!!"})
        }

        res.json({
            result
        })

    } catch (error) {
        res.status(400).json({
            message:"Update failed!!!",
            error: error.message
        })
    }
   
}


export const deleteUser = async (req, res) => {
    try {
        const { id } = req.params;

        if (!mongoose.isValidObjectId(id)) {
            return res.status(400).json({
                message: "User ID noto'g'ri"
            });
        }

        if (id === req.user.id) {
            return res.status(403).json({
                message: "O'zingizni o'chira olmaysiz"
            });
        }

        const targetUser = await User.findById(id);

        if (!targetUser) {
            return res.status(404).json({
                message: "User topilmadi"
            });
        }

        if (targetUser.role === "admin") {
            return res.status(403).json({
                message: "Boshqa adminni o'chirish mumkin emas"
            });
        }

        await User.findByIdAndDelete(id);

        res.json({
            message: "User muvaffaqiyatli o'chirildi",
            user: {
                _id: targetUser._id,
                name: targetUser.name,
                email: targetUser.email
            }
        });

    } catch (error) {
        res.status(500).json({
            message: "User delete xatosi",
            error: error.message
        });
    }
};


export const updateUserRole = async (req, res) => {
    try {
        const { role } = req.body;
        const { id } = req.params;

        if (!mongoose.isValidObjectId(id)) {
            return res.status(400).json({
                message: "User ID noto'g'ri"
            });
        }

        if (!["user", "seller"].includes(role)) {
            return res.status(400).json({
                message: "Faqat user yoki seller rolini berish mumkin"
            });
        }

        // Admin o'z rolini yoki boshqa admin rolini o'zgartira olmaydi
        if (id === req.user.id) {
            return res.status(403).json({
                message: "O'zingizning rolingizni o'zgartira olmaysiz"
            });
        }

        const targetUser = await User.findById(id);

        if (!targetUser) {
            return res.status(404).json({
                message: "User topilmadi"
            });
        }

        if (targetUser.role === "admin") {
            return res.status(403).json({
                message: "Admin rolini o'zgartirish mumkin emas"
            });
        }

        targetUser.role = role;

        await targetUser.save();

        res.json({
            message: "User roli muvaffaqiyatli o'zgartirildi",
            data: {
                _id: targetUser._id,
                name: targetUser.name,
                email: targetUser.email,
                role: targetUser.role
            }
        });

    } catch (error) {
        res.status(500).json({
            message: "Role update xatosi",
            error: error.message
        });
    }
};