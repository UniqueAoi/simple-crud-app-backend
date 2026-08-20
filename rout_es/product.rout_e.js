const express  = require('express');
const Product = require('../models/product.model.js');
const router = express.Router();
const {getProducts,getProduct,createProduct,updateProduct,deleteProduct}= require('../controller_s/product.controlle_r.js')

//all get product
router.get('/',getProducts);
//single get product
router.get('/:id',getProduct);

//create a product
router.post('/',createProduct);


//update a product
router.put('/:id',updateProduct)

//delete a product 
router.delete('/:id',deleteProduct)

module.exports = router;