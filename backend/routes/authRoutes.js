const express = require('express');
const router = express.Router();
const authController = require('../controllers/authController');
const {checkLogin, checkRole } = require('../middlewares/authMiddleware');
// EMAIL/PASSWORD
router.post('/register-email', authController.registerByEmail);
router.post('/login-email', authController.loginByEmail);
router.post('/register-employee',checkLogin, checkRole(['admin']), authController.registerEmployeeEmail);


router.post("/login-google", authController.loginWithGoogle);

module.exports = router;
