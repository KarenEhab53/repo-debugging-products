const express = require("express");
const router = express.Router();
//call controlloer in curly bracets
const { getAllProducts , createProduct } = require("../controllers/productController");
// wrong http request
router.post("/products", createProduct);
router.get("/products/all", getAllProducts);

module.exports = router;
