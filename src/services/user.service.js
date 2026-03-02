const User = require("../models/user.model");
const bcrypt = require("bcryptjs");

// Login
exports.loginUser = async (mobile, password) => {
  const user = await User.findOne({ mobile });
  if (!user) throw new Error("User not found");

  const isMatch = await bcrypt.compare(password, user.password);
  if (!isMatch) throw new Error("Invalid credentials");

  return user;
};

// Register
exports.registerUser = async (data) => {
  const existingUser = await User.findOne({ mobile: data.mobile });
  if (existingUser) throw new Error("User already exists");

  const hashedPassword = await bcrypt.hash(data.password, 10);

  const user = await User.create({
    ...data,
    password: hashedPassword,
  });

  return user;
};

// Verify OTP
exports.verifyOtp = async (mobile) => {
  const user = await User.findOne({ mobile });
  if (!user) throw new Error("User not found");

  user.otp_verified = true;

  if (user.role === "buyer" || user.role === "admin") {
    user.status = "active";
  } else {
    user.status = "pending_physical";
  }

  await user.save();
  return user;
};

// Admin Physical Verification
exports.verifyPhysical = async (userId, photoUrl) => {
  const user = await User.findById(userId);
  if (!user) throw new Error("User not found");

  user.physical_verified = true;
  user.status = "active";
  if (photoUrl) user.photo = photoUrl;

  await user.save();
  return user;
};

// Get All Users
exports.getAllUsers = async () => {
  return await User.find().select("-password");
};

// Get User By ID
exports.getUserById = async (id) => {
  const user = await User.findById(id).select("-password");
  if (!user) throw new Error("User not found");
  return user;
};

// Get Pending Physical Verification Users
exports.getAllPendingPhysical = async () => {
  return await User.find({ status: "pending_physical" }).select("-password");
};

// Get Pending Physical Verification User By ID
exports.getPendingPhysicalById = async (id) => {
  const user = await User.findOne({ _id: id, status: "pending_physical" }).select("-password");
  if (!user) throw new Error("User not found or not pending physical verification");
  return user;
};

// Get Profile
exports.getProfile = async (id) => {
  return await User.findById(id).select("-password");
};

// Mark User Verified (after OTP)
exports.markUserVerified = async (mobile) => {
  const user = await User.findOne({ mobile });
  if (!user) throw new Error("User not found");

  user.otp_verified = true;

  if (user.role === "buyer" || user.role === "admin") {
    user.status = "active";
  } else {
    user.status = "pending_physical";
  }

  await user.save();
  return user;
};