const express = require("express");
const router = express.Router();
const controller = require("../controllers/notification.controller");

// Create
router.post("/", controller.createNotification);

// Get all (admin)
router.get("/", controller.getAllNotifications);

// Get by user
router.get("/:userId", controller.getUserNotifications);

// Mark as read
router.put("/:id", controller.markAsRead);

// Delete
router.delete("/:id", controller.deleteNotification);

module.exports = router;