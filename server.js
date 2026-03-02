// require("dotenv").config();
// const express = require("express");
// const connectDB = require("./src/config/db");

// const app = express();

// // Connect to MongoDB Atlas
// connectDB();

// // Middleware
// app.use(express.json());
// app.use(require("cors")());

// // Routes
// app.use("/api/users", require("./src/routes/user.routes"));
// app.use("/api/products", require("./src/routes/product.routes"));
// app.use("/api/admin", require("./src/routes/admin.routes"));
// app.use("/api/categories", require("./src/routes/category.routes"));

// // Default Route
// app.get("/", (req, res) => {
//   res.send("FarmerApp API Running...");
// });

// // Handle Invalid Routes
// app.use((req, res) => {
//   res.status(404).json({
//     success: false,
//     message: "Route not found",
//   });
// });

// const PORT = process.env.PORT || 5000;

// app.listen(PORT, () => {
//   console.log(`🚀 Server running on port ${PORT}`);
// });
















require("dotenv").config();
const express = require("express");
const cors = require("cors");
const connectDB = require("./src/config/db");

const app = express();

// Connect Database
connectDB();

// Middlewares
app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// 🔎 Debug Route (check if server working)
app.get("/", (req, res) => {
  res.status(200).json({
    success: true,
    message: "FarmerApp API Running...",
  });
});

// Routes
app.use("/api/users", require("./src/routes/user.routes"));
app.use("/api/products", require("./src/routes/product.routes"));
app.use("/api/admin", require("./src/routes/admin.routes"));
app.use("/api/categories", require("./src/routes/category.routes"));
app.use("/api/subcategories", require("./src/routes/subcategory.routes"));
app.use("/api/user-products", require("./src/routes/userProduct.routes"));

app.use("/api/notifications", require("./src/routes/notification.routes"));



// 404 Handler (ALWAYS last)
app.use((req, res) => {
  res.status(404).json({
    success: false,
    message: "Route not found",
  });
});

const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
  console.log(`🚀 Server running on port ${PORT}`);
});