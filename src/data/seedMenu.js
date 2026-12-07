// Starting menu data. The fake API copies this into localStorage the first time the app runs.

const seedMenu = [
  // ---------- STARTERS ----------
  {
    id: 1, name: "Crispy Calamari", category: "starters", emoji: "🦑",
    description: "Lightly battered squid rings served with lemon aioli.",
    ingredients: ["squid", "flour", "lemon", "garlic aioli"],
    price: 13.5, dietary: ["dairy-free"], available: true, popular: true
  },

  {
    id: 2, name: "Roasted Tomato Bruschetta", category: "starters", emoji: "🍅",
    description: "Grilled sourdough topped with roasted tomatoes, basil and balsamic glaze.",
    ingredients: ["sourdough", "tomato", "basil", "olive oil", "balsamic"],
    price: 10, dietary: ["vegetarian", "vegan", "dairy-free"], available: true, popular: false
  },

  {
    id: 3, name: "Loaded Perogies", category: "starters", emoji: "🥟",
    description: "Pan-fried potato and cheddar perogies with sour cream, bacon and green onion.",
    ingredients: ["potato", "cheddar", "sour cream", "bacon", "green onion"],
    price: 12, dietary: [], available: true, popular: true
  },

  {
    id: 4, name: "Garden Salad", category: "starters", emoji: "🥗",
    description: "Mixed greens, cucumber, carrot and cherry tomato with maple vinaigrette.",
    ingredients: ["mixed greens", "cucumber", "carrot", "cherry tomato", "maple vinaigrette"],
    price: 9, dietary: ["vegetarian", "vegan", "gluten-free", "dairy-free"], available: true, popular: false
  },

  // ---------- MAINS ----------
  {
    id: 5, name: "Prairie Bison Burger", category: "mains", emoji: "🍔",
    description: "Grilled bison patty, aged cheddar, caramelized onion and house sauce on a brioche bun.",
    ingredients: ["bison", "cheddar", "onion", "brioche bun", "house sauce"],
    price: 21, dietary: [], available: true, popular: true
  },

  {
    id: 6, name: "Cedar-Plank Salmon", category: "mains", emoji: "🐟",
    description: "Maple-glazed salmon with wild rice and seasonal vegetables.",
    ingredients: ["salmon", "maple", "wild rice", "seasonal vegetables"],
    price: 27, dietary: ["gluten-free", "dairy-free"], available: true, popular: true
  },

  {
    id: 7, name: "Mushroom Risotto", category: "mains", emoji: "🍄",
    description: "Creamy arborio rice with wild mushrooms, parmesan and truffle oil.",
    ingredients: ["arborio rice", "wild mushrooms", "parmesan", "butter", "truffle oil"],
    price: 19, dietary: ["vegetarian", "gluten-free"], available: true, popular: false
  },

  {
    id: 8, name: "Chickpea Curry Bowl", category: "mains", emoji: "🍛",
    description: "Coconut chickpea curry with basmati rice and naan.",
    ingredients: ["chickpeas", "coconut milk", "curry spices", "basmati rice", "naan"],
    price: 17, dietary: ["vegetarian", "vegan", "dairy-free"], available: true, popular: false
  },

  {
    id: 9, name: "Steak Frites", category: "mains", emoji: "🥩",
    description: "8 oz striploin with herb butter and hand-cut fries.",
    ingredients: ["striploin", "herb butter", "potatoes"],
    price: 32, dietary: ["gluten-free"], available: true, popular: false
  },

  // ---------- DESSERTS ----------
  {
    id: 10, name: "Saskatoon Berry Pie", category: "desserts", emoji: "🥧",
    description: "Classic prairie pie with a flaky crust, served warm with vanilla ice cream.",
    ingredients: ["saskatoon berries", "pastry", "sugar", "vanilla ice cream"],
    price: 9, dietary: ["vegetarian"], available: true, popular: true
  },

  {
    id: 11, name: "Chocolate Lava Cake", category: "desserts", emoji: "🍫",
    description: "Warm chocolate cake with a molten centre and raspberry coulis.",
    ingredients: ["dark chocolate", "butter", "eggs", "flour", "raspberries"],
    price: 10, dietary: ["vegetarian"], available: true, popular: false
  },

  {
    id: 12, name: "Coconut Mango Sorbet", category: "desserts", emoji: "🥭",
    description: "Dairy-free sorbet made with ripe mango and coconut.",
    ingredients: ["mango", "coconut milk", "lime", "sugar"],
    price: 7, dietary: ["vegetarian", "vegan", "gluten-free", "dairy-free"], available: true, popular: false
  },

  // ---------- BEVERAGES ----------
  {
    id: 13, name: "Fresh Lemonade", category: "beverages", emoji: "🍋",
    description: "House-squeezed lemonade, lightly sweetened.",
    ingredients: ["lemon", "sugar", "water"],
    price: 4.5, dietary: ["vegetarian", "vegan", "gluten-free", "dairy-free"], available: true, popular: false
  },

  {
    id: 14, name: "Iced Chai Latte", category: "beverages", emoji: "🧋",
    description: "Spiced chai with milk over ice.",
    ingredients: ["black tea", "chai spices", "milk"],
    price: 5.5, dietary: ["vegetarian", "gluten-free"], available: true, popular: true
  },

  {
    id: 15, name: "Sparkling Water", category: "beverages", emoji: "💧",
    description: "Chilled sparkling mineral water.",
    ingredients: ["sparkling water"],
    price: 3, dietary: ["vegetarian", "vegan", "gluten-free", "dairy-free"], available: true, popular: false
  },
];

export default seedMenu;