const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");
const { createServer } = require("http");
const authRoutes = require("./routes/auth");
const app = express();
const httpServer = createServer(app);
app.use("/uploads", express.static("uploads"));
const vehicleRoutes = require("./routes/Vehicle");
const BookingRoutes = require("./routes/bookingRoutes");
const adminRoutes = require("./routes/adminRoutes");


const PORT = process.env.PORT || 5000;

app.use(express.json());
app.use(cors());
app.use("/auth", authRoutes);
app.use("/vehicle",vehicleRoutes);
app.use("/booking", BookingRoutes);
app.use("/admin", adminRoutes);


mongoose.connect("mongodb://127.0.0.1:27017/bike-rental-app");

httpServer.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
});
