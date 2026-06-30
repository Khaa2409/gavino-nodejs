const express = require("express");

const router = express.Router();

// Import Controller
const adminController = require("../controllers/adminController");

// Import Multer
const upload = require("../middlewares/upload");

// Import Middleware Auth
const auth = require("../middlewares/auth");

// ===============================
// Login
// ===============================

// Halaman Login
router.get(
    "/login",
    adminController.loginPage
);

// Proses Login
router.post(
    "/login",
    adminController.login
);

// ===============================
// Dashboard
// ===============================

router.get(
    "/dashboard",
    auth,
    adminController.dashboard
);

// ===============================
// Add Product
// ===============================

router.get(
    "/add-product",
    auth,
    adminController.addProductPage
);

router.post(
    "/add-product",
    auth,
    upload.single("gambar"),
    adminController.storeProduct
);

// ===============================
// Edit Product
// ===============================

router.get(
    "/edit-product/:id",
    auth,
    adminController.editProductPage
);

router.post(
    "/edit-product/:id",
    auth,
    upload.single("gambar"),
    adminController.updateProduct
);

// ===============================
// Delete Product
// ===============================

router.get(
    "/delete-product/:id",
    auth,
    adminController.deleteProduct
);

// ===============================
// Logout
// ===============================

router.get(
    "/logout",
    auth,
    adminController.logout
);

module.exports = router;