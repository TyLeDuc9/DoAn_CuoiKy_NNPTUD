const express = require('express');
const router = express.Router();
const userController = require('../controllers/userController');
const { checkLogin, checkRole } = require('../middlewares/authMiddleware');
router.post('/forgot-password', userController.forgotPassword);
router.post('/reset-password/:token', userController.resetPassword);

router.put('/change-password', checkLogin, userController.changePassword);

router.get('/all', checkLogin, checkRole(['admin', 'employee']), userController.getAllUsers);
router.get('/:id', checkLogin, checkRole(['admin', 'employee']), userController.getUserById);
router.put('/:id', checkLogin, userController.updateUser);
router.delete('/:id', checkLogin, checkRole(['admin']), userController.deleteUser);

module.exports = router;
