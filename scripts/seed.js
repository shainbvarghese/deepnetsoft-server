const Menu = require("../models/Menu");
const MenuItem = require("../models/MenuItem");

async function seedIfEmpty() {
  const existingMenus = await Menu.find().limit(1);
  if (existingMenus.length > 0) return;

  const menus = await Menu.insertMany([
    { name: "Drinks", description: "Refreshing drinks & cocktails" },
    { name: "Food", description: "Signature bites & chef specials" },
    { name: "Brunch", description: "Weekend favorites and brunch classics" },
  ]);

  const byName = Object.fromEntries(menus.map((m) => [m.name, m._id]));

  const foodAppetizers = [
    {
      name: "Jerk Shrimp Skewer",
      description: "APPETIZERS • Spiced shrimp with citrus glaze.",
      price: 16,
    },
    {
      name: "Lamb Chops",
      description: "APPETIZERS • Chargrilled lamb chops, house sauce.",
      price: 28,
    },
    {
      name: "Fried Shrimp Bites",
      description: "APPETIZERS • Crispy bites with garlic aioli.",
      price: 13,
    },
  ];

  const foodSalads = [
    {
      name: "Greek Garden Salad",
      description: "SALADS • Fresh greens, feta, olives, vinaigrette.",
      price: 19,
    },
    {
      name: "Chicken Caesar Salad",
      description: "SALADS • Romaine, parmesan, grilled chicken.",
      price: 21,
    },
  ];

  const items = [
    ...foodAppetizers.map((i) => ({
      ...i,
      menuId: byName["Food"],
      image: "",
    })),
    ...foodSalads.map((i) => ({
      ...i,
      menuId: byName["Food"],
      image: "",
    })),
    {
      name: "Grapefruit Sparkler",
      description: "Drinks • Fresh grapefruit, sparkling finish.",
      price: 10,
      menuId: byName["Drinks"],
      image: "",
    },
    {
      name: "Coconut Mojito",
      description: "Drinks • Minty coconut twist.",
      price: 12,
      menuId: byName["Drinks"],
      image: "",
    },
    {
      name: "Weekend Brunch Plate",
      description: "Brunch • Chef selection with sides.",
      price: 24,
      menuId: byName["Brunch"],
      image: "",
    },
    {
      name: "Avocado Toast Stack",
      description: "Brunch • Avocado, herbs, house dressing.",
      price: 16,
      menuId: byName["Brunch"],
      image: "",
    },
  ];

  await MenuItem.insertMany(items);
}

module.exports = { seedIfEmpty };

