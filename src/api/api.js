//fake API
//stored in localstorage, means it will stay if refreshed

import seedMenu from "../data/seedMenu";
import { TAX_RATE, DELIVERY_FEE, ORDER_STATUSES } from "../config";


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

const nextId = (list, start = 0) => Math.max(start, ...list.map((x) => x.id)) + 1;
const round = (n) => Math.round(n * 100) / 100;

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


export async function createOrder(orderData) {
  await delay();

  if (orderData.items.length === 0) throw new Error("Cart cannot be empty");

  const menu = load(KEYS.menu, seedMenu);
  const orders = load(KEYS.orders, []);

  const items = orderData.items.map((cartItem) => {
    const menuItem = menu.find((m) => m.id === cartItem.id);
    if (!menuItem || !menuItem.available) {
      throw new Error("one or more of the item you selected is no longer availble");
    }

    return {
      id: menuItem.id,
      name: menuItem.name,
      price: menuItem.price,
      quantity: Number(cartItem.quantity),
    }
  });

  const subtotal = round(items.reduce((sum, i) => sum + i.price * i.quantity, 0));
  const tax = round(subtotal * TAX_RATE);
  const deliveryFee = orderData.type === "delivery" ? DELIVERY_FEE : 0;

  const order = {
    id: nextId(orders, 1000),
    type: orderData.type,             // "delivery" or "pickup"
    customer: orderData.customer,     // { name, phone, address }
    items,
    subtotal,
    tax,
    deliveryFee,
    total: round(subtotal + tax + deliveryFee),
    status: ORDER_STATUSES[0],        // "received"
    createdAt: new Date().toISOString(),
  };

  save(KEYS.orders, [...orders, order]);
  return order;
}

export async function getOrders() {
  await delay();
  return load(KEYS.orders, []);
}


export async function getOrder(id) {
  await delay();
  const order = load(KEYS.orders, []).find((o) => o.id === Number(id));
  if (!order) throw new Error("Order not found");
  return order;
}

export async function updateOrderStatus(id, status) {
  await delay();
  if (!ORDER_STATUSES.includes(status)) throw new Error(`Invalid status: ${status}`);

  const orders = load(KEYS.orders, []);
  const existing = orders.find((o) => o.id === Number(id));
  if (!existing) throw new Error("Order not found");

  const updated = { ...existing, status };
  save(KEYS.orders, orders.map((o) => (o.id === existing.id ? updated : o)));
  return updated;
}


export async function createReservation(data) {
  await delay();

  const reservations = load(KEYS.reservations, []);
  const reservation = {
    ...data,
    id: nextId(reservations),
    status: data.eventType === "none" ? "confirmed" : "pending",
    createdAt: new Date().toISOString(),
  };

  save(KEYS.reservations, [...reservations, reservation]);
  return reservation;
}

export async function getReservations() {
  await delay();
  return load(KEYS.reservations, [])
}


export async function updateReservationStatus(id, status) {
  await delay();
  const reservations = load(KEYS.reservations, []);
  const updated = reservations.map((r) => (r.id == Number(id) ? { ...r, status } : r));
  save(KEYS.reservations, updated);
}

//reset key

export async function resetDemoData() {
  await delay();
  localStorage.removeItem(KEYS.menu);
  localStorage.removeItem(KEYS.orders);
  localStorage.removeItem(KEYS.reservations);
}