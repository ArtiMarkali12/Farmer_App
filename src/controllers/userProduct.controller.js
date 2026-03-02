const userProductService = require("../services/userProduct.service");

// ================= GET ALL USER-PRODUCTS =================
exports.getAllUserProducts = async (req, res) => {
  try {
    const products = await userProductService.getAllUserProducts();

    res.json({
      success: true,
      data: products
    });

  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
};

// ================= ADD PRODUCT TO USER =================
exports.addUserProduct = async (req, res) => {
  try {
    const { userId, productId } = req.body;

    if (!userId || !productId) {
      return res.status(400).json({
        success: false,
        message: "userId and productId are required"
      });
    }

    const data = await userProductService.addUserProduct(userId, productId);

    res.status(201).json({
      success: true,
      message: "Product added to user",
      data
    });

  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
};


// Get products of specific user
exports.getUserProducts = async (req, res) => {
  try {
    const { userId } = req.params;

    if (!userId) {
      return res.status(400).json({
        success: false,
        message: "userId is required"
      });
    }

    const products = await userProductService.getUserProducts(userId);

    res.json({
      success: true,
      data: products
    });

  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
};


// Delete userProduct mapping
exports.deleteUserProduct = async (req, res) => {
  try {
    const { id } = req.params;

    await userProductService.removeUserProduct(id);

    res.json({
      success: true,
      message: "Removed successfully"
    });

  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
};