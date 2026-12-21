import {Router} from 'express'
import {listProducts,getProduct,createProduct,updateProduct,deleteProduct} from '../controllers/productController.js'
import {protect,adminOnly} from '../middleware/authMiddleware.js'
import asyncHandler from '../utils/asyncHandler.js'
const router=Router()
router.get('/',asyncHandler(listProducts))
router.get('/:id',asyncHandler(getProduct))
router.post('/',protect,adminOnly,asyncHandler(createProduct))
router.put('/:id',protect,adminOnly,asyncHandler(updateProduct))
router.delete('/:id',protect,adminOnly,asyncHandler(deleteProduct))
export default router
