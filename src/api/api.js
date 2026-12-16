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

// login
export const getMe = () => request("/auth/me");
export const login = (form) => request("/auth/login", "POST", form);
export const register = (form) => request("/auth/register", "POST", form);
export const logout = () => request("/auth/logout", "POST");

// menu
export async function getMenu() {
  const menu = await request("/menu");
  return menu.map((m) => ({
    ...m,
    price: Number(m.price),
    ingredients: toList(m.ingredients),
    dietary: toList(m.dietary),
  }));
}
export const createMenuItem = (item) => request("/menu", "POST", item);
export const updateMenuItem = (item) => request(`/menu/${item.id}`, "PUT", item);
export const toggleAvailability = (id) => request(`/menu/${id}/availability`, "PATCH");
export const deleteMenuItem = (id) => request(`/menu/${id}`, "DELETE");

// orders
export const createOrder = (order) => request("/orders", "POST", order);
export const getOrders = () => request("/orders");
export const getOrder = (id) => request(`/orders/${id}`);
export const updateOrderStatus = (id, status) => request(`/orders/${id}/status`, "PATCH", { status });

// reservations
export const createReservation = (booking) => request("/reservations", "POST", booking);
export const getReservations = () => request("/reservations");
export const cancelReservation = (id) => request(`/reservations/${id}`, "DELETE");
export const updateReservationStatus = (id, status) => request(`/reservations/${id}/status`, "PATCH", { status });

// admin
export const getDashboard = () => request("/admin/dashboard");
export const askAI = (message) => request("/ai/chat", "POST", { message });