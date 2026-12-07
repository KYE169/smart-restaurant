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

function save(key, value) {
  localStorage.setItem(key, JSON.stringify(value));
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

export async function createMenuItem(item) {
  await delay();
  const menu = load(KEYS.menu, seedMenu);
  const nextID = Math.max(0, ...menu.map((m) => m.id)) + 1;
  const newItem = {...item, id: nextID, price: Number(item.price)};
  save(KEYS.menu,[...menu, newItem]);
  return newItem;
}


export async function updateMenuItem(id, changes) {
  await delay();
  const menu = load(KEYS.menu, seedMenu);
  const existing = menu.find((m) => m.id === Number(id));
  if (! existing) throw new Error("menu item not found!!!");


  const updated = {... existing, ... changes, id: existing.id};
  updated.price = Number(updated.price);

  save(KEYS.menu, menu.map((m) => (m.id === existing.id ? updated : m)));
  return updated;
}

export async function toggleAvailability(id) {
  const item = await getMenuItem(id);
  return updateMenuItem(id, { available: !item.available });
}

export async function deleteMenuItem(id) {
  await delay();
  const menu = load(KEYS.menu, seedMenu);
  const remaining = menu.filter((m) => m.id !== Number(id));
  if (remaining.length === menu.length) throw new Error("Menu item not found");
  save(KEYS.menu, remaining);
}