import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import connectToDB from "./config/db.js";

// env config
dotenv.config();

// connect to db
connectToDB();

const app = express();

// middlewares
app.use(
  cors({
    origin: "*",
  }),
);

// Server is healthy
app.use("/healthy", (req, res) => {
  res.send("Server is healthy");
});

app.listen(process.env.PORT, () => {
  console.log(`Server is listening on port ${process.env.PORT}`);
});
