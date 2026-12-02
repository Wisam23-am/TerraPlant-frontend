import { CheckCircle2, List, Radio, SlidersHorizontal, TrendingUp } from "lucide-react";

export default function DashboardPage({ metrics, backendOnline }) {
  const ds = metrics?.dataset_summary;

  const kpis = [
    {
      title: "Nitrogen (N)",
      val: ds?.N ? `${ds.N.mean} mg/kg` : "50.55 mg/kg",
      sub: "Distribusi Normal",
      pct: 55,
      color: "#15803d",
    },
    {
      title: "Fosfor (P)",
      val: ds?.P ? `${ds.P.mean} mg/kg` : "53.36 mg/kg",
      sub: ds?.P ? `Skala: ${ds.P.min}-${ds.P.max}mg/kg` : "Skala: 5-145mg/kg",
      pct: 48,
      color: "#15803d",
    },
    {
      title: "Kalium (K)",
      val: ds?.K ? `${ds.K.mean} mg/kg` : "48.15 mg/kg",
      sub: ds?.K ? `Skala: ${ds.K.min}-${ds.K.max}mg/kg` : "Skala: 5-205mg/kg",
      pct: 42,
      color: "#15803d",
    },
    {
      title: "Suhu/RH",
      val:
        ds?.temperature && ds?.humidity
          ? `${ds.temperature.mean}°C / ${ds.humidity.mean}%`
          : "25.6°C / 71.4%",
      sub: "Tropis Basah",
      pct: 72,
      color: "#c2410c",
    },
    {
      title: "pH Tanah",
      val: ds?.ph ? `${ds.ph.mean} pH` : "6.47 pH",
      sub: "Agak Asam - Netral",
      pct: 64,
      color: "#15803d",
    },
    {
      title: "Curah Hujan",
      val: ds?.rainfall ? `${ds.rainfall.mean} mm/bln` : "103.4 mm/bln",
      sub: "Presipitasi Moderat",
      pct: 52,
      color: "#0f766e",
    },
  ];

  return (
    <div style={{ display: "flex", flexDirection: "column", gap: 18, fontFamily: "'Poppins', 'Inter', sans-serif" }}>
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", flexWrap: "wrap", gap: 12 }}>
        <div style={{ maxWidth: 720 }}>
          <span
            className="badge"
            style={{ marginBottom: 10, padding: "4px 12px", fontSize: 12, fontFamily: "'Inter', sans-serif" }}
          >
            ● Proyek Mata Kuliah: Penerapan Machine Learning Pertanian Presisi
          </span>
          <h1 style={{ fontSize: 28, fontWeight: 700, lineHeight: 1.2, fontFamily: "'Plus Jakarta Sans', 'Poppins', sans-serif" }}>
            TerraPlant: Sistem Rekomendasi Tanaman Presisi
          </h1>
          <p style={{ fontSize: 13, color: "#475569", marginTop: 8 }}>
            Sistem Informasi &amp; Keputusan Pertanian Berbasis Supervised Machine Learning (K-NN, CART &amp; K-Means - 22 Kelas Tanaman)
          </p>
        </div>
        <div
          className="card"
          style={{
            padding: "8px 14px",
            display: "inline-flex",
            alignItems: "center",
            gap: 8,
            fontSize: 12,
            fontFamily: "'Inter', sans-serif",
          }}
        >
          <Radio size={14} color={backendOnline ? "#15803d" : "#64748b"} />
          <span>Telemetri Sensor:</span>
          <strong style={{ color: backendOnline ? "#15803d" : "#64748b" }}>
            {backendOnline ? "Aktif (Live)" : "Offline"}
          </strong>
        </div>
      </div>

      <div
        className="card"
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit, minmax(220px, 1fr))",
          gap: 16,
          alignItems: "center",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
          <div style={{ width: 40, height: 40, borderRadius: 10, background: "#f0fdf4", display: "flex", alignItems: "center", justifyContent: "center" }}>
            <List size={18} color="#15803d" />
          </div>
          <div>
            <div style={{ fontSize: 11, color: "#64748b" }}>Dataset Benchmark</div>
            <div style={{ fontSize: 15, fontWeight: 700 }}>{metrics?.n_samples ?? "2,200"} Rekaman Data</div>
            <div style={{ fontSize: 11, color: "#64748b" }}>Indian Agriculture Crop Dataset</div>
          </div>
        </div>

        <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
          <div style={{ width: 40, height: 40, borderRadius: 10, background: "#fff7ed", display: "flex", alignItems: "center", justifyContent: "center" }}>
            <SlidersHorizontal size={18} color="#c2410c" />
          </div>
          <div>
            <div style={{ fontSize: 11, color: "#64748b" }}>Dimensi Fitur</div>
            <div style={{ fontSize: 15, fontWeight: 700 }}>7 Fitur Input Parameter</div>
            <div style={{ fontSize: 11, color: "#64748b" }}>N, P, K, Temp, Humidity, pH, Rainfall</div>
          </div>
        </div>

        <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
          <div style={{ width: 40, height: 40, borderRadius: 10, background: "#f0fdf4", display: "flex", alignItems: "center", justifyContent: "center" }}>
            <CheckCircle2 size={18} color="#15803d" />
          </div>
          <div>
            <div style={{ fontSize: 11, color: "#64748b" }}>Model Akurasi Validasi</div>
            <div style={{ fontSize: 15, fontWeight: 700, color: "#00652c" }}>
              Model Akurasi: {metrics?.knn?.accuracy ? `${(metrics.knn.accuracy * 100).toFixed(1)}%` : "98.0%"}
            </div>
            <div style={{ fontSize: 11, color: "#64748b" }}>K-NN &amp; CART (Split 80:20)</div>
          </div>
        </div>
      </div>

      <div>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 12 }}>
          <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
            <TrendingUp size={18} color="#15803d" />
            <h3 style={{ fontSize: 15, fontWeight: 700 }}>Ringkasan Parameter Metrik Lingkungan (Dataset Average)</h3>
          </div>
          <span style={{ fontSize: 12, color: "#64748b" }}>Batas Toleransi Optimum Agronomi</span>
        </div>

        <div className="kpi-grid">
          {kpis.map((k) => (
            <div key={k.title} className="card kpi-card" style={{ justifyContent: "space-between" }}>
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                <span className="kpi-title">{k.title}</span>
                <span style={{ width: 8, height: 8, borderRadius: "50%", background: k.color }} />
              </div>
              <span className="kpi-value" style={{ fontFamily: "'Plus Jakarta Sans', sans-serif", color: "#0f172a" }}>
                {k.val}
              </span>
              <span className="kpi-sub" style={{ color: k.color, fontWeight: 500 }}>{k.sub}</span>
              <div style={{ height: 5, background: "#e2e8f0", borderRadius: 999, overflow: "hidden", marginTop: 6 }}>
                <div style={{ width: `${k.pct}%`, height: "100%", background: k.color, borderRadius: 999 }} />
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
