const express = require("express");
const router = express.Router();
const discountController = require("../controllers/bookDiscountController")
const {checkLogin, checkRole } = require('../middlewares/authMiddleware');
// CRUD routes
router.get("/", discountController.getAllDiscounts);
router.post("/",checkLogin, checkRole(['admin']), discountController.createDiscount);
router.get("/:id", discountController.getDiscountById);
router.get("/active", discountController.getActiveDiscount); 
router.put("/:id",checkLogin, checkRole(['admin']), discountController.updateDiscount);
router.delete("/:id",checkLogin, checkRole(['admin']), discountController.deleteDiscount);

module.exports = router;
