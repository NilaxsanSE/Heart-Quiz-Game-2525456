import express from "express";
import cors from "cors";
import { connectDB } from "./config/db.js";
import userRouter from "./routes/userRoute.js";
import 'dotenv/config.js'
import scoreRouter from "./routes/scoreRoute.js";

// App config
const app = express();
const port = 4000;

// Middleware
app.use(express.json());
app.use(cors());

// DB connection
connectDB();

//api endpoints
app.use("/api/user", userRouter)
app.use("/api/score",scoreRouter)

app.get("/", (req, res) => {
    res.send("API is Working");
});


app.listen(port, () => {
    console.log(`Server Started On http://localhost:${port}`);
});
