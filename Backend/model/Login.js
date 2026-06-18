import mongoose from "mongoose";
import bcrypt from "bcrypt";

const loginSchema = new mongoose.Schema({

    email: { type: String, required: true },
    
    password: { type: String, required: true },
});

loginSchema.methods.comparePassword = async function (enteredPassword) {
    return await bcrypt.compare(enteredPassword, this.password);
};
const Login = mongoose.model("Login", loginSchema);

export default Login;
