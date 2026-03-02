// const productService = require("../services/product.service");

// // CREATE
// exports.createProduct = async (req, res) => {
//   try {
//     const image = req.file
//       ? `data:${req.file.mimetype};base64,${req.file.buffer.toString("base64")}`
//       : null;

//     const product = await productService.createProduct(req.body, image);

//     res.status(201).json({
//       success: true,
//       data: product,
//     });
//   } catch (error) {
//     res.status(400).json({
//       success: false,
//       message: error.message,
//     });
//   }
// };

// // GET ALL
// exports.getProducts = async (req, res) => {
//   try {
//     const products = await productService.getProducts();

//     res.status(200).json({
//       success: true,
//       data: products,
//     });
//   } catch (error) {
//     res.status(400).json({
//       success: false,
//       message: error.message,
//     });
//   }
// };

// // GET BY ID
// exports.getProductById = async (req, res) => {
//   try {
//     const product = await productService.getProductById(req.params.id);

//     res.status(200).json({
//       success: true,
//       data: product,
//     });
//   } catch (error) {
//     res.status(404).json({
//       success: false,
//       message: error.message,
//     });
//   }
// };

// // UPDATE
// exports.updateProduct = async (req, res) => {
//   try {
//     const product = await productService.updateProduct(
//       req.params.id,
//       req.body
//     );

//     res.status(200).json({
//       success: true,
//       data: product,
//     });
//   } catch (error) {
//     res.status(404).json({
//       success: false,
//       message: error.message,
//     });
//   }
// };

// // DELETE
// exports.deleteProduct = async (req, res) => {
//   try {
//     await productService.deleteProduct(req.params.id);

//     res.status(200).json({
//       success: true,
//       message: "Product deleted successfully",
//     });
//   } catch (error) {
//     res.status(404).json({
//       success: false,
//       message: error.message,
//     });
//   }
// };







const productService = require("../services/product.service");

// ================= CREATE =================
exports.createProduct = async (req, res) => {
  try {
    const image = req.file && req.file.mimetype
      ? `data:${req.file.mimetype};base64,${req.file.buffer.toString("base64")}`
      : null;

    const product = await productService.createProduct(req.body, image);

    res.status(201).json({
      success: true,
      message: "Product created successfully",
      data: product,
    });
  } catch (error) {
    res.status(400).json({
      success: false,
      message: error.message,
    });
  }
};

// ================= GET ALL =================
exports.getProducts = async (req, res) => {
  try {
    const products = await productService.getProducts();

    res.status(200).json({
      success: true,
      data: products,
    });
  } catch (error) {
    res.status(400).json({
      success: false,
      message: error.message,
    });
  }
};

// ================= GET BY ID =================
exports.getProductById = async (req, res) => {
  try {
    const product = await productService.getProductById(req.params.id);

    res.status(200).json({
      success: true,
      data: product,
    });
  } catch (error) {
    res.status(404).json({
      success: false,
      message: error.message,
    });
  }
};

// ================= UPDATE PRODUCT =================
exports.updateProduct = async (req, res) => {
  try {
    const product = await productService.updateProduct(
      req.params.id,
      req.body
    );

    res.status(200).json({
      success: true,
      message: "Product updated successfully",
      data: product,
    });
  } catch (error) {
    res.status(404).json({
      success: false,
      message: error.message,
    });
  }
};

// ================= UPDATE STATUS (ADMIN) =================
exports.updateProductStatus = async (req, res) => {
  try {
    const { status } = req.body;

    // Optional validation
    const allowedStatus = ["PENDING", "VERIFIED", "REJECTED"];
    if (!allowedStatus.includes(status)) {
      return res.status(400).json({
        success: false,
        message: "Invalid status value",
      });
    }

    const product = await productService.updateProductStatus(
      req.params.id,
      status
    );

    res.status(200).json({
      success: true,
      message: "Product status updated successfully",
      data: product,
    });

  } catch (error) {
    res.status(400).json({
      success: false,
      message: error.message,
    });
  }
};

// ================= DELETE =================
exports.deleteProduct = async (req, res) => {
  try {
    await productService.deleteProduct(req.params.id);

    res.status(200).json({
      success: true,
      message: "Product deleted successfully",
    });
  } catch (error) {
    res.status(404).json({
      success: false,
      message: error.message,
    });
  }
};