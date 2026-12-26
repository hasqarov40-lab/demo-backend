import multer from "multer";
import path from "path"
import crypto from "crypto";

const allowedTypes = [
 "image/jpeg",
 "image/jpg",
 "image/png"
];

const fileFilter = (req, file, cb) => {
  
    if(allowedTypes.includes(file.mimetype)) {
        return cb(null, true)
    }else{
        return cb(new Error(
            "Faqat JPG, PNG va JPG formatlariga ruxsat beriladi"
        ))
    }
}


const storage = multer.diskStorage({
    destination: (req, file, cb) => {
        console.log(file.mimetype);
        
        cb(null, "./uploads")
    },
    filename: (req, file, cb) => {
        const uniqueName = crypto.randomUUID();
        const extension = path.extname(file.originalname).toLowerCase();

        cb(null, `${uniqueName}${extension}`)
    }
})

const upload = multer({storage, fileFilter, limits:{
    fileSize: 2* 1024 * 1024
}})

export default upload;