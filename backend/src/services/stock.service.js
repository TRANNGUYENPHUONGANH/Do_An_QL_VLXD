const Material = require("../models/Material.model");
const Stock = require("../models/Stock.model");

exports.updateStock = async (materialId, quantity, type) => {
  const material = await Material.findById(materialId);
  material.quantity += type === "IN" ? quantity : -quantity;
  await material.save();

  await Stock.create({ material: materialId, quantity, type });
};
