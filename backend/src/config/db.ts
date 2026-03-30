import mongoose from "mongoose";

// connect our db
export const connectDB = async () => {
  try {
    const conn = await mongoose.connect(process.env.MONGO_URL as string);
    console.log(`✅ MongoDB Connected: ${conn.connection.host}`);
    console.log("ENV CHECK:", process.env.MONGO_URL);
  } catch (error) {
    console.error(`❌ Error: ${(error as Error).message}`);
    process.exit(1); // Exit process with failure
  }
};
