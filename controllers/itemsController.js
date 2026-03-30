const mongoose = require("mongoose");

const Menu = require("../models/Menu");
const MenuItem = require("../models/MenuItem");

function validateString(value) {
  return typeof value === "string" && value.trim().length > 0;
}

async function createItem(req, res, next) {
  try {
    const { name, description, price, image, menuId } = req.body || {};

    if (!validateString(name) || !validateString(description) || menuId == null) {
      return res.status(400).json({
        error: "`name`, `description`, and `menuId` are required.",
      });
    }

    if (!mongoose.isValidObjectId(menuId)) {
      return res.status(400).json({ error: "Invalid `menuId`." });
    }

    const parsedPrice = typeof price === "number" ? price : Number(price);
    if (!Number.isFinite(parsedPrice) || parsedPrice < 0) {
      return res.status(400).json({ error: "`price` must be a non-negative number." });
    }

    const menu = await Menu.findById(menuId);
    if (!menu) return res.status(404).json({ error: "Menu not found for `menuId`." });

    const item = await MenuItem.create({
      name: name.trim(),
      description: description.trim(),
      price: parsedPrice,
      image: typeof image === "string" ? image : "",
      menuId,
    });

    return res.status(201).json(item);
  } catch (err) {
    next(err);
  }
}

async function listItemsByMenuId(req, res, next) {
  try {
    const { menuId } = req.query || {};
    if (!menuId) return res.status(400).json({ error: "`menuId` query param is required." });
    if (!mongoose.isValidObjectId(menuId)) return res.status(400).json({ error: "Invalid `menuId`." });

    const items = await MenuItem.find({ menuId }).sort({ createdAt: -1 });
    return res.json(items);
  } catch (err) {
    next(err);
  }
}

async function deleteItem(req, res, next) {
  try {
    const { id } = req.params;
    if (!mongoose.isValidObjectId(id)) return res.status(400).json({ error: "Invalid item id." });

    const deleted = await MenuItem.findByIdAndDelete(id);
    if (!deleted) return res.status(404).json({ error: "Item not found." });
    return res.json({ ok: true, deletedId: deleted._id });
  } catch (err) {
    next(err);
  }
}

module.exports = { createItem, listItemsByMenuId, deleteItem };

