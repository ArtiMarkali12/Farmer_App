const Category = require("../models/category.model");

// Create Category
exports.createCategory = async (data) => {
  const existing = await Category.findOne({ name: data.name });
  if (existing) throw new Error("Category already exists");

  return await Category.create(data);
};

// Get All
exports.getAllCategories = async () => {
  return await Category.find();
};

// Get By ID
exports.getCategoryById = async (id) => {
  const category = await Category.findById(id);
  if (!category) throw new Error("Category not found");
  return category;
};

// Update
exports.updateCategory = async (id, data) => {
  const category = await Category.findByIdAndUpdate(id, data, {
    new: true,
  });
  if (!category) throw new Error("Category not found");
  return category;
};

// Delete
exports.deleteCategory = async (id) => {
  const category = await Category.findByIdAndDelete(id);
  if (!category) throw new Error("Category not found");
  return category;
};