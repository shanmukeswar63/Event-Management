
const User = require("../models/userModel");

// CREATE
exports.addUser = async (req, res) => {
    try {
        const user = new User(req.body);
        await user.save();
        res.status(201).send("User Added");
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

// READ
exports.getUsers = async (req, res) => {
    try {
        const data = await User.find();
        res.json(data);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

// UPDATE
exports.updateUser = async (req, res) => {
    try {
        const user = await User.findByIdAndUpdate(
            req.params.id,
            req.body,
            { new: true, runValidators: true }
        );

        if (!user) {
            return res.status(404).send("User Not Found");
        }

        res.send("User Updated");
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

// DELETE
exports.deleteUser = async (req, res) => {
    try {
        const user = await User.findByIdAndDelete(req.params.id);

        if (!user) {
            return res.status(404).send("User Not Found");
        }

        res.send("User Deleted");
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};
