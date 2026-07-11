// ==========================================
// LensLuck Backend Server
// ==========================================

require("dotenv").config();

const express = require("express");
const mongoose = require("mongoose");
const path = require("path");
const cors = require("cors");

const app = express();


// ==========================================
// ROUTES
// ==========================================

const authRoutes = require("./routes/authRoutes");
const photographerRoutes = require("./routes/photographerRoutes");
const reviewRoutes = require("./routes/reviewRoutes");
const bookingRoutes = require("./routes/bookingRoutes");
const contactRoutes = require("./routes/contactRoutes");
const uploadRoutes = require("./routes/uploadRoutes");


// ==========================================
// MIDDLEWARE
// ==========================================

app.use(cors());

app.use(express.json());

app.use(express.urlencoded({
    extended:true
}));


// ==========================================
// API ROUTES
// ==========================================

app.use("/api/auth", authRoutes);

app.use("/api/photographers", photographerRoutes);

app.use("/api/reviews", reviewRoutes);

app.use("/api/bookings", bookingRoutes);

app.use("/api/contact", contactRoutes);

app.use("/api/upload", uploadRoutes);


// ==========================================
// SERVE FRONTEND
// ==========================================

app.use(
    express.static(
        path.join(__dirname,"client")
    )
);


// Homepage

app.get("/", (req,res)=>{

    res.sendFile(
        path.join(
            __dirname,
            "client",
            "index.html"
        )
    );

});


// ==========================================
// TEST ENV VARIABLES
// ==========================================

console.log(
    "Mongo URI:",
    process.env.MONGODB_URI ? "FOUND" : "MISSING"
);


console.log(
    "Cloudinary Name:",
    process.env.CLOUDINARY_NAME ? "FOUND" : "MISSING"
);


console.log(
    "Cloudinary Key:",
    process.env.CLOUDINARY_KEY ? "FOUND" : "MISSING"
);


// ==========================================
// DATABASE CONNECTION
// ==========================================

mongoose.connect(process.env.MONGODB_URI)

.then(()=>{

    console.log("✅ MongoDB Connected");

})

.catch((error)=>{

    console.log(
        "❌ MongoDB Error:",
        error.message
    );

});


// ==========================================
// START SERVER
// ==========================================

const PORT = process.env.PORT || 3000;


app.listen(PORT,()=>{

    console.log(
        `🚀 LensLuck Server running on port ${PORT}`
    );

});