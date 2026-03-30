const express = require("express");

const {
  createItem,
  listItemsByMenuId,
  deleteItem,
} = require("../controllers/itemsController");

const itemsRouter = express.Router();

itemsRouter.post("/", createItem);
itemsRouter.get("/", listItemsByMenuId);
itemsRouter.delete("/:id", deleteItem);

module.exports = { itemsRouter };

