const express = require("express");
const router = express.Router();
const shippingAddressController = require("../controllers/shippingAddressController");
const { checkLogin, checkRole } = require('../middlewares/authMiddleware');

router.get("/grouped", checkLogin, checkRole(['admin', 'employee']), shippingAddressController.getAddressesGroupedByUser);

router.get("/:userId", shippingAddressController.getAllAddresses);
router.get("/by/:id", shippingAddressController.getAddressById);

router.post("/", shippingAddressController.createAddress);
router.put("/:id", shippingAddressController.updateAddress);
router.put("/:id", shippingAddressController.adminUpdateAddress);
router.delete("/:id", shippingAddressController.deleteAddress);

router.patch("/set-default", shippingAddressController.setDefaultAddress);

module.exports = router;
