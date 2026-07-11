const express = require("express");
const Contact = require("../models/Contact");

const router = express.Router();

// Save Contact Message

router.post("/", async (req, res) => {

    try {

        const contact = new Contact(req.body);

        await contact.save();

        res.status(201).json({
            message: "Message sent successfully."
        });

    }

    catch (error) {

        console.log(error);

        res.status(500).json({
            message: "Server Error"
        });

    }

});

// Get All Messages

router.get("/", async (req, res) => {

    try {

        const contacts = await Contact.find().sort({
            createdAt: -1
        });

        res.json(contacts);

    }

    catch (error) {

        console.log(error);

        res.status(500).json({
            message: "Server Error"
        });

    }

});

module.exports = router;