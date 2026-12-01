import { useEffect, useState } from "react";
import {
  AlertTriangle,
  ArrowLeft,
  ArrowRight,
  BarChart3,
  BookOpen,
  CheckCircle2,
  CloudDrizzle,
  CloudRain,
  Database,
  Download,
  Droplet,
  Droplets,
  FlaskConical,
  HelpCircle,
  LayoutDashboard,
  Leaf,
  Mountain,
  Printer,
  RotateCcw,
  Search,
  Snowflake,
  Sparkles,
  Sprout,
  Sun,
  Sunrise,
  Thermometer,
  Waves,
  Wind,
} from "lucide-react";
import {
  fetchHealth,
  fetchModelMetrics,
  fetchSamples,
  predictCrop,
} from "./api/client";

const TABS = [
  { id: "dashboard", label: "Dashboard", icon: LayoutDashboard },
  { id: "simulator", label: "Simulator", icon: FlaskConical },
  { id: "importance", label: "Feature Importance", icon: Sparkles },
  { id: "eda", label: "Dataset dan EDA", icon: Database },
  { id: "metrics", label: "Validasi dan Metrik", icon: BarChart3 },
];

const CLIMATE_QUESTIONS = [
  {
    id: "temp",
    num: 1,
    question: "Bagaimana udara di lahanmu selama musim tanam?",
    options: [
      { label: "Sejuk", sub: "Pegunungan (>18°C)", val: 19, icon: Snowflake },
      { label: "Sedang", sub: "Kaki Gunung (~24°C)", val: 24, icon: Sunrise },
      { label: "Panas", sub: "Pesisir (>30°C)", val: 31, icon: Sun },
      { label: "Tidak Yakin", sub: "Rata-rata regional", val: 25, icon: HelpCircle },
    ],
  },
  {
    id: "hum",
    num: 2,
    question: "Bagaimana kelembapan udara di sekitar lahan?",
    options: [
      { label: "Kering", sub: "Jarang embun", val: 45, icon: Wind },
      { label: "Sedang", sub: "Normal (~65-75%)", val: 70, icon: Droplet },
      { label: "Lembap", sub: "Berembun & kabut", val: 85, icon: Droplets },
      { label: "Tidak Yakin", sub: "Median model", val: 75, icon: HelpCircle },
    ],
  },
  {
    id: "rain",
    num: 3,
    question: "Seberapa sering hujan selama musim tanam berlangsung?",
    options: [
      { label: "Jarang", sub: "<80mm", val: 60, icon: Droplet },
      { label: "Kadang", sub: "80-130mm", val: 105, icon: CloudDrizzle },
      { label: "Cukup Sering", sub: "140-200mm", val: 170, icon: CloudRain },
      { label: "Setiap Hari", sub: ">220mm", val: 240, icon: CloudRain },
      { label: "Tidak Yakin", sub: "Modus iklim", val: 150, icon: HelpCircle },
    ],
  },
  {
    id: "water",
    num: 4,
    question: "Dari mana pasokan air utama untuk tanamanmu?",
    options: [
      { label: "Tadah Hujan", sub: "Bergantung hujan", val: "Tadah Hujan", icon: Droplet },
      { label: "Irigasi Teratur", sub: "Saluran teknis", val: "Irigasi Teratur", icon: CloudRain },
      { label: "Pompa/Sumur", sub: "Air tanah", val: "Pompa/Sumur", icon: Waves },
      { label: "Sering Genang", sub: "Rawa / rendah", val: "Sering Genang", icon: CloudDrizzle },
      { label: "Tidak Yakin", sub: "Belum tahu", val: "Tidak Yakin", icon: HelpCircle },
    ],
  },
];

const PH_QUESTIONS = {
  soilType: [
    { label: "Sawah", sub: "Aluvial (pH ~6.0-6.8)", val: 6.4 },
    { label: "Ladang", sub: "Lempung (pH ~5.8-6.5)", val: 6.1 },
    { label: "Rawa", sub: "Sangat asam (pH ~3.8-4.6)", val: 4.2 },
    { label: "Tanah Berkapur", sub: "Gamping (pH ~7.2-8.2)", val: 7.7 },
    { label: "Vulkanik Subur", sub: "Andosol (pH ~6.0-7.0)", val: 6.5 },
    { label: "Tidak Yakin", sub: "Baseline netral ~6.5", val: 6.5 },
  ],
  lime: [
    { label: "Rutin Tiap Musim", sub: "Menaikkan +0.8pH", val: 0.8 },
    { label: "Pernah Sekali", sub: "Menaikkan +0.3pH", val: 0.3 },
    { label: "Tidak Pernah", sub: "Sesuai pH alami", val: 0 },
    { label: "Tidak Tahu/Ragu", sub: "Koreksi netral 0.0", val: 0 },
  ],
  weed: [
    { label: "Alang-alang", sub: "Lahan Asam (~4.5-5.5)", val: 5.0 },
    { label: "Paku/Pakis", sub: "Asam & Lembap (~4.0-5.0)", val: 4.5 },
    { label: "Rumput Teki", sub: "Netral (~6.0-7.0)", val: 6.5 },
    { label: "Krokot/Tidak Ada", sub: "Tanah bersih", val: 6.5 },
  ],
};

const NPK_QUESTIONS = {
  leafColor: [
    { label: "Hijau Pucat", sub: "Defisiensi N (~20-40)", val: 30 },
    { label: "Hijau Kekuningan", sub: "N rendah (~40-60)", val: 50 },
    { label: "Hijau Segar Standar", sub: "N cukup/ideal (~80-95)", val: 88 },
    { label: "Hijau Gelap Pekat", sub: "Kelebihan N", val: 110 },
    { label: "Belum Ada Tanaman", sub: "Berdasarkan riwayat pupuk", val: 75 },
  ],
  freq5: [
    { label: "Tidak Pernah", sub: "0x", mult: -15 },
    { label: "Kurang Anjuran", sub: "Minimal", mult: -5 },
    { label: "Sesuai Anjuran", sub: "Optimal", mult: 10 },
    { label: "Melebihi Dosis", sub: "Tinggi", mult: 25 },
    { label: "Tidak Yakin", sub: "Standar", mult: 0 },
  ],
  kSymptom: [
    { label: "Sering Rebah/Terbakar", sub: "K defisiensi berat", val: 20 },
    { label: "Kadang Terlihat", sub: "K marginal ~25-35", val: 30 },
    { label: "Tidak Pernah", sub: "K ideal ~40-50", val: 45 },
    { label: "Belum Ada Tanaman", sub: "Abaikan gejala", val: 40 },
  ],
  pSymptom: [
    { label: "Sering Muncul", sub: "P sangat rendah", val: 20 },
    { label: "Kadang-kadang", sub: "P agak kurang", val: 32 },
    { label: "Tidak Pernah", sub: "P memadai ~45-60", val: 50 },
    { label: "Belum Ada Tanaman", sub: "Abaikan gejala", val: 42 },
  ],
  organic: [
    { label: "Rutin Tiap Musim", sub: "Meningkatkan C-Organik & K", val: 10 },
    { label: "Kadang-kadang", sub: "Penyangga moderat", val: 5 },
    { label: "Tidak Pernah/Dibakar", sub: "Risiko tanah miskin", val: -5 },
    { label: "Tidak Yakin", sub: "Standard baseline", val: 0 },
  ],
};

export default function App() {
  const [activeTab, setActiveTab] = useState("simulator");
  const [simStep, setSimStep] = useState(1);
  const [backendOnline, setBackendOnline] = useState(false);
  const [prediction, setPrediction] = useState(null);
  const [metrics, setMetrics] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [searchQuery, setSearchQuery] = useState("");

  const [answers, setAnswers] = useState({
    temp: "Sedang",
    hum: "Lembap",
    rain: "Cukup Sering",
    water: "Irigasi Teratur",
    soilType: "Sawah",
    lime: "Pernah Sekali",
    weed: "Rumput Teki",
    leafColor: "Hijau Segar Standar",
    kSymptom: "Tidak Pernah",
    organic: "Rutin Tiap Musim",
    urea: "Sesuai Anjuran",
    fosfor: "Sesuai Anjuran",
    pSymptom: "Tidak Pernah",
    kalium: "Sesuai Anjuran",
  });

  useEffect(() => {
    fetchHealth()
      .then(() => setBackendOnline(true))
      .catch(() => setBackendOnline(false));

    fetchModelMetrics()
      .then((data) => setMetrics(data))
      .catch(() => {});
  }, []);

  const computeEstimatedFeatures = () => {
    const tempOpt = CLIMATE_QUESTIONS[0].options.find((o) => o.label === answers.temp);
    const humOpt = CLIMATE_QUESTIONS[1].options.find((o) => o.label === answers.hum);
    const rainOpt = CLIMATE_QUESTIONS[2].options.find((o) => o.label === answers.rain);

    const soilOpt = PH_QUESTIONS.soilType.find((o) => o.label === answers.soilType);
    const limeOpt = PH_QUESTIONS.lime.find((o) => o.label === answers.lime);
    const phVal = Math.min(14, Math.max(0, Number(((soilOpt?.val ?? 6.5) + (limeOpt?.val ?? 0)).toFixed(1))));

    const leafOpt = NPK_QUESTIONS.leafColor.find((o) => o.label === answers.leafColor);
    const ureaOpt = NPK_QUESTIONS.freq5.find((o) => o.label === answers.urea);
    const pSymOpt = NPK_QUESTIONS.pSymptom.find((o) => o.label === answers.pSymptom);
    const fosOpt = NPK_QUESTIONS.freq5.find((o) => o.label === answers.fosfor);
    const kSymOpt = NPK_QUESTIONS.kSymptom.find((o) => o.label === answers.kSymptom);
    const kalOpt = NPK_QUESTIONS.freq5.find((o) => o.label === answers.kalium);
    const orgOpt = NPK_QUESTIONS.organic.find((o) => o.label === answers.organic);

    return {
      N: Math.max(0, (leafOpt?.val ?? 80) + (ureaOpt?.mult ?? 0)),
      P: Math.max(0, (pSymOpt?.val ?? 45) + (fosOpt?.mult ?? 0)),
      K: Math.max(0, (kSymOpt?.val ?? 45) + (kalOpt?.mult ?? 0) + (orgOpt?.val ?? 0)),
      ph: phVal,
      temperature: tempOpt?.val ?? 24,
      humidity: humOpt?.val ?? 85,
      rainfall: rainOpt?.val ?? 170,
    };
  };

  const estimatedFeatures = computeEstimatedFeatures();

  const handleRunPrediction = async () => {
    setError("");
    setLoading(true);
    try {
      const res = await predictCrop(estimatedFeatures);
      setPrediction(res);
      setSimStep(4);
      setActiveTab("simulator");
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  const handleLoadSample = async () => {
    setError("");
    try {
      const data = await fetchSamples();
      if (data.samples?.[0]) {
        await handleRunPrediction();
      }
    } catch (err) {
      setError(err.message);
    }
  };

  const handleReset = () => {
    setPrediction(null);
    setSimStep(1);
    setError("");
  };

  return (
    <div className="app-shell">
      <header className="top-header">
        <div className="brand-info">
          <div className="brand-icon">
            <Leaf size={20} />
          </div>
          <div>
            <div className="brand-title">TerraPlan</div>
            <div className="brand-subtitle">Smart Insights for Every Acre.</div>
          </div>
        </div>

        <div className="header-actions">
          <button className="btn btn-primary" onClick={handleRunPrediction} disabled={loading}>
            <FlaskConical size={14} />
            {loading ? "Memproses..." : "Jalankan Prediksi"}
          </button>
          <button className="btn btn-outline" onClick={handleLoadSample}>
            <Download size={14} />
            Data Contoh
          </button>
          <div className="search-box">
            <Search size={14} color="#64748b" />
            <input
              type="text"
              placeholder="Cari varietas/parameter"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
            />
          </div>
        </div>
      </header>

      <div className="main-layout">
        <aside className="side-nav">
          <nav className="nav-tabs">
            {TABS.map((tab) => {
              const Icon = tab.icon;
              return (
                <button
                  key={tab.id}
                  className={`nav-item ${activeTab === tab.id ? "active" : ""}`}
                  onClick={() => setActiveTab(tab.id)}
                >
                  <Icon size={17} />
                  <span>{tab.label}</span>
                </button>
              );
            })}
          </nav>

          <div className="nav-footer">
            <button
              className={`nav-item ${activeTab === "docs" ? "active" : ""}`}
              onClick={() => setActiveTab("docs")}
            >
              <BookOpen size={17} />
              <span>Dokumentasi Model</span>
            </button>
            <div className="status-pill">
              <span className={`status-dot ${backendOnline ? "online" : ""}`} />
              <span>Terra Plan v1.0 • {backendOnline ? "API Online" : "API Offline"}</span>
            </div>
          </div>
        </aside>

        <main className="content-canvas">
          {error && (
            <div className="banner banner-error">
              <AlertTriangle size={16} />
              <span>{error}</span>
            </div>
          )}

          {activeTab === "simulator" && (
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
                  <button className="btn btn-outline" onClick={handleReset}>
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
                    <button className="btn btn-primary" onClick={handleRunPrediction} disabled={loading}>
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
                      <button className="btn btn-outline" onClick={handleReset}>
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
          )}

          {activeTab === "dashboard" && (
            <div className="kpi-grid">
              <div className="card kpi-card">
                <span className="kpi-title">Total Sampel Dataset</span>
                <span className="kpi-value">{metrics?.n_samples ?? "2.200"}</span>
                <span className="kpi-sub">22 kelas tanaman</span>
              </div>
              <div className="card kpi-card">
                <span className="kpi-title">Akurasi K-NN</span>
                <span className="kpi-value">{metrics?.knn?.accuracy ?? "0.9795"}</span>
                <span className="kpi-sub">Model utama</span>
              </div>
              <div className="card kpi-card">
                <span className="kpi-title">Akurasi CART</span>
                <span className="kpi-value">{metrics?.cart?.accuracy ?? "0.9795"}</span>
                <span className="kpi-sub">Model pembanding</span>
              </div>
            </div>
          )}

          {activeTab === "metrics" && (
            <div className="results-grid">
              <div className="card">
                <h4>Evaluasi K-NN</h4>
                <p style={{ fontSize: 13 }}>Accuracy: <strong>{metrics?.knn?.accuracy ?? "—"}</strong></p>
                <p style={{ fontSize: 13 }}>Macro F1: <strong>{metrics?.knn?.macro_f1 ?? "—"}</strong></p>
              </div>
              <div className="card">
                <h4>Evaluasi CART</h4>
                <p style={{ fontSize: 13 }}>Accuracy: <strong>{metrics?.cart?.accuracy ?? "—"}</strong></p>
                <p style={{ fontSize: 13 }}>Macro F1: <strong>{metrics?.cart?.macro_f1 ?? "—"}</strong></p>
              </div>
            </div>
          )}

          {(activeTab === "importance" || activeTab === "eda" || activeTab === "docs") && (
            <div className="card">
              <h3>{activeTab === "importance" ? "Feature Importance" : activeTab === "eda" ? "Dataset dan EDA" : "Dokumentasi Model"}</h3>
              <p style={{ fontSize: 13, color: "#475569", marginTop: 6 }}>
                Data evaluasi dimuat dari berkas <code>metrics.json</code> backend tanpa penyimpanan database.
              </p>
            </div>
          )}
        </main>
      </div>
    </div>
  );
}
