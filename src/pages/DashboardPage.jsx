export default function DashboardPage({ metrics, backendOnline }) {
  return (
    <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", flexWrap: "wrap", gap: 12 }}>
        <div>
          <span className="badge" style={{ marginBottom: 8 }}>
            ● Proyek Mata Kuliah: Penerapan Machine Learning Pertanian Presisi
          </span>
          <h2 style={{ fontSize: 22, fontWeight: 700 }}>
            TerraPlan: Sistem Rekomendasi Tanaman Presisi
          </h2>
          <p style={{ fontSize: 13, color: "#475569" }}>
            Sistem Informasi & Keputusan Pertanian Berbasis Supervised Machine Learning (K-NN, CART & K-Means - 22 Kelas Tanaman)
          </p>
        </div>
        <span className="badge">Telemetri Sensor: {backendOnline ? "Aktif (Live)" : "Offline"}</span>
      </div>

      <div className="card meta-strip">
        <div className="meta-item">
          <span className="meta-label">Dataset Benchmark</span>
          <span className="meta-value">{metrics?.n_samples ?? "2,200"} Rekaman Data</span>
        </div>
        <div className="meta-item">
          <span className="meta-label">Dimensi Fitur</span>
          <span className="meta-value">7 Fitur Input Parameter</span>
        </div>
        <div className="meta-item">
          <span className="meta-label">Model Akurasi Validasi</span>
          <span className="meta-value" style={{ color: "#00652c" }}>
            Model Akurasi: {metrics?.knn?.accuracy ? `${(metrics.knn.accuracy * 100).toFixed(1)}%` : "98.0%"}
          </span>
        </div>
      </div>

      <div>
        <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 10 }}>
          <h3 style={{ fontSize: 15 }}>Ringkasan Parameter Metrik Lingkungan (Dataset Average)</h3>
          <span style={{ fontSize: 12, color: "#64748b" }}>Batas Toleransi Optimum Agronomi</span>
        </div>
        <div className="kpi-grid">
          {[
            { title: "Nitrogen (N)", val: "50.55 mg/kg", sub: "Distribusi Normal" },
            { title: "Fosfor (P)", val: "53.36 mg/kg", sub: "Skala: 5-145 mg/kg" },
            { title: "Kalium (K)", val: "48.15 mg/kg", sub: "Skala: 5-205 mg/kg" },
            { title: "Suhu / RH", val: "25.6°C / 71.4%", sub: "Tropis Basah" },
            { title: "pH Tanah", val: "6.47 pH", sub: "Agak Asam - Netral" },
            { title: "Curah Hujan", val: "103.4 mm/bln", sub: "Presipitasi Moderat" },
          ].map((k) => (
            <div key={k.title} className="card kpi-card">
              <span className="kpi-title">{k.title}</span>
              <span className="kpi-value">{k.val}</span>
              <span className="kpi-sub">{k.sub}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
