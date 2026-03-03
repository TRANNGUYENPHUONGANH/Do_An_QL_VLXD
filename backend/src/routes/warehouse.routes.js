const express = require("express");
const router = express.Router();

const { getAllProducts } = require("../controllers/product.controller");
const { protect, authorizeRoles } = require("../middlewares/auth.middleware");

router.get("/products", protect, authorizeRoles("warehouse"), getAllProducts);

module.exports = router;
