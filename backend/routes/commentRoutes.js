const express = require("express");
const router = express.Router();
const commentController = require("../controllers/commentController");
const { checkLogin, checkRole } = require('../middlewares/authMiddleware')
router.get("/",  checkLogin, checkRole(['admin', 'employee']), commentController.getAllComments);
router.post("/", checkLogin, commentController.createComment);

router.get("/book/:bookId", commentController.getCommentsByBook);

router.get("/user/:userId", commentController.getCommentsByUser);

router.delete("/:bookId",  checkLogin, checkRole(['admin']), commentController.deleteAllCommentsByBook);
router.put("/:commentId", checkLogin, commentController.updateComment);


router.delete("/:commentId", checkLogin, commentController.deleteComment);

module.exports = router;
