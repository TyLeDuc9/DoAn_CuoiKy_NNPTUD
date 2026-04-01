const express = require('express');
const router = express.Router();
const { checkLogin, checkRole } = require('../middlewares/authMiddleware');
const favoriteController = require('../controllers/favoriteController');

router.get("/all", checkLogin, checkRole(['admin','employee']), favoriteController.getAllFavorites);
router.get('/check', favoriteController.isFavorite);

router.get('/:userId', favoriteController.getFavoritesByUser);
router.post('/', favoriteController.addFavorite);
router.delete('/:bookDetailId', favoriteController.deleteAllFavoritesByBookDetail);
router.delete('/', favoriteController.removeFavorite);

module.exports = router;
