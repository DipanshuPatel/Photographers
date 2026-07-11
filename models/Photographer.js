const mongoose = require("mongoose");


const photographerSchema = new mongoose.Schema({

    name: {

        type: String,

        required: true

    },


    category: {

        type: String,

        required: true

    },


    city: {

        type: String,

        required: true

    },


    experience: {

        type: String,

        required: true

    },


    phone: {

        type: String,

        required: true

    },


    email: {

        type: String

    },


    instagram: {

        type: String

    },


    website: {

        type: String

    },


    profileImage: {

        type: String

    },


    gallery: [

        {

            type:String

        }

    ],


    description: {

        type:String

    },


    rating: {

        type:Number,

        default:0

    },


    reviews:[

        {

            name:String,

            rating:Number,

            comment:String,

            date:{

                type:Date,

                default:Date.now

            }

        }

    ]

},

{
    timestamps:true
});


module.exports = mongoose.model(
    "Photographer",
    photographerSchema
);