// ==========================================
// LensLuck Review Routes
// ==========================================

const express = require("express");

const Review = require("../models/Review");

const router = express.Router();


// ==========================================
// ADD REVIEW
// ==========================================

router.post("/", async (req, res) => {

    try {


        const review = new Review(req.body);


        await review.save();


        res.status(201).json({

            message:"Review Added Successfully",

            review

        });


    }

    catch(error){


        console.log(error);


        res.status(500).json({

            message:error.message

        });


    }

});



// ==========================================
// GET REVIEWS BY PHOTOGRAPHER
// ==========================================

router.get("/:id", async(req,res)=>{

    try{


        const reviews = await Review.find({

            photographerId:req.params.id

        })
        .sort({

            createdAt:-1

        });


        res.json(reviews);



    }

    catch(error){


        console.log(error);


        res.status(500).json({

            message:error.message

        });


    }


});



module.exports = router;