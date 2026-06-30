const express = require("express");

const router = express.Router();

const visitorController = require("../controllers/visitorController");

// Home
router.get("/", visitorController.home);

// Catalog
router.get("/catalog", visitorController.catalog);

// Detail
router.get("/detail/:id", visitorController.detail);

module.exports = router;