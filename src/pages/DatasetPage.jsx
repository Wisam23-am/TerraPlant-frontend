const SAMPLE_ROWS = [
  { id: "#AGR-001", n: 90, p: 42, k: 43, t: 20.87, h: 82.0, ph: 6.5, r: 202.93, crop: "Rice (Padi)" },
  { id: "#AGR-002", n: 71, p: 54, k: 16, t: 22.61, h: 63.69, ph: 5.74, r: 87.75, crop: "Maize (Jagung)" },
  { id: "#AGR-003", n: 40, p: 72, k: 77, t: 17.02, h: 16.98, ph: 7.48, r: 88.55, crop: "Chickpea" },
  { id: "#AGR-004", n: 22, p: 67, k: 19, t: 24.28, h: 21.9, ph: 5.82, r: 142.11, crop: "Kidneybeans" },
  { id: "#AGR-005", n: 20, p: 60, k: 20, t: 27.74, h: 48.49, ph: 5.73, r: 149.17, crop: "Pigeonpeas" },
  { id: "#AGR-006", n: 100, p: 30, k: 30, t: 26.54, h: 58.07, ph: 6.78, r: 158.44, crop: "Coffee (Kopi)" },
];

export default function DatasetPage({ metrics }) {
  return (
    <div className="card">
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 12 }}>
        <div>
          <h3 style={{ fontSize: 18 }}>Katalog Dataset & Mini Exploratory Data Analysis (EDA)</h3>
          <p style={{ fontSize: 12, color: "#475569" }}>
            Pratinjau observasi empiris dari {metrics?.n_samples ?? "2,200"} data sampel rekomendasi komoditas agrikultur.
          </p>
        </div>
        <span className="badge">Semua Komoditas (22 Kelas)</span>
      </div>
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
            {SAMPLE_ROWS.map((row) => (
              <tr key={row.id} style={{ borderBottom: "1px solid #e2e8f0" }}>
                <td style={{ padding: 8, color: "#64748b" }}>{row.id}</td>
                <td style={{ padding: 8 }}>{row.n}</td>
                <td style={{ padding: 8 }}>{row.p}</td>
                <td style={{ padding: 8 }}>{row.k}</td>
                <td style={{ padding: 8 }}>{row.t}</td>
                <td style={{ padding: 8 }}>{row.h}</td>
                <td style={{ padding: 8 }}>{row.ph}</td>
                <td style={{ padding: 8 }}>{row.r}</td>
                <td style={{ padding: 8, fontWeight: 600, color: "#00652c" }}>{row.crop}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
