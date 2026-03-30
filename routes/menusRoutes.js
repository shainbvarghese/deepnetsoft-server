const express = require("express");

const { createMenu, listMenus, getMenu } = require("../controllers/menusController");

const menusRouter = express.Router();

menusRouter.post("/", createMenu);
menusRouter.get("/", listMenus);
menusRouter.get("/:id", getMenu);

module.exports = { menusRouter };

