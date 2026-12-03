export class FeatureEstimator {
  constructor(climateQuestions, phQuestions, npkQuestions) {
    this.climateQuestions = climateQuestions;
    this.phQuestions = phQuestions;
    this.npkQuestions = npkQuestions;
  }

  estimate(answers) {
    const tempOpt = this.climateQuestions[0].options.find((o) => o.label === answers.temp);
    const humOpt = this.climateQuestions[1].options.find((o) => o.label === answers.hum);
    const rainOpt = this.climateQuestions[2].options.find((o) => o.label === answers.rain);
    const waterBoostMap = {
      "Tadah Hujan": 0,
      "Irigasi Teratur": 25,
      "Pompa/Sumur": 15,
      "Sering Genang": 40,
      "Tidak Yakin": 0,
    };
    const rainfallVal = Math.max(0, (rainOpt?.val ?? 150) + (waterBoostMap[answers.water] ?? 0));

    const soilOpt = this.phQuestions.soilType.find((o) => o.label === answers.soilType);
    const weedOpt = this.phQuestions.weed.find((o) => o.label === answers.weed);
    const limeOpt = this.phQuestions.lime.find((o) => o.label === answers.lime);
    const basePh = ((soilOpt?.val ?? 6.5) + (weedOpt?.val ?? 6.5)) / 2;
    const phVal = Math.min(
      14,
      Math.max(0, Number((basePh + (limeOpt?.val ?? 0)).toFixed(1)))
    );

    const leafOpt = this.npkQuestions.leafColor.find((o) => o.label === answers.leafColor);
    const ureaOpt = this.npkQuestions.freq5.find((o) => o.label === answers.urea);
    const pSymOpt = this.npkQuestions.pSymptom.find((o) => o.label === answers.pSymptom);
    const fosOpt = this.npkQuestions.freq5.find((o) => o.label === answers.fosfor);
    const kSymOpt = this.npkQuestions.kSymptom.find((o) => o.label === answers.kSymptom);
    const kalOpt = this.npkQuestions.freq5.find((o) => o.label === answers.kalium);
    const orgOpt = this.npkQuestions.organic.find((o) => o.label === answers.organic);

    return {
      N: Math.max(0, (leafOpt?.val ?? 80) + (ureaOpt?.mult ?? 0)),
      P: Math.max(0, (pSymOpt?.val ?? 45) + (fosOpt?.mult ?? 0)),
      K: Math.max(0, (kSymOpt?.val ?? 45) + (kalOpt?.mult ?? 0) + (orgOpt?.val ?? 0)),
      ph: phVal,
      temperature: tempOpt?.val ?? 24,
      humidity: humOpt?.val ?? 85,
      rainfall: rainfallVal,
    };
  }
}
