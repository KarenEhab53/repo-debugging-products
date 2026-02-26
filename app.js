require("dotenv").config();
const express = require("express");
const mongoose = require("mongoose");
const productRoutes = require("./routes/productRoutes");

const app = express();
app.use(express.json());

//task debug for .env call mongoose connection
// improve using async and await
async function dbConnection(){
  try{
await mongoose.connect(process.env.DB_URL||"mongodb://127.0.0.1:27017/task")
console.log("Mongoose connected successfully");

  }catch(err){
    console.error("MongoDB connection error:", err);

  }
}
dbConnection();

app.use("/api", productRoutes);

app.listen(3000, () => console.log("Server Running"));
