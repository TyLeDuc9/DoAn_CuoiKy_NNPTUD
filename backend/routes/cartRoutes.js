const express = require('express');
const router = express.Router();
const { checkLogin, checkRole } = require('../middlewares/authMiddleware');
const cartController = require('../controllers/cartController');

router.get('/', checkLogin, cartController.getCart);
router.get("/all", cartController.getAllCarts);
router.delete('/remove', checkLogin, cartController.removeItem);
router.delete('/:id',checkLogin,checkRole(['admin']), cartController.deleteCartById);
router.post('/add', checkLogin, cartController.addToCart);
router.put('/update', checkLogin, cartController.updateItem);
router.delete('/clear', checkLogin, cartController.clearCart);

module.exports = router;
