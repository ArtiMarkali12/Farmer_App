const mongoose = require("mongoose");

const userSchema = new mongoose.Schema(
  {
    role: {
      type: String,
      enum: ["farmer", "supplier", "buyer", "admin"],
      required: true,
    },

    fname: {
      type: String,
      required: true,
      trim: true,
    },

    mname: {
      type: String,
      trim: true,
    },

    lname: {
      type: String,
      required: true,
      trim: true,
    },

    gender: {
      type: String,
      enum: ["male", "female", "other"],
      required: true,
    },

    dob: {
      type: Date,
      required: true,
    },

    mobile: {
      type: String,
      required: true,
      unique: true,
    },

    password: {
      type: String,
      required: true,
    },

    address: {
      type: String,
      required: true,
    },

    pincode: {
      type: String,
      required: true,
    },

   photo: {
  type: String // base64 string
},
    licenseId: {
      type: String,
      required: function () {
        return this.role === "supplier";
      },
    },

    otp_verified: {
      type: Boolean,
      default: false,
    },

    physical_verified: {
      type: Boolean,
      default: false,
    },

    status: {
      type: String,
      enum: ["pending_otp", "pending_physical", "active", "rejected"],
      default: "pending_otp",
    },
  },
  { timestamps: true }
);

module.exports = mongoose.model("User", userSchema);