import type { Server } from "http";
import app from "./app";
import mongoose from "mongoose";
import env from "./config/env";

const port = env.PORT || 8080;
let server: Server;

const startServer = async () => {
  try {
    await mongoose.connect(env.MONGO_URI);
    console.log("Connected to DB");
    server = app.listen(port, () => {
      console.log(`Server is running on port ${port}`);
    });
  } catch (error) {
    console.error("Error connecting to DB", error);
    process.exit(1);
  }
};

startServer();
