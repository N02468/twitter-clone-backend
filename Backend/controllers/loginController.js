
import Login from "../model/Login.js";

export const login = async (req, res) => {
    try {
        const { username, email, password } = req.body;
        const user = await Login.findOne({ email });
        if (!user) {
            return res.status(404).json({ message: "User not found" });
        }
        const isMatch = await user.comparePassword(password);
        if (!isMatch) {
            return res.status(401).json({ message: "Invalid credentials" });
        }
        const token = user.generateAuthToken();
        res.status(200).json({ token });
    } catch (error) {
        res.status(500).json({ message: "Server error" });
    } 

};

