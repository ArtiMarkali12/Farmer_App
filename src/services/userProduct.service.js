const UserProduct = require("../models/userProduct.model");

// ================= GET ALL USER-PRODUCTS =================
exports.getAllUserProducts = async () => {
  return await UserProduct.find()
    .populate("user")
    .populate("product");
};

// ================= ADD PRODUCT TO USER =================
exports.addUserProduct = async (userId, productId) => {
  return await UserProduct.create({
    user: userId,
    product: productId
  });
};

// ================= GET USER PRODUCTS =================

exports.getUserProducts = async (userId) => {
  return await UserProduct.find({ user: userId })
    .populate("product");
};

exports.removeUserProduct = async (id) => {
  return await UserProduct.findByIdAndDelete(id);
};