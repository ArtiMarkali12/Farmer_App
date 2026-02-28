const express = require("express");
const router = express.Router();
const adminController = require("../controllers/admin.controller");

// Admin login
router.post("/login", adminController.login);

// Get all users
router.get("/users", adminController.getAllUsers);

// Update user status
router.put("/users/:id/status", adminController.updateUserStatus);

// Get all products
router.get("/products", adminController.getAllProducts);

// Update product status
router.put("/products/:id/status", adminController.updateProductStatus);

module.exports = router;
