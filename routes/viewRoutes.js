const express=require("express");
const router=express.Router();

const Review=require("../models/Review");

// Get Reviews

router.get("/:photographerId",async(req,res)=>{

    try{

        const reviews=await Review.find({

            photographer:req.params.photographerId

        }).sort({

            createdAt:-1

        });

        res.json(reviews);

    }

    catch(err){

        res.status(500).json({

            message:"Server Error"

        });

    }

});

// Add Review

router.post("/",async(req,res)=>{

    try{

        const review=new Review(req.body);

        await review.save();

        res.status(201).json(review);

    }

    catch(err){

        res.status(400).json({

            message:err.message

        });

    }

});

module.exports=router;