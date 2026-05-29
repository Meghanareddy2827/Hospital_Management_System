const mongoose = require("mongoose");
const express = require("express");
const cors = require("cors");

const app = express();

app.use(cors());
app.use(express.json());

// import routes
const doctorRoutes = require("./routes/doctorRoutes");

// use routes
app.use("/api/doctors", doctorRoutes);

app.listen(5000, () => {
  console.log("Server running on port 5000");
});
mongoose.connect("mongodb://127.0.0.1:27017/hospitalDB")
.then(() => console.log("MongoDB Connected"))
.catch(err => console.log(err));