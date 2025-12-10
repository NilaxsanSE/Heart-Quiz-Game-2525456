import mongoose from "mongoose";

export const connectDB = async () => {
    await mongoose.connect('mongodb+srv://Nilaxsan:nilaxsanuobsep@cluster0.ekifdny.mongodb.net/heart-quiz')
        .then(() => {
            console.log("DB Connected");
        })
        .catch((error) => {
            console.error("DB Connection Error:", error);
            process.exit(1); // Exit process if DB connection fails
        });

   
}