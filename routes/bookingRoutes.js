const express = require("express");
const Booking = require("../models/Booking");

const router = express.Router();

// Create Booking
router.post("/", async (req, res) => {

    try {

        const booking = new Booking(req.body);

        await booking.save();

        res.status(201).json({
            message: "Booking created successfully.",
            booking
        });

    } catch (error) {

        console.log(error);

        res.status(500).json({
            message: "Server Error"
        });

    }

});

// Get All Bookings
router.get("/", async (req, res) => {

    try {

        const bookings = await Booking.find()
            .populate("photographer");

        res.json(bookings);

    } catch (error) {

        console.log(error);

        res.status(500).json({
            message: "Server Error"
        });

    }

});
// =====================================
// APPROVE BOOKING
// =====================================

router.put("/:id/approve", async (req, res) => {

    try {

        const booking = await Booking.findByIdAndUpdate(

            req.params.id,

            { status: "Approved" },

            { new: true }

        );

        res.json(booking);

    } catch (error) {

        res.status(500).json({
            message: "Server Error"
        });

    }

});

// =====================================
// REJECT BOOKING
// =====================================

router.put("/:id/reject", async (req, res) => {

    try {

        const booking = await Booking.findByIdAndUpdate(

            req.params.id,

            { status: "Rejected" },

            { new: true }

        );

        res.json(booking);

    } catch (error) {

        res.status(500).json({
            message: "Server Error"
        });

    }

});

// =====================================
// DELETE BOOKING
// =====================================

router.delete("/:id", async (req, res) => {

    try {

        await Booking.findByIdAndDelete(req.params.id);

        res.json({
            message: "Booking deleted."
        });

    } catch (error) {

        res.status(500).json({
            message: "Server Error"
        });

    }

});
module.exports = router;