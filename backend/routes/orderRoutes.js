const express = require("express");
const router = express.Router();
const orderController = require("../controllers/orderController");
const { checkLogin, checkRole } = require("../middlewares/authMiddleware");

router.get("/revenue", checkLogin, checkRole(["admin"]), orderController.revenue);
router.get("/", checkLogin, checkRole(["admin", "user", "employee"]), orderController.getOrdersByStatus);

router.put(
  "/status/:orderId",
  checkLogin, checkRole(["admin", "user", "employee"]),
  orderController.updateOrderStatus
);


router.get("/all", checkLogin, checkRole(["admin", "user"]), orderController.getAllOrders);

router.post("/", orderController.createOrderFromCart);
router.post("/buy-now", orderController.createOrderBuyNow);
router.get("/orders/:orderId", checkLogin, checkRole(["admin", "user", "employee"]), orderController.getOrderById);


router.get("/:userId", orderController.getOrdersByUser);

module.exports = router;
