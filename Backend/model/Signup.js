import mongoose from "mongoose";
import bcrypt from "bcrypt";
const SignupSchema = new mongoose.Schema({

    UserName: { type: String, required: true },
    FirstName:{type:String, required: true},
    LastName:{type:String, required: true},
    DateofBirth:{type:Date, required: true, default: Date.now, get: (date) => date.toISOString().split("T")[0],},
    Age:{type:Number, },
    FileUpload:{type: String, },//image URL
    Email: { type: String, required: true, unique: true },

    password: { type: String, required: true },
});
SignupSchema.methods.comparePassword = async function (enteredPassword) {
    return await bcrypt.compare(enteredPassword, this.password);
};
const SignupModel = mongoose.model("Signup", SignupSchema);
export default SignupModel;