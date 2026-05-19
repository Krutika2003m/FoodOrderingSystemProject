import mongoose from "mongoose";

export const connectDB = async () => {
    try {
        await mongoose.connect('mongodb//fooduser:foodpass123@food-delivery-db.pypvrec.mongodb.net/?appName=foodorderingsystem');

        console.log("DB CONNECTED");
    } catch (error) {
        console.log("MongoDB Error:", error.message);
    }
};

// import mongoose from "mongoose";
// import dotenv from 'dotenv';
// dotenv.config();

// export const connectDB = async () => {
//   mongoose.connection.on("connected", () => {
//     console.log("✅ MongoDB Connected");
//   });

//   mongoose.connection.on("error", (err) => {
//     console.log("❌ MongoDB Connection Error:", err.message);
//   });

//   await mongoose.connect(process.env.MONGOURL);
// };