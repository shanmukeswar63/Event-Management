
const express = require("express");
const mongoose = require("mongoose");
const path = require("path");

const userController = require("./controllers/userController");

const app = express();

// Middleware
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Serve frontend HTML files
app.use(express.static(path.join(__dirname, "public")));

// Homepage
app.get("/", (req, res) => {
    res.sendFile(path.join(__dirname, "public", "login.html"));
});

// MongoDB connection
const MONGODB_URI =
    process.env.MONGODB_URI || "mongodb://127.0.0.1:27017/testdb";

// CRUD Routes
app.post("/add", userController.addUser);
app.get("/users", userController.getUsers);
app.put("/update/:id", userController.updateUser);
app.delete("/delete/:id", userController.deleteUser);

// Start server
const PORT = process.env.PORT || 3000;

async function startServer() {
    try {
        await mongoose.connect(MONGODB_URI);

        console.log("MongoDB Connected Successfully");

        app.listen(PORT, "0.0.0.0", () => {
            console.log(`Server running on port ${PORT}`);
        });

    } catch (error) {
        console.error("Server startup error:", error);
        process.exit(1);
    }
}

startServer();
