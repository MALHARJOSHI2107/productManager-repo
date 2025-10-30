import express from 'express';
import {
  addProduct,
  getProducts,
  updateProduct,
  deleteProduct
} from '../controllers/productController.js';

const router = express.Router();

router.route('/')
  .post(addProduct)
  .get(getProducts);

router.route('/:id')
  .put(updateProduct)
  .delete(deleteProduct);

export default router;
