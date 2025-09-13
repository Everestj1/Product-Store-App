import express from 'express'
import { createProduct, deleteProduct, getAllProducts, updateProduct } from '../controllers/controller.js';


const router = express.Router();


router.post("/create-product", createProduct);

router.delete("/delete-product/:id", deleteProduct);

router.get("/get-products", getAllProducts)

router.put("/update-product/:id", updateProduct);


export default router;