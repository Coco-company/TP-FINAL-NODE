import express from "express";
const router = express.Router();
// import { Router } from "express"; // Expresado de otra forma

import { getProducts, getProductsById, createProduct, deleteProduct, updateProduct } from "../controllers/products.controller.js";
import { autenticate } from "../middlewares/auth.middleware.js";

router.get('/', getProducts);
router.get('/:id', getProductsById);
router.post('/', autenticate, createProduct);
router.delete('/:id', autenticate, deleteProduct);
router.put('/:id', autenticate, updateProduct);

export default router;

