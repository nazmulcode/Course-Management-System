import mongoose from "mongoose";

const connectDB = async () => {
  try {
    const conn = await mongoose.connect(process.env.MONGO_URI);
    console.log(`MongoDB connect successfully: ${conn.connection.host}`);

    console.log(`MongoDB connection port: ${conn.connection.port}`);
  } catch (error) {
    console.error("MongoDB Connection Failed", error.message);
    process.exit(1);
  }
};

export default connectDB;
