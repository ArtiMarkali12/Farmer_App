const express = require("express");
const router = express.Router();
const controller = require("../controllers/userProduct.controller");

// GET ALL (Admin)
router.get("/", controller.getAllUserProducts);

// POST - Add product to user
router.post("/", controller.addUserProduct);

// GET by userId
router.get("/:userId", controller.getUserProducts);

// DELETE
router.delete("/:id", controller.deleteUserProduct);

module.exports = router;