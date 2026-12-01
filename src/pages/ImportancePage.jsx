export default function ImportancePage({ estimatedFeatures }) {
  const rankings = [
    { name: "Rainfall (Curah Hujan)", pct: 26 },
    { name: "Humidity (Kelembapan Udara)", pct: 22 },
    { name: "Potassium K (Kalium)", pct: 18 },
    { name: "Phosphorus P (Fosfor)", pct: 14 },
    { name: "Nitrogen N", pct: 11 },
    { name: "Soil pH (Derajat Keasaman)", pct: 5 },
    { name: "Temperature (Suhu Lingkungan)", pct: 4 },
  ];

  return (
    <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
        <div>
          <h2 style={{ fontSize: 19, fontWeight: 600 }}>Visualisasi & Analisis Fitur (Machine Learning Insights)</h2>
          <p style={{ fontSize: 12, color: "#475569" }}>
            Interpretasi model melalui Feature Importance dan profiling biokimia tanah.
          </p>
        </div>
        <span style={{ fontSize: 12, color: "#64748b" }}>Gini Impurity Metric</span>
      </div>
      <div className="results-grid">
        <div className="card">
          <h4 style={{ marginBottom: 12 }}>Feature Importance Ranking</h4>
          {rankings.map((item) => (
            <div key={item.name} style={{ marginBottom: 10 }}>
              <div style={{ display: "flex", justifyContent: "space-between", fontSize: 12, marginBottom: 4 }}>
                <span>{item.name}</span>
                <strong>{item.pct}.0%</strong>
              </div>
              <div style={{ height: 8, background: "#e2e8f0", borderRadius: 999, overflow: "hidden" }}>
                <div style={{ width: `${item.pct * 3}%`, maxWidth: "100%", height: "100%", background: item.pct >= 10 ? "#15803d" : "#f59e0b" }} />
              </div>
            </div>
          ))}
        </div>
        <div className="card">
          <h4 style={{ marginBottom: 8 }}>Profil Nutrisi Komparatif</h4>
          <p style={{ fontSize: 12, color: "#475569", marginBottom: 12 }}>
            Perbandingan sebaran nutrisi tanah sampel aktual terhadap baseline rata-rata komoditas target.
          </p>
          <div className="candidate-row"><span>Nitrogen (N)</span><strong>{estimatedFeatures.N} vs 50.6 mg/kg</strong></div>
          <div className="candidate-row"><span>Fosfor (P)</span><strong>{estimatedFeatures.P} vs 53.4 mg/kg</strong></div>
          <div className="candidate-row"><span>Kalium (K)</span><strong>{estimatedFeatures.K} vs 48.2 mg/kg</strong></div>
          <div className="candidate-row"><span>pH Tanah</span><strong>{estimatedFeatures.ph} vs 6.47</strong></div>
          <div className="candidate-row"><span>Curah Hujan</span><strong>{estimatedFeatures.rainfall} vs 103.4 mm</strong></div>
        </div>
      </div>
    </div>
  );
}
