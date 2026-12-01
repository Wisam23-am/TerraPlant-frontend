import {
  CloudDrizzle,
  CloudRain,
  Droplet,
  Droplets,
  HelpCircle,
  Snowflake,
  Sun,
  Sunrise,
  Waves,
  Wind,
} from "lucide-react";

export const CLIMATE_QUESTIONS = [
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

export const PH_QUESTIONS = {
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

export const NPK_QUESTIONS = {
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
