
const express = require("express");
const cors = require("cors");
const dotenv = require("dotenv");
const multer = require("multer");
const axios = require("axios");
const FormData = require("form-data");

dotenv.config();

const app = express();

// Middleware
app.use(cors({
    origin: "http://localhost:5173"
}));

app.use(express.json());

// Store uploaded image in memory
const storage = multer.memoryStorage();

const upload = multer({
    storage: storage,
    limits: {
        fileSize: 10 * 1024 * 1024
    },
    fileFilter: (req, file, cb) => {
        if (file.mimetype.startsWith("image/")) {
            cb(null, true);
        } else {
            cb(new Error("Only image files are allowed"));
        }
    }
});

// Home route
app.get("/", (req, res) => {
    res.json({
        message: "Road Accident Detection Backend is running"
    });
});

// Image detection route
app.post("/api/detect", upload.single("image"), async (req, res) => {

    try {
        // Check uploaded image
        if (!req.file) {
            return res.status(400).json({
                success: false,
                message: "Please upload an image"
            });
        }

        // Prepare image for FastAPI
        const form = new FormData();

        form.append(
            "file",
            req.file.buffer,
            {
                filename: req.file.originalname,
                contentType: req.file.mimetype
            }
        );

        // Send image to Python YOLO service
        const response = await axios.post(
            `${process.env.AI_SERVICE_URL}/detect`,
            form,
            {
                headers: form.getHeaders(),
                maxBodyLength: Infinity,
                timeout: 120000
            }
        );

        // Return YOLO results to frontend
        res.status(200).json(response.data);

    } catch (error) {

        console.error("Detection Error:", error.message);

        res.status(500).json({
            success: false,
            message: "Image detection failed",
            error: error.response?.data || error.message
        });
    }
});

// Handle upload errors
app.use((err, req, res, next) => {
    res.status(400).json({
        success: false,
        message: err.message
    });
});

// Start server
const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
    console.log(`Backend running at http://localhost:${PORT}`);
});
