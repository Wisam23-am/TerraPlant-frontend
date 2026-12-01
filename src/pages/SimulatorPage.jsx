import {
  ArrowLeft,
  ArrowRight,
  CheckCircle2,
  Printer,
  RotateCcw,
  Sparkles,
} from "lucide-react";
import {
  CLIMATE_QUESTIONS,
  NPK_QUESTIONS,
  PH_QUESTIONS,
} from "../data/questionnaireConfig";

export default function SimulatorPage({
  simStep,
  setSimStep,
  answers,
  setAnswers,
  estimatedFeatures,
  prediction,
  loading,
  onRunPrediction,
  onReset,
}) {
  return (
    <>
      <div className="sim-header">
        <div>
          <h2 style={{ fontSize: 19, fontWeight: 600 }}>
            Simulator Prediksi Rekomendasi Tanaman Real-Time
          </h2>
          <p style={{ fontSize: 12, color: "#475569" }}>
            Ubah nilai 7 parameter agroklimat di bawah untuk menjalankan inferensi model klasifikasi.
          </p>
        </div>
        <div style={{ display: "flex", gap: 8, alignItems: "center" }}>
          <button className="btn btn-outline" onClick={onReset}>
            <RotateCcw size={13} />
            Reset Default
          </button>
          <span className="badge">Live Engine v1.0</span>
        </div>
      </div>

      <div className="sim-stepper">
        {[
          { step: 1, label: "LANGKAH 1", title: "Kondisi Iklim" },
          { step: 2, label: "LANGKAH 2", title: "Keasaman Tanah (pH)" },
          { step: 3, label: "LANGKAH 3", title: "Kesuburan Tanah (N, P, K)" },
          { step: 4, label: "EVALUASI", title: "Hasil Analisis" },
        ].map((s) => (
          <button
            key={s.step}
            className={`sim-step ${simStep === s.step ? "active" : ""}`}
            onClick={() => setSimStep(s.step)}
          >
            <div className="sim-step-circle">
              {s.step === 4 ? <CheckCircle2 size={16} /> : s.step}
            </div>
            <div>
              <div className="sim-step-label">{s.label}</div>
              <div className="sim-step-title">{s.title}</div>
            </div>
          </button>
        ))}
      </div>

      {simStep === 1 && (
        <>
          <div className="sim-section-bar">
            <span>Bagian A: Identifikasi Mikroklimat dan Hidrologi Lahan</span>
            <span style={{ color: "#00652C", fontSize: 12 }}>Langkah 1 dari 3</span>
          </div>
          <div className="question-grid">
            {CLIMATE_QUESTIONS.map((q) => (
              <div key={q.id} className="question-card">
                <div className="question-title">
                  <span className="q-num">{q.num}</span>
                  <span>{q.question}</span>
                </div>
                <div className="options-row">
                  {q.options.map((opt) => {
                    const OptIcon = opt.icon;
                    return (
                      <button
                        key={opt.label}
                        type="button"
                        className={`option-tile ${answers[q.id] === opt.label ? "selected" : ""}`}
                        onClick={() => setAnswers((p) => ({ ...p, [q.id]: opt.label }))}
                      >
                        {OptIcon && <OptIcon size={16} />}
                        <span className="option-title">{opt.label}</span>
                        <span className="option-sub">{opt.sub}</span>
                      </button>
                    );
                  })}
                </div>
              </div>
            ))}
          </div>
          <div style={{ display: "flex", justifyContent: "flex-end" }}>
            <button className="btn btn-primary" onClick={() => setSimStep(2)}>
              Lanjut ke Bagian B: Keasaman Tanah
              <ArrowRight size={15} />
            </button>
          </div>
        </>
      )}

      {simStep === 2 && (
        <>
          <div className="sim-section-bar">
            <span>Bagian B: Evaluasi Keasaman Tanah (pH) dan Kapur Pertanian</span>
            <span style={{ color: "#00652C", fontSize: 12 }}>Langkah 2 dari 3</span>
          </div>
          <div className="question-card">
            <div className="question-title">
              <span className="q-num">5</span>
              <span>Lahanmu termasuk kategori jenis apa?</span>
            </div>
            <div className="options-row">
              {PH_QUESTIONS.soilType.map((opt) => (
                <button
                  key={opt.label}
                  type="button"
                  className={`option-tile ${answers.soilType === opt.label ? "selected" : ""}`}
                  onClick={() => setAnswers((p) => ({ ...p, soilType: opt.label }))}
                >
                  <span className="option-title">{opt.label}</span>
                  <span className="option-sub">{opt.sub}</span>
                </button>
              ))}
            </div>
          </div>
          <div className="question-grid">
            <div className="question-card">
              <div className="question-title">
                <span className="q-num">6</span>
                <span>Pernah memberi kapur pertanian dalam 2 tahun terakhir?</span>
              </div>
              <div className="options-row">
                {PH_QUESTIONS.lime.map((opt) => (
                  <button
                    key={opt.label}
                    type="button"
                    className={`option-tile ${answers.lime === opt.label ? "selected" : ""}`}
                    onClick={() => setAnswers((p) => ({ ...p, lime: opt.label }))}
                  >
                    <span className="option-title">{opt.label}</span>
                    <span className="option-sub">{opt.sub}</span>
                  </button>
                ))}
              </div>
            </div>
            <div className="question-card">
              <div className="question-title">
                <span className="q-num">7</span>
                <span>Gulma liar mana yang paling dominan tumbuh di sekitar petakan lahanmu?</span>
              </div>
              <div className="options-row">
                {PH_QUESTIONS.weed.map((opt) => (
                  <button
                    key={opt.label}
                    type="button"
                    className={`option-tile ${answers.weed === opt.label ? "selected" : ""}`}
                    onClick={() => setAnswers((p) => ({ ...p, weed: opt.label }))}
                  >
                    <span className="option-title">{opt.label}</span>
                    <span className="option-sub">{opt.sub}</span>
                  </button>
                ))}
              </div>
            </div>
          </div>
          <div style={{ display: "flex", justifyContent: "space-between" }}>
            <button className="btn btn-outline" onClick={() => setSimStep(1)}>
              <ArrowLeft size={15} />
              Kembali ke Bagian A: Kondisi Iklim
            </button>
            <button className="btn btn-primary" onClick={() => setSimStep(3)}>
              Lanjut ke Bagian C: Kesuburan Tanah
              <ArrowRight size={15} />
            </button>
          </div>
        </>
      )}

      {simStep === 3 && (
        <>
          <div className="sim-section-bar">
            <span>Bagian C: Pengukuran Status Kesuburan Makro (N, P, K)</span>
            <span style={{ color: "#00652C", fontSize: 12 }}>Langkah 3 dari 3</span>
          </div>
          <div className="question-card">
            <div className="question-title">
              <span className="q-num">8</span>
              <span>Pilih warna daun tanaman di lahanmu saat ini:</span>
            </div>
            <div className="options-row">
              {NPK_QUESTIONS.leafColor.map((opt) => (
                <button
                  key={opt.label}
                  type="button"
                  className={`option-tile ${answers.leafColor === opt.label ? "selected" : ""}`}
                  onClick={() => setAnswers((p) => ({ ...p, leafColor: opt.label }))}
                >
                  <span className="option-title">{opt.label}</span>
                  <span className="option-sub">{opt.sub}</span>
                </button>
              ))}
            </div>
          </div>
          <div className="question-grid">
            <div className="question-card">
              <div className="question-title">
                <span className="q-num">9</span>
                <span>Seberapa sering dan banyak kamu memberikan pupuk Urea/ZA?</span>
              </div>
              <div className="options-row">
                {NPK_QUESTIONS.freq5.map((opt) => (
                  <button
                    key={opt.label}
                    type="button"
                    className={`option-tile ${answers.urea === opt.label ? "selected" : ""}`}
                    onClick={() => setAnswers((p) => ({ ...p, urea: opt.label }))}
                  >
                    <span className="option-title">{opt.label}</span>
                  </button>
                ))}
              </div>
            </div>
            <div className="question-card">
              <div className="question-title">
                <span className="q-num">10</span>
                <span>Seberapa sering kamu memberikan pupuk Fosfor (SP-36/TSP/NPK)?</span>
              </div>
              <div className="options-row">
                {NPK_QUESTIONS.freq5.map((opt) => (
                  <button
                    key={opt.label}
                    type="button"
                    className={`option-tile ${answers.fosfor === opt.label ? "selected" : ""}`}
                    onClick={() => setAnswers((p) => ({ ...p, fosfor: opt.label }))}
                  >
                    <span className="option-title">{opt.label}</span>
                  </button>
                ))}
              </div>
            </div>
            <div className="question-card">
              <div className="question-title">
                <span className="q-num">11</span>
                <span>Pernah melihat tanaman tampak kerdil atau daun tua berwarna keunguan?</span>
              </div>
              <div className="options-row">
                {NPK_QUESTIONS.pSymptom.map((opt) => (
                  <button
                    key={opt.label}
                    type="button"
                    className={`option-tile ${answers.pSymptom === opt.label ? "selected" : ""}`}
                    onClick={() => setAnswers((p) => ({ ...p, pSymptom: opt.label }))}
                  >
                    <span className="option-title">{opt.label}</span>
                    <span className="option-sub">{opt.sub}</span>
                  </button>
                ))}
              </div>
            </div>
            <div className="question-card">
              <div className="question-title">
                <span className="q-num">12</span>
                <span>Seberapa sering kamu memberikan pupuk Kalium (KCl/ZK/NPK)?</span>
              </div>
              <div className="options-row">
                {NPK_QUESTIONS.freq5.map((opt) => (
                  <button
                    key={opt.label}
                    type="button"
                    className={`option-tile ${answers.kalium === opt.label ? "selected" : ""}`}
                    onClick={() => setAnswers((p) => ({ ...p, kalium: opt.label }))}
                  >
                    <span className="option-title">{opt.label}</span>
                  </button>
                ))}
              </div>
            </div>
            <div className="question-card">
              <div className="question-title">
                <span className="q-num">13</span>
                <span>Pernah melihat tepi daun tua mengering atau batang mudah rebah?</span>
              </div>
              <div className="options-row">
                {NPK_QUESTIONS.kSymptom.map((opt) => (
                  <button
                    key={opt.label}
                    type="button"
                    className={`option-tile ${answers.kSymptom === opt.label ? "selected" : ""}`}
                    onClick={() => setAnswers((p) => ({ ...p, kSymptom: opt.label }))}
                  >
                    <span className="option-title">{opt.label}</span>
                    <span className="option-sub">{opt.sub}</span>
                  </button>
                ))}
              </div>
            </div>
            <div className="question-card">
              <div className="question-title">
                <span className="q-num">14</span>
                <span>Apakah kamu menambahkan kompos atau mengembalikan jerami ke tanah?</span>
              </div>
              <div className="options-row">
                {NPK_QUESTIONS.organic.map((opt) => (
                  <button
                    key={opt.label}
                    type="button"
                    className={`option-tile ${answers.organic === opt.label ? "selected" : ""}`}
                    onClick={() => setAnswers((p) => ({ ...p, organic: opt.label }))}
                  >
                    <span className="option-title">{opt.label}</span>
                    <span className="option-sub">{opt.sub}</span>
                  </button>
                ))}
              </div>
            </div>
          </div>
          <div style={{ display: "flex", justifyContent: "space-between" }}>
            <button className="btn btn-outline" onClick={() => setSimStep(2)}>
              <ArrowLeft size={15} />
              Kembali ke Bagian B
            </button>
            <button className="btn btn-primary" onClick={onRunPrediction} disabled={loading}>
              <Sparkles size={15} />
              {loading ? "Memproses..." : "Hitung & Jalankan Inferensi"}
            </button>
          </div>
        </>
      )}

      {simStep === 4 && (
        <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
          <div
            className="card"
            style={{
              background: "linear-gradient(135deg, #00652c 0%, #15803d 100%)",
              color: "#ffffff",
              display: "flex",
              justifyContent: "space-between",
              alignItems: "center",
              flexWrap: "wrap",
              gap: 12,
            }}
          >
            <div>
              <div style={{ fontSize: 11, fontWeight: 700, opacity: 0.9 }}>
                INFERENCE ENGINE SELESAI DIJALANKAN
              </div>
              <h3 style={{ fontSize: 20, marginTop: 4 }}>
                Evaluasi Komprehensif Rekomendasi Tanaman
              </h3>
            </div>
            <div style={{ display: "flex", gap: 8 }}>
              <button className="btn btn-outline" onClick={() => window.print()}>
                <Printer size={14} />
                Cetak Laporan
              </button>
              <button className="btn btn-outline" onClick={onReset}>
                <RotateCcw size={14} />
                Ulangi Kuesioner
              </button>
            </div>
          </div>

          <div className="results-grid">
            <div className="card">
              <h4 style={{ marginBottom: 10 }}>Ringkasan Observasi Petani (14/14)</h4>
              <div className="candidate-row"><span>Suhu / Kelembapan</span><strong>{answers.temp} / {answers.hum}</strong></div>
              <div className="candidate-row"><span>Hujan / Pasokan Air</span><strong>{answers.rain} / {answers.water}</strong></div>
              <div className="candidate-row"><span>Jenis Lahan / Kapur</span><strong>{answers.soilType} / {answers.lime}</strong></div>
              <div className="candidate-row"><span>Gulma Dominan</span><strong>{answers.weed}</strong></div>
              <div className="candidate-row"><span>Warna Daun / Organik</span><strong>{answers.leafColor} / {answers.organic}</strong></div>
            </div>

            <div className="card">
              <h4 style={{ marginBottom: 10 }}>Vektor Fitur Terestimasi (Input Matrix)</h4>
              <div className="kpi-grid">
                <div className="kpi-card"><span className="kpi-title">Nitrogen (N)</span><span className="kpi-value">{estimatedFeatures.N}</span></div>
                <div className="kpi-card"><span className="kpi-title">Fosfor (P)</span><span className="kpi-value">{estimatedFeatures.P}</span></div>
                <div className="kpi-card"><span className="kpi-title">Kalium (K)</span><span className="kpi-value">{estimatedFeatures.K}</span></div>
                <div className="kpi-card"><span className="kpi-title">pH Tanah</span><span className="kpi-value">{estimatedFeatures.ph}</span></div>
                <div className="kpi-card"><span className="kpi-title">Temperatur</span><span className="kpi-value">{estimatedFeatures.temperature}°C</span></div>
                <div className="kpi-card"><span className="kpi-title">Kelembapan</span><span className="kpi-value">{estimatedFeatures.humidity}%</span></div>
                <div className="kpi-card"><span className="kpi-title">Curah Hujan</span><span className="kpi-value">{estimatedFeatures.rainfall} mm</span></div>
              </div>
            </div>
          </div>

          {prediction && (
            <div className="results-grid">
              {[prediction.knn, prediction.cart].map((modelRes) => (
                <div key={modelRes.model_name} className="card">
                  <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 10 }}>
                    <h4>Klasifikasi {modelRes.model_name}</h4>
                    <span className="badge">Utama: {modelRes.top_crop || "-"}</span>
                  </div>
                  {modelRes.candidates.map((c) => (
                    <div key={c.crop} className="candidate-row">
                      <span>{c.crop}</span>
                      <strong>{(c.score * 100).toFixed(1)}%</strong>
                    </div>
                  ))}
                </div>
              ))}
              <div className="card">
                <h4 style={{ marginBottom: 8 }}>Segmentasi Lahan (K-Means)</h4>
                <p style={{ fontSize: 13 }}>
                  Input Anda masuk ke <strong>Cluster #{prediction.cluster_id}</strong>.
                </p>
              </div>
            </div>
          )}
        </div>
      )}
    </>
  );
}
