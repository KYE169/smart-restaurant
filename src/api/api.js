//fake API
//stored in localstorage, means it will stay if refreshed

import seedMenu from "../data/seedMenu";


const KEYS = {
  menu: "pt_menu",
  orders: "pt_orders",
  reservations: "pt_reservations",
};

// pretending like it takes time
const delay = (ms = 300) => new Promise((resolve) => setTimeout(resolve, ms));

// reads list from localstorage, if nothings there it will read the fallback
function load(key, fallback) {
  const saved = localStorage.getItem(key);
  return saved ? JSON.parse(saved) : fallback;
}

function save(key, value) {
  localStorage.setItem(key, JSON.stringify(value));
}
// sends a request to the backend
async function request(path, method = "GET", body) {
  const res = await fetch(`/api${path}`, {
    method,
    headers: { "Content-Type": "application/json" },
    body: body && JSON.stringify(body),
  });
  const data = await res.json().catch(() => ({ error: "Cannot reach the server" }));
  if (!res.ok) throw new Error(data.error);
  return data;
}

// "vegan,dairy-free" -> ["vegan", "dairy-free"]
const toList = (text) => (text ? text.split(",").map((t) => t.trim()) : []);

export const getMe = () => request("/auth/me");
export const login = (form) => request("/auth/login", "POST", form);
export const register = (form) => request("/auth/register", "POST", form);
export const logout = () => request("/auth/logout", "POST");

export async function getMenu() {
  const menu = await request("/menu");
  return menu.map((m) => ({
    ...m,
    price: Number(m.price),
    ingredients: toList(m.ingredients),
    dietary: toList(m.dietary),
  }));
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
  const newItem = { ...item, id: nextID, price: Number(item.price) };
  save(KEYS.menu, [...menu, newItem]);
  return newItem;
}


export async function updateMenuItem(id, changes) {
  await delay();
  const menu = load(KEYS.menu, seedMenu);
  const existing = menu.find((m) => m.id === Number(id));
  if (!existing) throw new Error("menu item not found!!!");


  const updated = { ...existing, ...changes, id: existing.id };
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


// ordering stuff sjhndiahfaspofpoasnf
export const createOrder = (order) => request("/orders", "POST", order);
export const getOrders = () => request("/orders");
export const getOrder = (id) => request(`/orders/${id}`);
export const updateOrderStatus = (id, status) => request(`/orders/${id}/status`, "PATCH", { status });

// Reservation stuff
export const createReservation = (booking) => request("/reservations", "POST", booking);
export const getReservations = () => request("/reservations");
export const cancelReservation = (id) => request(`/reservations/${id}`, "DELETE");
export const updateReservationStatus = (id, status) => request(`/reservations/${id}/status`, "PATCH", { status });

//reset key

export async function resetDemoData() {
  await delay();
  localStorage.removeItem(KEYS.menu);
  localStorage.removeItem(KEYS.orders);
  localStorage.removeItem(KEYS.reservations);
}