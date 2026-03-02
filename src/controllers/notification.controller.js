const notificationService = require("../services/notification.service");

exports.createNotification = async (req, res) => {
  try {
    const { userId, title, message } = req.body;

    const notification = await notificationService.createNotification(
      userId,
      title,
      message
    );

    res.status(201).json({
      success: true,
      message: "Notification created",
      data: notification
    });

  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
};

exports.getUserNotifications = async (req, res) => {
  try {
    const notifications =
      await notificationService.getUserNotifications(req.params.userId);

    res.json({
      success: true,
      data: notifications
    });

  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
};

exports.markAsRead = async (req, res) => {
  try {
    const notification =
      await notificationService.markAsRead(req.params.id);

    res.json({
      success: true,
      message: "Marked as read",
      data: notification
    });

  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
};

exports.deleteNotification = async (req, res) => {
  try {
    await notificationService.deleteNotification(req.params.id);

    res.json({
      success: true,
      message: "Notification deleted"
    });

  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
};

exports.getAllNotifications = async (req, res) => {
  try {
    const notifications =
      await notificationService.getAllNotifications();

    res.json({
      success: true,
      data: notifications
    });

  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
};