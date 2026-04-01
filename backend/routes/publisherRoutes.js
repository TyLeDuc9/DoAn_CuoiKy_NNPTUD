const express = require('express');
const router = express.Router();
const { checkLogin, checkRole } = require('../middlewares/authMiddleware');
const publisherController = require('../controllers/publisherController');
const parser = require('../middlewares/uploadPublisher'); 

router.get('/all', publisherController.getAllPublisher);
router.get('/:id', publisherController.getPublisherById);

router.post(
  '/',
 checkLogin, checkRole,
  parser.single('image'), 
  publisherController.createPublisher
);

router.put(
  '/:id',
 checkLogin, checkRole(['admin', 'employee']),
  parser.single('image'),
  publisherController.updatePublisher
);

router.delete(
  '/:id',
 checkLogin, checkRole(['admin']),
  publisherController.deletePublisher
);

module.exports = router;
