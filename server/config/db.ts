import mongoose from "mongoose";

const connectDB = async () => {
  try {
    mongoose.connection.on("connected", () => {
      console.log("Connected to MongoDB");
    });
    console.log(process.env.MONGODB_URI)
    await mongoose.connect(process.env.MONGODB_URI as string);
  } catch (error: any) {
    console.log(error)
    console.error("MongoDB connection error:", error.message);
  }
};

export default connectDB;
