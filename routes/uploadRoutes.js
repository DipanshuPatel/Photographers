const express = require("express");
const router = express.Router();

const multer = require("multer");

const {
    CloudinaryStorage
} = require("multer-storage-cloudinary");

const cloudinary = require("../config/cloudinary");


const storage = new CloudinaryStorage({

    cloudinary: cloudinary,

    params: {

        folder: "lensluck"

    }

});


const upload = multer({
    storage: storage
});



router.post("/", function(req,res,next){

    upload.single("image")(req,res,function(error){

        if(error){

            console.log("MULTER ERROR:");
            console.log(error);

            return res.status(500).json({

                error:error.message

            });

        }


        if(!req.file){

            return res.status(400).json({

                error:"No image received"

            });

        }


        console.log(
            "SUCCESS:",
            req.file.path
        );


        res.json({

            url:req.file.path

        });


    });


});


module.exports = router;