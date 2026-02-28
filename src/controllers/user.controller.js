const userService = require("../services/user.service");

exports.login = async (req, res) => {
  try {
    const { mobile, password } = req.body;
    const user = await userService.loginUser(mobile, password);
    res.status(200).json({ 
      success: true, 
      message: "Login successful",
      data: user 
    });
  } catch (error) {
    res.status(400).json({ success: false, message: error.message });
  }
};

exports.register = async (req, res) => {
  try {
    const user = await userService.registerUser(req.body);
    res.status(201).json({ success: true, data: user });
  } catch (error) {
    res.status(400).json({ success: false, message: error.message });
  }
};

exports.verifyOtp = async (req, res) => {
  try {
    const { mobile } = req.body;
    const user = await userService.verifyOtp(mobile);
    res.status(200).json({ success: true, data: user });
  } catch (error) {
    res.status(400).json({ success: false, message: error.message });
  }
};

exports.verifyPhysical = async (req, res) => {
  try {
    const photoUrl = req.file ? `data:${req.file.mimetype};base64,${req.file.buffer.toString('base64')}` : null;
    const user = await userService.verifyPhysical(req.params.id, photoUrl);
    res.status(200).json({ success: true, data: user });
  } catch (error) {
    res.status(400).json({ success: false, message: error.message });
  }
};

exports.getAllUsers = async (req, res) => {
  try {
    const users = await userService.getAllUsers();
    res.status(200).json({ success: true, data: users });
  } catch (error) {
    res.status(400).json({ success: false, message: error.message });
  }
};

exports.getUserById = async (req, res) => {
  try {
    const user = await userService.getUserById(req.params.id);
    res.status(200).json({ success: true, data: user });
  } catch (error) {
    res.status(400).json({ success: false, message: error.message });
  }
};

exports.getAllPendingPhysical = async (req, res) => {
  try {
    const users = await userService.getAllPendingPhysical();
    res.status(200).json({ success: true, data: users });
  } catch (error) {
    res.status(400).json({ success: false, message: error.message });
  }
};

exports.getPendingPhysicalById = async (req, res) => {
  try {
    const user = await userService.getPendingPhysicalById(req.params.id);
    res.status(200).json({ success: true, data: user });
  } catch (error) {
    res.status(400).json({ success: false, message: error.message });
  }
};

exports.profile = async (req, res) => {
  try {
    const user = await userService.getProfile(req.params.id);
    res.status(200).json({ success: true, data: user });
  } catch (error) {
    res.status(400).json({ success: false, message: error.message });
  }
};