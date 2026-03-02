const Otp = require("../models/otp.model");
const User = require("../models/user.model");

const generateOtp = () => {
  return Math.floor(100000 + Math.random() * 900000).toString();
};

// SEND OTP
exports.sendOtp = async (mobile) => {
  const user = await User.findOne({ mobile });
  if (!user) throw new Error("User not found");

  const otpCode = generateOtp();
  const expiresAt = new Date(Date.now() + 5 * 60 * 1000); // 5 min

  await Otp.deleteMany({ mobile });

  await Otp.create({
    mobile,
    otp: otpCode,
    expiresAt,
  });

  return otpCode; // only for testing
};

// VERIFY OTP
exports.verifyOtp = async (mobile, otp) => {
  const record = await Otp.findOne({ mobile, otp });

  if (!record) throw new Error("Invalid OTP");

  if (record.expiresAt < new Date()) {
    throw new Error("OTP Expired");
  }

  const user = await User.findOne({ mobile });
  if (!user) throw new Error("User not found");

  user.otp_verified = true;

  if (user.role === "buyer" || user.role === "admin") {
    user.status = "active";
  } else {
    user.status = "pending_physical";
  }

  await user.save();

  await Otp.deleteMany({ mobile });

  return user;
};