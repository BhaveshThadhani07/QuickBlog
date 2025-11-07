import mongoose from "mongoose";

// main mongodb connection file - for connection setup

const connectDB = async () => {
  try {
    mongoose.connection.on('connected', () => {
        console.log("Database Connected")
    })
    await mongoose.connect(`${process.env.MONGODB_URI}/quickblog`);
  } catch (error) {
    console.log(error.message);
  }
};

export default connectDB;