//fake API
//stored in localstorage, means it will stay if refreshed

import seedMenu from "../data/seedMenu";

const KEYS = {
    menu: "pt_menu",
    orders: "pt_orders",
    reservations: "pt_reservations",
};

// pretending like it takes time
const delay = (ms = 300) => new Promise((resolve) => setTimeout (resolve, ms));

// reads list from localstorage, if nothings there it will read the fallback
function load(key, fallback) {
  const saved = localStorage.getItem(key);
  return saved ? JSON.parse(saved) : fallback;
}

// wait a bit then loads menu
export async function getMenu() {
  await delay();
  return load(KEYS.menu, seedMenu);
}



export async function getMenuItem(id) {
  await delay();
  const menu = load(KEYS.menu, seedMenu);
  const item = menu.find((m) => m.id === Number(id));
  if (!item) throw new Error("Menu item not found");
  return item;
}

function save(key, value) {
  localStorage.setItem(key, JSON.stringify(value));
}