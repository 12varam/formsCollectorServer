import User from "../models/userModel.js"

export const getUsers = async (req, res) => {
    try {
        const users = await User.find();

        return res.status(200).json({
            message: "Successfully got users",
            users
        });
    } catch (error) {
        console.log(error);
        return res.status(500).json({ message: "Internal server error" });
    }
};

export const addUser = async (req, res) => {
    try {
        const newUserData = req.body;

        if (!newUserData.name || !newUserData.phoneNumber || !newUserData.region || !newUserData.medicine) {
            return res.status(401).json({ message: "Wrong data" });
        }

        const newUser = await User.create(newUserData);

        return res.status(201).json({
            message: "Successfully added new User",
            user: newUser
        });
    } catch (error) {
        console.log(error);
        return res.status(500).json({ message: "Internal server error" });
    }
};