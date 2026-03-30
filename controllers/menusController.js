const mongoose = require("mongoose");

const Menu = require("../models/Menu");

function validateString(value) {
  return typeof value === "string" && value.trim().length > 0;
}

async function createMenu(req, res, next) {
  try {
    const { name, description } = req.body || {};

    if (!validateString(name) || !validateString(description)) {
      return res.status(400).json({
        error: "`name` and `description` are required and must be non-empty strings.",
      });
    }

    const menu = await Menu.create({ name: name.trim(), description: description.trim() });
    return res.status(201).json(menu);
  } catch (err) {
    next(err);
  }
}

async function listMenus(req, res, next) {
  try {
    const menus = await Menu.find().sort({ createdAt: -1 });
    return res.json(menus);
  } catch (err) {
    next(err);
  }
}

async function listMenusByType(req, res, next) {
  try {
    const { type } = req.params || {};
    const allowed = ["food", "drinks", "brunch"];
    if (!allowed.includes(type)) {
      return res.status(400).json({ error: `Invalid menu type. Allowed: ${allowed.join(", ")}` });
    }

    const menus = await Menu.find({ type }).sort({ createdAt: -1 });
    return res.json(menus);
  } catch (err) {
    next(err);
  }
}

async function getMenu(req, res, next) {
  try {
    const { id } = req.params;
    if (!mongoose.isValidObjectId(id)) {
      return res.status(400).json({ error: "Invalid menu id." });
    }

    const menu = await Menu.findById(id);
    if (!menu) return res.status(404).json({ error: "Menu not found." });
    return res.json(menu);
  } catch (err) {
    next(err);
  }
}

module.exports = { createMenu, listMenus, getMenu };

