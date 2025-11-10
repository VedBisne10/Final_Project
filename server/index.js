import express from "express";
import * as dotenv from "dotenv";
import cors from "cors";
import mongoose from "mongoose";
import UserRoutes from "./routes/User.js";
import FoodRoutes from "./routes/Food.js";
dotenv.config();

const app = express();
app.use(cors());
app.use(express.json({ limit: "50mb" }));
app.use(express.urlencoded({ extended: true })); // for form data

app.use("/api/user/", UserRoutes);
app.use("/api/food/", FoodRoutes);

// error handler
app.use((err, req, res, next) => {
  const status = err.status || 500;
  const message = err.message || "Something went wrong";
  return res.status(status).json({
    success: false,
    status,
    message,
  });
});

app.get("/", async (req, res) => {
  res.status(200).json({
    message: "Hello developers from GFG",
  });
});

const connectDB = async () => {
  try {
    mongoose.set("strictQuery", true);
    const conn = await mongoose.connect(process.env.MONGODB_URL, {
      useNewUrlParser: true,
      useUnifiedTopology: true,
    });
    console.log(`MongoDB Connected: ${conn.connection.host}`);
    // Log the database name to verify we're connected to the right DB
    console.log(`Database Name: ${conn.connection.name}`);
  } catch (err) {
    console.error("Failed to connect to MongoDB");
    console.error(`Error: ${err.message}`);
    // Exit with failure if we can't connect to MongoDB
    process.exit(1);
  }
};

const startServer = async () => {
  try {
    await connectDB();
    const port = process.env.PORT || 8080;
    
    // Check if port is in use, increment until we find an open port
    const server = app.listen(port)
      .on('error', (err) => {
        if (err.code === 'EADDRINUSE') {
          console.log(`Port ${port} is busy, trying ${port + 1}`);
          server.listen(port + 1);
        } else {
          console.error('Server error:', err);
        }
      })
      .on('listening', () => {
        const actualPort = server.address().port;
        console.log(`Server started successfully on port ${actualPort}`);
        console.log(`API URL: http://localhost:${actualPort}/api`);
      });
  } catch (error) {
    console.error('Failed to start server:', error);
    process.exit(1);
  }
};

startServer();
