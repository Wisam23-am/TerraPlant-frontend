const AXES = [
  { key: "N", label: "Nitrogen", max: 140, fallbackMean: 50.55 },
  { key: "P", label: "Fosfor", max: 145, fallbackMean: 53.36 },
  { key: "K", label: "Kalium", max: 205, fallbackMean: 48.15 },
  { key: "rainfall", label: "Rainfall", max: 300, fallbackMean: 103.46 },
  { key: "ph", label: "pH", max: 14, fallbackMean: 6.47 },
  { key: "humidity", label: "Humidity", max: 100, fallbackMean: 71.48 },
];

function getPolygonPoints(values, cx, cy, radius) {
  return values
    .map((ratio, idx) => {
      const angle = (Math.PI * 2 * idx) / AXES.length - Math.PI / 2;
      const r = Math.min(1, Math.max(0.05, ratio)) * radius;
      const x = cx + r * Math.cos(angle);
      const y = cy + r * Math.sin(angle);
      return `${x.toFixed(1)},${y.toFixed(1)}`;
    })
    .join(" ");
}

export default function ImportancePage({ estimatedFeatures, metrics, prediction }) {
  const ds = metrics?.dataset_summary;
  const backendImportances = metrics?.feature_importances;
  const topCrop = prediction?.knn?.top_crop;
  const isConnected = Boolean(metrics && backendImportances);

  const baseImportances = isConnected
    ? backendImportances
    : AXES.map((a) => ({ feature: a.key, importance: 0 })).concat({ feature: "temperature", importance: 0 });

  // Hitung kontribusi dinamis berdasarkan input Simulator saat ini
  const weighted = baseImportances.map((item) => {
    if (!isConnected) return { name: item.feature, raw: 0 };
    const val = estimatedFeatures?.[item.feature];
    const stats = ds?.[item.feature];
    let factor = 1;
    if (val !== undefined && stats && stats.max > stats.min) {
      factor = 1 + Math.abs(val - stats.mean) / (stats.max - stats.min);
    }
    return { name: item.feature, raw: item.importance * factor };
  });

  const totalRaw = weighted.reduce((acc, w) => acc + w.raw, 0) || 1;
  const rankings = weighted
    .map((w) => ({
      name: w.name,
      pct: isConnected ? Math.round((w.raw / totalRaw) * 1000) / 10 : 0,
    }))
    .sort((a, b) => b.pct - a.pct);

  const cx = 140;
  const cy = 130;
  const radius = 92;

  const inputRatios = isConnected
    ? AXES.map((a) => (estimatedFeatures?.[a.key] ?? a.fallbackMean) / a.max)
    : AXES.map(() => 0);
  const standardRatios = isConnected
    ? AXES.map((a) => (ds?.[a.key]?.mean ?? a.fallbackMean) / a.max)
    : AXES.map(() => 0);

  return (
    <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
        <div>
          <h2 style={{ fontSize: 19, fontWeight: 600 }}>Visualisasi &amp; Analisis Fitur (Machine Learning Insights)</h2>
          <p style={{ fontSize: 12, color: "#475569" }}>
            Interpretasi model melalui Feature Importance dan profiling biokimia tanah.
          </p>
        </div>
        <span className="badge">
          {topCrop ? `Hasil Simulator: ${topCrop}` : "Gini Impurity Metric"}
        </span>
      </div>
      <div className="results-grid">
        <div className="card">
          <h4 style={{ marginBottom: 12 }}>Feature Importance Ranking (CART)</h4>
          {rankings.map((item) => (
            <div key={item.name} style={{ marginBottom: 10 }}>
              <div style={{ display: "flex", justifyContent: "space-between", fontSize: 12, marginBottom: 4 }}>
                <span>{item.name}</span>
                <strong>{item.pct}%</strong>
              </div>
              <div style={{ height: 8, background: "#e2e8f0", borderRadius: 999, overflow: "hidden" }}>
                <div style={{ width: `${Math.min(100, item.pct)}%`, height: "100%", background: item.pct >= 10 ? "#15803d" : "#f59e0b" }} />
              </div>
            </div>
          ))}
        </div>

        <div className="card" style={{ display: "flex", flexDirection: "column", justifyContent: "space-between" }}>
          <div>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 4 }}>
              <h4>Profil Nutrisi Komparatif</h4>
              <span style={{ fontSize: 11, color: "#64748b" }}>Polygon Radar EDA</span>
            </div>
            <p style={{ fontSize: 12, color: "#475569", marginBottom: 8 }}>
              {topCrop
                ? `Perbandingan input Simulator (rekomendasi: ${topCrop}) terhadap rata-rata dataset.`
                : "Perbandingan polygon sebaran nutrisi tanah sampel aktual terhadap baseline rata-rata komoditas target."}
            </p>
          </div>

          <div style={{ display: "flex", justifyContent: "center" }}>
            <svg width="280" height="260" viewBox="0 0 280 260">
              {[0.25, 0.5, 0.75, 1].map((scale) => (
                <polygon
                  key={scale}
                  points={getPolygonPoints(AXES.map(() => scale), cx, cy, radius)}
                  fill="none"
                  stroke="#e2e8f0"
                  strokeWidth="1"
                />
              ))}
              {AXES.map((axis, idx) => {
                const angle = (Math.PI * 2 * idx) / AXES.length - Math.PI / 2;
                const x2 = cx + radius * Math.cos(angle);
                const y2 = cy + radius * Math.sin(angle);
                const lx = cx + (radius + 18) * Math.cos(angle);
                const ly = cy + (radius + 18) * Math.sin(angle);
                return (
                  <g key={axis.key}>
                    <line x1={cx} y1={cy} x2={x2} y2={y2} stroke="#e2e8f0" strokeDasharray="3 3" />
                    <text
                      x={lx}
                      y={ly}
                      textAnchor="middle"
                      dominantBaseline="middle"
                      fontSize="11"
                      fontWeight="600"
                      fill="#334155"
                    >
                      {axis.label}
                    </text>
                  </g>
                );
              })}
              <polygon
                points={getPolygonPoints(standardRatios, cx, cy, radius)}
                fill="rgba(217, 119, 6, 0.18)"
                stroke="#d97706"
                strokeWidth="2"
              />
              <polygon
                points={getPolygonPoints(inputRatios, cx, cy, radius)}
                fill="rgba(21, 128, 61, 0.22)"
                stroke="#15803d"
                strokeWidth="2"
              />
            </svg>
          </div>

          <div style={{ display: "flex", justifyContent: "center", gap: 20, fontSize: 12, paddingTop: 8, borderTop: "1px solid #e2e8f0" }}>
            <span style={{ display: "inline-flex", alignItems: "center", gap: 6 }}>
              <span style={{ width: 10, height: 10, borderRadius: "50%", background: "#15803d" }} />
              Tanah Aktual (Input)
            </span>
            <span style={{ display: "inline-flex", alignItems: "center", gap: 6 }}>
              <span style={{ width: 10, height: 10, borderRadius: "50%", background: "#d97706" }} />
              Standar Kebutuhan Komoditas
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}
