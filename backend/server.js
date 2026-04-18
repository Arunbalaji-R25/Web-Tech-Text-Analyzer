const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");

const app = express();
app.use(cors());
app.use(express.json());

// MongoDB Connection
mongoose.connect("mongodb://127.0.0.1:27017/textDB")
.then(() => console.log("MongoDB Connected"))
.catch(err => console.log(err));

// Model
const Text = require("./models/Text");

// Routes

// Save text
app.post("/save", async (req, res) => {
    const newText = new Text({
        content: req.body.content
    });

    await newText.save();
    res.json({ message: "Saved successfully" });
});

// Fetch all texts
app.get("/texts", async (req, res) => {
    const data = await Text.find();
    res.json(data);
});

app.listen(5000, () => {
    console.log("Server running on port 5000");
});