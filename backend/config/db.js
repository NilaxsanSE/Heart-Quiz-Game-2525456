import mongoose from "mongoose";

export const connectDB = async () => {
    await mongoose.connect('Paste Your database Link')
        .then(() => {
            console.log("DB Connected");
        })
        .catch((error) => {
            console.error("DB Connection Error:", error);
            process.exit(1); // Exit process if DB connection fails
        });

   
}
