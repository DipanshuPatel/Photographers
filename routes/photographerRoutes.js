const express = require("express");
const Photographer = require("../models/Photographer");

const router = express.Router();

// Get all photographers
router.get("/", async (req, res) => {
    try {
        const photographers = await Photographer.find();
        res.json(photographers);
    } catch (err) {
        res.status(500).json({ message: err.message });
    }
});

// Add photographer
router.post("/", async (req, res) => {
    try {
        const photographer = new Photographer(req.body);
        await photographer.save();
        res.status(201).json(photographer);
    } catch (err) {
        res.status(400).json({ message: err.message });
    }
});
// Get photographer by ID
router.get("/:id", async (req, res) => {

    try {

        const photographer = await Photographer.findById(req.params.id);

        res.json(photographer);

    } catch (err) {

        res.status(404).json({
            message: "Photographer not found"
        });

    }

});
// =====================================
// DELETE PHOTOGRAPHER
// =====================================

router.delete("/:id", async (req, res) => {

    try {

        const photographer = await Photographer.findByIdAndDelete(req.params.id);

        if (!photographer) {

            return res.status(404).json({
                message: "Photographer not found."
            });

        }

        res.json({
            message: "Photographer deleted successfully."
        });

    } catch (error) {

        console.log(error);

        res.status(500).json({
            message: "Server Error"
        });

    }

});
// =====================================
// UPDATE PHOTOGRAPHER
// =====================================

router.put("/:id", async (req, res) => {

    try {

        const photographer = await Photographer.findByIdAndUpdate(

            req.params.id,

            req.body,

            {
                new: true,
                runValidators: true
            }

        );

        if (!photographer) {

            return res.status(404).json({
                message: "Photographer not found."
            });

        }

        res.json(photographer);

    } catch (error) {

        console.log(error);

        res.status(500).json({
            message: "Server Error"
        });

    }

});
module.exports = router;