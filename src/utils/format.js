export const money = (amount) => `$${Number(amount).toFixed(2)}`;

export const capitalize = (text) => text.charAt(0).toUpperCase() + text.slice(1);

export const formatDateTime = (iso) => new Date(iso).toLocaleString([], { dateStyle: "medium", timeStyle: "short" });

export const formatDate = (yyyyMmDd) =>new Date(`${yyyyMmDd}T12:00:00`).toLocaleDateString([], {
    weekday: "short", month: "short", day: "numeric", year: "numeric",
  });

export function todayISO() {
  const d = new Date();
  const month = String(d.getMonth() + 1).padStart(2, "0"); // months start at 0!
  const day = String(d.getDate()).padStart(2, "0");
  return `${d.getFullYear()}-${month}-${day}`;
}



