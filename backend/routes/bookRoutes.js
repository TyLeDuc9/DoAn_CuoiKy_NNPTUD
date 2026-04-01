const express = require('express')
const router = express.Router()
const uploadBookImage = require('../middlewares/uploadBook');
const {checkLogin, checkRole } = require('../middlewares/authMiddleware');
const bookController = require('../controllers/bookController');
router.get("/", bookController.getBooks);
router.get("/all", bookController.getAllBooks);
router.post('/',checkLogin, checkRole(['admin', 'employee']), bookController.createBook)
router.get('/latest', bookController.getLatestBooks);
router.get('/:id/:slug', bookController.getBookByIdAndSlug)
router.get('/:id', bookController.getBookById)
router.put('/:id',checkLogin, checkRole(['admin', 'employee']), bookController.updateBook)
router.delete('/:id',checkLogin, checkRole(['admin']), bookController.deleteBook);
module.exports = router;