import { useEffect, useState } from "react";
import { apiClient } from "../services/AgroPredictClient";

export default function DatasetPage({ metrics }) {
  const [page, setPage] = useState(1);
  const [limit, setLimit] = useState(10);
  const [cropFilter, setCropFilter] = useState("");
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    setLoading(true);
    setError("");
    apiClient
      .fetchDataset({ page, limit, crop: cropFilter })
      .then((res) => setData(res))
      .catch((err) => setError(err.message))
      .finally(() => setLoading(false));
  }, [page, limit, cropFilter]);

  const rows = data?.rows ?? [];
  const totalPages = data?.total_pages ?? 1;
  const total = data?.total ?? metrics?.n_samples ?? 0;
  const crops = data?.crops ?? [];

  return (
    <div className="card">
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", flexWrap: "wrap", gap: 12, marginBottom: 12 }}>
        <div>
          <h3 style={{ fontSize: 18 }}>Katalog Dataset &amp; Mini Exploratory Data Analysis (EDA)</h3>
          <p style={{ fontSize: 12, color: "#475569" }}>
            Pratinjau observasi empiris dari {total.toLocaleString("id-ID")} data sampel rekomendasi komoditas agrikultur.
          </p>
        </div>
        <select
          value={cropFilter}
          onChange={(e) => {
            setCropFilter(e.target.value);
            setPage(1);
          }}
          style={{ padding: "6px 10px", borderRadius: 8, border: "1px solid #becabc", fontSize: 12 }}
        >
          <option value="">Semua Komoditas ({crops.length || 22} Kelas)</option>
          {crops.map((c) => (
            <option key={c} value={c}>{c}</option>
          ))}
        </select>
      </div>

      {error && (
        <div className="banner banner-error" style={{ marginBottom: 12 }}>
          <span>{error}</span>
        </div>
      )}

      <div style={{ overflowX: "auto" }}>
        <table style={{ width: "100%", borderCollapse: "collapse", fontSize: 13 }}>
          <thead>
            <tr style={{ borderBottom: "1px solid #becabc", textAlign: "left", color: "#475569" }}>
              <th style={{ padding: 8 }}>ID</th>
              <th style={{ padding: 8 }}>N</th>
              <th style={{ padding: 8 }}>P</th>
              <th style={{ padding: 8 }}>K</th>
              <th style={{ padding: 8 }}>TEMP (°C)</th>
              <th style={{ padding: 8 }}>HUMIDITY (%)</th>
              <th style={{ padding: 8 }}>PH</th>
              <th style={{ padding: 8 }}>RAINFALL</th>
              <th style={{ padding: 8 }}>LABEL TARGET</th>
            </tr>
          </thead>
          <tbody>
            {loading ? (
              <tr>
                <td colSpan={9} style={{ padding: 16, textAlign: "center", color: "#64748b" }}>
                  Memuat data dari backend...
                </td>
              </tr>
            ) : rows.length === 0 ? (
              <tr>
                <td colSpan={9} style={{ padding: 16, textAlign: "center", color: "#64748b" }}>
                  Tidak ada data untuk ditampilkan.
                </td>
              </tr>
            ) : (
              rows.map((row) => (
                <tr key={row.id} style={{ borderBottom: "1px solid #e2e8f0" }}>
                  <td style={{ padding: 8, color: "#64748b" }}>{row.id}</td>
                  <td style={{ padding: 8 }}>{row.N}</td>
                  <td style={{ padding: 8 }}>{row.P}</td>
                  <td style={{ padding: 8 }}>{row.K}</td>
                  <td style={{ padding: 8 }}>{row.temperature}</td>
                  <td style={{ padding: 8 }}>{row.humidity}</td>
                  <td style={{ padding: 8 }}>{row.ph}</td>
                  <td style={{ padding: 8 }}>{row.rainfall}</td>
                  <td style={{ padding: 8, fontWeight: 600, color: "#00652c" }}>{row.label}</td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>

      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", flexWrap: "wrap", gap: 10, marginTop: 12, fontSize: 12, color: "#475569" }}>
        <span>Menampilkan {rows.length} dari {total.toLocaleString("id-ID")} data rekaman</span>
        <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
          <span>Tampilkan</span>
          <select
            value={limit}
            onChange={(e) => {
              setLimit(Number(e.target.value));
              setPage(1);
            }}
            style={{ padding: "6px 10px", borderRadius: 8, border: "1px solid #becabc", fontSize: 12 }}
          >
            <option value={10}>10</option>
            <option value={20}>20</option>
            <option value={50}>50</option>
            <option value={100}>100</option>
            <option value={0}>Semua</option>
          </select>
          <button
            className="btn btn-outline"
            disabled={page <= 1 || loading}
            onClick={() => setPage((p) => Math.max(1, p - 1))}
          >
            Sebelumnya
          </button>
          <strong>Hal {page} / {totalPages}</strong>
          <button
            className="btn btn-outline"
            disabled={page >= totalPages || loading}
            onClick={() => setPage((p) => Math.min(totalPages, p + 1))}
          >
            Selanjutnya
          </button>
        </div>
      </div>
    </div>
  );
}
