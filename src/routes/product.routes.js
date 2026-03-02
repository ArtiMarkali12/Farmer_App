const express = require("express");
const multer = require("multer");
const router = express.Router();
const upload = require("../middleware/fileUpload.middleware");
const productController = require("../controllers/product.controller");

// Error handler for optional file upload
const uploadSingleOptional = (fieldName) => (req, res, next) => {
  upload.single(fieldName)(req, res, (err) => {
    if (err instanceof multer.MulterError) {
      // For "Unexpected field" error, just skip the file
      return next();
    } else if (err) {
      return next(err);
    }
    next();
  });
};

router.post("/", uploadSingleOptional("img"), productController.createProduct);
router.get("/", productController.getProducts);
router.get("/:id", productController.getProductById);
router.put("/:id", productController.updateProduct);
router.delete("/:id", productController.deleteProduct);
router.put("/:id/status", productController.updateProductStatus);

module.exports = router;