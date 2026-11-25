import express from "express";
const router = express.Router();

import { getProducts, getProductsById, createProduct, deleteProduct, updateProduct } from "../controllers/products.controller.js";

router.get('/', getProducts);
router.get('/:id', getProductsById);
router.post('/', createProduct);
router.delete('/:id', deleteProduct);
router.put('/:id', updateProduct);

export default router;