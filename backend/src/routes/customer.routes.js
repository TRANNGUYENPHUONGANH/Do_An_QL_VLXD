const express = require("express");
const router = express.Router();

const {
  getAllCustomers,
  getCustomerById,
  createCustomer,
  updateCustomer,
  deleteCustomer,
} = require("../controllers/customer.controller");

// GET ALL
router.get("/", getAllCustomers);

// GET BY ID
router.get("/:id", getCustomerById);

// CREATE
router.post("/", createCustomer);

// UPDATE
router.put("/:id", updateCustomer);

// DELETE
router.delete("/:id", deleteCustomer);

module.exports = router;
