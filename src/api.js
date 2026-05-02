const BASE = "http://localhost:5000/api";

const handle = async (res) => {
  const json = await res.json();
  if (!res.ok) throw new Error(json.error || "Request failed");
  return json;
};

export const teacherApi = {
  getAll: () => fetch(`${BASE}/teachers`).then(handle),
  add: (data) => fetch(`${BASE}/teachers`, { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(data) }).then(handle),
  update: (id, data) => fetch(`${BASE}/teachers/${id}`, { method: "PUT", headers: { "Content-Type": "application/json" }, body: JSON.stringify(data) }).then(handle),
  toggleStatus: (id) => fetch(`${BASE}/teachers/${id}/status`, { method: "PATCH" }).then(handle),
  delete: (id) => fetch(`${BASE}/teachers/${id}`, { method: "DELETE" }).then(handle),
};

export const studentApi = {
  getAll: () => fetch(`${BASE}/students`).then(handle),
  add: (data) => fetch(`${BASE}/students`, { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(data) }).then(handle),
  update: (id, data) => fetch(`${BASE}/students/${id}`, { method: "PUT", headers: { "Content-Type": "application/json" }, body: JSON.stringify(data) }).then(handle),
  toggleStatus: (id) => fetch(`${BASE}/students/${id}/status`, { method: "PATCH" }).then(handle),
  delete: (id) => fetch(`${BASE}/students/${id}`, { method: "DELETE" }).then(handle),
};
