// const Product = require("../models/product.model");

// // Create Product
// exports.createProduct = async (data, image) => {
//   const product = await Product.create({
//     ...data,
//     img: image,
//   });

//   return product;
// };

// // Get All Products
// exports.getProducts = async () => {
//   return await Product.find()
//     .populate("category")
//     .populate("subcategory");
// };

// // Get Product By ID
// exports.getProductById = async (id) => {
//   const product = await Product.findById(id)
//     .populate("category")
//     .populate("subcategory");

//   if (!product) throw new Error("Product not found");

//   return product;
// };

// // Update Product
// exports.updateProduct = async (id, data) => {
//   const product = await Product.findByIdAndUpdate(id, data, {
//     new: true,
//   });

//   if (!product) throw new Error("Product not found");

//   return product;
// };

// // Delete Product
// exports.deleteProduct = async (id) => {
//   const product = await Product.findByIdAndDelete(id);

//   if (!product) throw new Error("Product not found");

//   return product;
// };










const Product = require("../models/product.model");
const Notification = require("../models/notification.model");

// ================= CREATE PRODUCT =================
exports.createProduct = async (data, image) => {
  const product = await Product.create({
    ...data,
    img: image,
  });

  return product;
};

// ================= GET ALL PRODUCTS =================
exports.getProducts = async () => {
  return await Product.find()
    .populate("category")
    .populate("subcategory");
};

// ================= GET PRODUCT BY ID =================
exports.getProductById = async (id) => {
  const product = await Product.findById(id)
    .populate("category")
    .populate("subcategory");

  if (!product) throw new Error("Product not found");

  return product;
};

// ================= UPDATE PRODUCT =================
exports.updateProduct = async (id, data) => {
  const product = await Product.findByIdAndUpdate(id, data, {
    new: true,
  });

  if (!product) throw new Error("Product not found");

  return product;
};

// ================= UPDATE PRODUCT STATUS (ADMIN) =================
exports.updateProductStatus = async (id, status) => {

  const product = await Product.findById(id);

  if (!product) throw new Error("Product not found");

  product.status = status;
  await product.save();

  // 🔥 SEND NOTIFICATION TO PRODUCT OWNER (only if product has a user)
  if (product.user) {
    if (status === "REJECTED") {
      await Notification.create({
        user: product.user,
        title: "Product Rejected",
        message: `${product.name} has been rejected by admin.`,
      });
    }

    if (status === "VERIFIED") {
      await Notification.create({
        user: product.user,
        title: "Product Approved",
        message: `${product.name} has been approved by admin.`,
      });
    }
  }

  return product;
};

// ================= DELETE PRODUCT =================
exports.deleteProduct = async (id) => {
  const product = await Product.findByIdAndDelete(id);

  if (!product) throw new Error("Product not found");

  return product;
};