// const express = require("express");
// const router = express.Router();

// const userController = require("../controllers/user.controller");
// const upload = require("../middleware/fileUpload.middleware");

// // ================= POST =================
// router.post("/login", userController.login);
// router.post("/register", userController.register);
// router.post("/verify-otp", userController.verifyOtp);

// // ================= PUT =================
// router.put(
//   "/verify-physical/:id",
//   upload.single("photo"),
//   userController.verifyPhysical
// );

// // ================= GET =================

// // ⚠️ IMPORTANT: Specific routes first
// router.get("/pending/physical", userController.getAllPendingPhysical);
// router.get("/pending/physical/:id", userController.getPendingPhysicalById);

// // Then dynamic route
// router.get("/:id", userController.getUserById);

// // Then root route
// router.get("/", userController.getAllUsers);

// module.exports = router;





const express = require("express");
const router = express.Router();

const userController = require("../controllers/user.controller");
const upload = require("../middleware/fileUpload.middleware");

// ================= AUTH =================
router.post("/register", userController.register);
router.post("/login", userController.login);

// ================= OTP =================
router.post("/send-otp", userController.sendOtp);
router.post("/verify-otp", userController.verifyOtp);

// ================= PHYSICAL VERIFICATION =================
router.put(
  "/verify-physical/:id",
  upload.single("photo"),
  userController.verifyPhysical
);

// ================= GET =================

// ⚠️ Specific routes first (very important)
router.get("/pending/physical", userController.getAllPendingPhysical);
router.get("/pending/physical/:id", userController.getPendingPhysicalById);

// Then dynamic route
router.get("/:id", userController.getUserById);

// Then root route
router.get("/", userController.getAllUsers);

module.exports = router;