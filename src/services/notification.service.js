const Notification = require("../models/notification.model");

exports.createNotification = async (userId, title, message) => {
  return await Notification.create({
    user: userId,
    title,
    message
  });
};

exports.getUserNotifications = async (userId) => {
  return await Notification.find({ user: userId })
    .sort({ createdAt: -1 });
};

exports.markAsRead = async (id) => {
  return await Notification.findByIdAndUpdate(
    id,
    { isRead: true },
    { new: true }
  );
};

exports.deleteNotification = async (id) => {
  return await Notification.findByIdAndDelete(id);
};

exports.getAllNotifications = async () => {
  return await Notification.find()
    .populate("user", "name email")
    .sort({ createdAt: -1 });
};