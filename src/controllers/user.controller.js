// const userService = require("../services/user.service");

// exports.login = async (req, res) => {
//   try {
//     const { mobile, password } = req.body;
//     const user = await userService.loginUser(mobile, password);
//     res.status(200).json({ 
//       success: true, 
//       message: "Login successful",
//       data: user 
//     });
//   } catch (error) {
//     res.status(400).json({ success: false, message: error.message });
//   }
// };

// exports.register = async (req, res) => {
//   try {
//     const user = await userService.registerUser(req.body);
//     res.status(201).json({ success: true, data: user });
//   } catch (error) {
//     res.status(400).json({ success: false, message: error.message });
//   }
// };

// exports.verifyOtp = async (req, res) => {
//   try {
//     const { mobile } = req.body;
//     const user = await userService.verifyOtp(mobile);
//     res.status(200).json({ success: true, data: user });
//   } catch (error) {
//     res.status(400).json({ success: false, message: error.message });
//   }
// };

// exports.verifyPhysical = async (req, res) => {
//   try {
//     const photoUrl = req.file ? `data:${req.file.mimetype};base64,${req.file.buffer.toString('base64')}` : null;
//     const user = await userService.verifyPhysical(req.params.id, photoUrl);
//     res.status(200).json({ success: true, data: user });
//   } catch (error) {
//     res.status(400).json({ success: false, message: error.message });
//   }
// };

// exports.getAllUsers = async (req, res) => {
//   try {
//     const users = await userService.getAllUsers();
//     res.status(200).json({ success: true, data: users });
//   } catch (error) {
//     res.status(400).json({ success: false, message: error.message });
//   }
// };

// exports.getUserById = async (req, res) => {
//   try {
//     const user = await userService.getUserById(req.params.id);
//     res.status(200).json({ success: true, data: user });
//   } catch (error) {
//     res.status(400).json({ success: false, message: error.message });
//   }
// };

// exports.getAllPendingPhysical = async (req, res) => {
//   try {
//     const users = await userService.getAllPendingPhysical();
//     res.status(200).json({ success: true, data: users });
//   } catch (error) {
//     res.status(400).json({ success: false, message: error.message });
//   }
// };

// exports.getPendingPhysicalById = async (req, res) => {
//   try {
//     const user = await userService.getPendingPhysicalById(req.params.id);
//     res.status(200).json({ success: true, data: user });
//   } catch (error) {
//     res.status(400).json({ success: false, message: error.message });
//   }
// };

// exports.profile = async (req, res) => {
//   try {
//     const user = await userService.getProfile(req.params.id);
//     res.status(200).json({ success: true, data: user });
//   } catch (error) {
//     res.status(400).json({ success: false, message: error.message });
//   }
// };









const userService = require("../services/user.service");
const otpService = require("../services/otp.service");

// ================= LOGIN =================
exports.login = async (req, res) => {
  try {
    const { mobile, password } = req.body;

    const user = await userService.loginUser(mobile, password);

    res.status(200).json({
      success: true,
      message: "Login successful",
      data: user,
    });
  } catch (error) {
    res.status(400).json({
      success: false,
      message: error.message,
    });
  }
};

// ================= REGISTER =================
exports.register = async (req, res) => {
  try {
    const user = await userService.registerUser(req.body);

    // Generate OTP after register
    const otp = await otpService.sendOtp(user.mobile);

    res.status(201).json({
      success: true,
      message: "User registered successfully. OTP sent.",
      data: {
        _id: user._id,
        role: user.role,
        fname: user.fname,
        mname: user.mname,
        lname: user.lname,
        gender: user.gender,
        dob: user.dob,
        mobile: user.mobile,
        address: user.address,
        pincode: user.pincode,
        photo: user.photo,
        licenseId: user.licenseId,
        otp_verified: user.otp_verified,
        physical_verified: user.physical_verified,
        status: user.status,
        createdAt: user.createdAt,
        updatedAt: user.updatedAt
      },
      otp: otp  // Remove this in production
    });
  } catch (error) {
    res.status(400).json({
      success: false,
      message: error.message,
    });
  }
};

// ================= SEND OTP =================
exports.sendOtp = async (req, res) => {
  try {
    const { mobile } = req.body;

    const otp = await otpService.sendOtp(mobile);

    res.status(200).json({
      success: true,
      message: "OTP sent successfully",
      otp: otp, // Remove this in production
    });
  } catch (error) {
    res.status(400).json({
      success: false,
      message: error.message,
    });
  }
};

// ================= VERIFY OTP =================
exports.verifyOtp = async (req, res) => {
  try {
    const { mobile, otp } = req.body;

    // Validate OTP
    const user = await otpService.verifyOtp(mobile, otp);

    res.status(200).json({
      success: true,
      message: "OTP verified successfully",
      data: user,
    });
  } catch (error) {
    res.status(400).json({
      success: false,
      message: error.message,
    });
  }
};

// ================= VERIFY PHYSICAL =================
exports.verifyPhysical = async (req, res) => {
  try {
    const photoUrl = req.file
      ? `data:${req.file.mimetype};base64,${req.file.buffer.toString(
          "base64"
        )}`
      : null;

    const user = await userService.verifyPhysical(req.params.id, photoUrl);

    res.status(200).json({
      success: true,
      message: "Physical verification submitted",
      data: user,
    });
  } catch (error) {
    res.status(400).json({
      success: false,
      message: error.message,
    });
  }
};

// ================= GET ALL USERS =================
exports.getAllUsers = async (req, res) => {
  try {
    const users = await userService.getAllUsers();

    res.status(200).json({
      success: true,
      data: users,
    });
  } catch (error) {
    res.status(400).json({
      success: false,
      message: error.message,
    });
  }
};

// ================= GET USER BY ID =================
exports.getUserById = async (req, res) => {
  try {
    const user = await userService.getUserById(req.params.id);

    res.status(200).json({
      success: true,
      data: user,
    });
  } catch (error) {
    res.status(400).json({
      success: false,
      message: error.message,
    });
  }
};

// ================= GET PENDING PHYSICAL =================
exports.getAllPendingPhysical = async (req, res) => {
  try {
    const users = await userService.getAllPendingPhysical();

    res.status(200).json({
      success: true,
      data: users,
    });
  } catch (error) {
    res.status(400).json({
      success: false,
      message: error.message,
    });
  }
};

exports.getPendingPhysicalById = async (req, res) => {
  try {
    const user = await userService.getPendingPhysicalById(req.params.id);

    res.status(200).json({
      success: true,
      data: user,
    });
  } catch (error) {
    res.status(400).json({
      success: false,
      message: error.message,
    });
  }
};

// ================= PROFILE =================
exports.profile = async (req, res) => {
  try {
    const user = await userService.getProfile(req.params.id);

    res.status(200).json({
      success: true,
      data: user,
    });
  } catch (error) {
    res.status(400).json({
      success: false,
      message: error.message,
    });
  }
};