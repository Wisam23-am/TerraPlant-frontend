const API_BASE = import.meta.env.VITE_API_URL || "http://127.0.0.1:8000/api/v1";

export async function fetchHealth() {
  const res = await fetch(`${API_BASE}/health`);
  if (!res.ok) throw new Error("Backend tidak merespons");
  return res.json();
}

export async function fetchSamples() {
  const res = await fetch(`${API_BASE}/predict/samples`);
  if (!res.ok) throw new Error("Gagal memuat data contoh");
  return res.json();
}

export async function predictCrop(features) {
  const res = await fetch(`${API_BASE}/predict`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(features),
  });
  if (!res.ok) {
    const err = await res.json().catch(() => ({}));
    throw new Error(err.detail || "Gagal menjalankan prediksi");
  }
  return res.json();
}

export async function fetchModelMetrics() {
  const res = await fetch(`${API_BASE}/models/metrics`);
  if (!res.ok) throw new Error("Gagal memuat metrik model");
  return res.json();
}
