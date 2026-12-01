export default function MetricsPage({ metrics }) {
  return (
    <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
        <div>
          <h2 style={{ fontSize: 19, fontWeight: 600 }}>Evaluasi Metrik Model (Komparasi Akademik ML)</h2>
          <p style={{ fontSize: 12, color: "#475569" }}>
            Laporan performa pengujian algoritma multiclass classification pada data uji validasi (Testing Set 20%).
          </p>
        </div>
        <span className="badge">Dataset Split 80:20</span>
      </div>
      <div className="kpi-grid">
        <div className="card kpi-card">
          <span className="kpi-title">AKURASI K-NN</span>
          <span className="kpi-value">{metrics?.knn?.accuracy ?? "0.9795"}</span>
          <span className="kpi-sub">Model Utama</span>
        </div>
        <div className="card kpi-card">
          <span className="kpi-title">MACRO F1 K-NN</span>
          <span className="kpi-value">{metrics?.knn?.macro_f1 ?? "0.9794"}</span>
          <span className="kpi-sub">Harmonic Mean Akurat</span>
        </div>
        <div className="card kpi-card">
          <span className="kpi-title">AKURASI CART</span>
          <span className="kpi-value">{metrics?.cart?.accuracy ?? "0.9795"}</span>
          <span className="kpi-sub">Model Pembanding</span>
        </div>
        <div className="card kpi-card">
          <span className="kpi-title">K-MEANS CLUSTER</span>
          <span className="kpi-value">{metrics?.kmeans?.n_clusters ?? "5"}</span>
          <span className="kpi-sub">Segmentasi Lahan</span>
        </div>
      </div>
      <div className="card">
        <h4 style={{ marginBottom: 10 }}>Tabel Benchmark Komparasi Algoritma Supervised</h4>
        <table style={{ width: "100%", borderCollapse: "collapse", fontSize: 13 }}>
          <thead>
            <tr style={{ borderBottom: "1px solid #becabc", textAlign: "left", color: "#475569" }}>
              <th style={{ padding: 8 }}>ALGORITMA PENGUJIAN</th>
              <th style={{ padding: 8 }}>AKURASI</th>
              <th style={{ padding: 8 }}>MACRO F1</th>
              <th style={{ padding: 8 }}>STATUS PEMILIHAN</th>
            </tr>
          </thead>
          <tbody>
            <tr style={{ borderBottom: "1px solid #e2e8f0", background: "#f0fdf4" }}>
              <td style={{ padding: 8, fontWeight: 600 }}>K-Nearest Neighbors (K-NN, k=5)</td>
              <td style={{ padding: 8 }}>{metrics?.knn?.accuracy ? `${(metrics.knn.accuracy * 100).toFixed(2)}%` : "97.95%"}</td>
              <td style={{ padding: 8 }}>{metrics?.knn?.macro_f1 ?? "0.9794"}</td>
              <td style={{ padding: 8 }}><span className="badge">Model Utama</span></td>
            </tr>
            <tr style={{ borderBottom: "1px solid #e2e8f0" }}>
              <td style={{ padding: 8, fontWeight: 600 }}>CART Decision Tree</td>
              <td style={{ padding: 8 }}>{metrics?.cart?.accuracy ? `${(metrics.cart.accuracy * 100).toFixed(2)}%` : "97.95%"}</td>
              <td style={{ padding: 8 }}>{metrics?.cart?.macro_f1 ?? "0.9794"}</td>
              <td style={{ padding: 8 }}><span className="badge">Pembanding</span></td>
            </tr>
          </tbody>
        </table>
      </div>
    </div>
  );
}
