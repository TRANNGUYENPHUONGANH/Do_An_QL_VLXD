const Customer = require("../models/customer.model");
const createLog = require("../middlewares/logger");

// GET ALL
const getAllCustomers = async (req, res) => {
  try {
    const customers = await Customer.find().sort({ createdAt: -1 });
    res.json(customers);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// GET BY ID
const getCustomerById = async (req, res) => {
  try {
    const customer = await Customer.findById(req.params.id);

    if (!customer) {
      return res.status(404).json({ message: "Không tìm thấy khách hàng" });
    }

    res.json(customer);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// CREATE
const createCustomer = async (req, res) => {
  try {
    const { name, phone, address } = req.body;

    const customer = new Customer({
      name,
      phone,
      address,
    });

    await customer.save();
    // GHI LOG
    await createLog(
      "admin", // nếu có auth thì dùng req.user.username
      "CREATE",
      "Customer",
      `Thêm khách hàng: ${name}`,
    );
    res.status(201).json(customer);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
};

// UPDATE
const updateCustomer = async (req, res) => {
  try {
    const { name, phone, address } = req.body;

    const updatedCustomer = await Customer.findByIdAndUpdate(
      req.params.id,
      { name, phone, address },
      { new: true },
    );

    if (!updatedCustomer) {
      return res.status(404).json({ message: "Không tìm thấy khách hàng" });
    }
    // ✅ GHI LOG
    await createLog(
      "admin",
      "UPDATE",
      "Customer",
      `Cập nhật khách hàng ID: ${req.params.id}`,
    );
    res.json(updatedCustomer);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
};

// DELETE
const deleteCustomer = async (req, res) => {
  try {
    const deletedCustomer = await Customer.findByIdAndDelete(req.params.id);

    if (!deletedCustomer) {
      return res.status(404).json({ message: "Không tìm thấy khách hàng" });
    }
    await createLog(
      "admin",
      "DELETE",
      "Customer",
      `Xóa khách hàng: ${deletedCustomer.name}`,
    );
    res.json({ message: "Đã xóa khách hàng" });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

module.exports = {
  getAllCustomers,
  getCustomerById,
  createCustomer,
  updateCustomer,
  deleteCustomer,
};
