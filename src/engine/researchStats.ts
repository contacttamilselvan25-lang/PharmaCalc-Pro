export interface Point2D {
  x: number;
  y: number;
}

export interface LinearRegressionResult {
  n: number;
  slope: number;
  intercept: number;
  r: number;
  rSquared: number;
  syx: number;
  lodEstimate: number;
  loqEstimate: number;
}

export function computeLinearRegression(points: Point2D[]): LinearRegressionResult {
  if (points.length < 3) {
    throw new Error('At least 3 data points are required for linear regression.');
  }
  const n = points.length;
  const sumX = points.reduce((s, p) => s + p.x, 0);
  const sumY = points.reduce((s, p) => s + p.y, 0);
  const meanX = sumX / n;
  const meanY = sumY / n;

  let sxx = 0;
  let syy = 0;
  let sxy = 0;
  for (const p of points) {
    const dx = p.x - meanX;
    const dy = p.y - meanY;
    sxx += dx * dx;
    syy += dy * dy;
    sxy += dx * dy;
  }
  if (sxx === 0) throw new Error('All X values are identical; slope is undefined.');

  const slope = sxy / sxx;
  const intercept = meanY - slope * meanX;
  const r = syy === 0 ? 1 : sxy / Math.sqrt(sxx * syy);
  const rSquared = r * r;

  let sse = 0;
  for (const p of points) {
    const pred = slope * p.x + intercept;
    sse += (p.y - pred) ** 2;
  }
  const syx = Math.sqrt(sse / (n - 2));
  const absSlope = Math.abs(slope);
  const lodEstimate = absSlope > 0 ? (3.3 * syx) / absSlope : 0;
  const loqEstimate = absSlope > 0 ? (10 * syx) / absSlope : 0;

  return { n, slope, intercept, r, rSquared, syx, lodEstimate, loqEstimate };
}

export interface GroupStats {
  name: string;
  n: number;
  mean: number;
  sd: number;
  sem: number;
  cvPercent: number;
}

export interface OneWayAnovaResult {
  groups: GroupStats[];
  grandMean: number;
  totalN: number;
  ssBetween: number;
  ssWithin: number;
  ssTotal: number;
  dfBetween: number;
  dfWithin: number;
  msBetween: number;
  msWithin: number;
  fRatio: number;
}

export function computeOneWayAnova(namedGroups: { name: string; values: number[] }[]): OneWayAnovaResult {
  const validGroups = namedGroups.filter((g) => g.values.length > 0);
  if (validGroups.length < 2) {
    throw new Error('At least 2 non-empty groups are required for ANOVA.');
  }
  const totalN = validGroups.reduce((s, g) => s + g.values.length, 0);
  if (totalN <= validGroups.length) {
    throw new Error('Total observations must exceed the number of groups.');
  }

  const grandSum = validGroups.reduce((s, g) => s + g.values.reduce((a, b) => a + b, 0), 0);
  const grandMean = grandSum / totalN;

  let ssBetween = 0;
  let ssWithin = 0;
  const groups: GroupStats[] = validGroups.map((g) => {
    const n = g.values.length;
    const mean = g.values.reduce((a, b) => a + b, 0) / n;
    const sqDiff = g.values.reduce((s, v) => s + (v - mean) ** 2, 0);
    const sd = n > 1 ? Math.sqrt(sqDiff / (n - 1)) : 0;
    const sem = sd / Math.sqrt(n);
    const cvPercent = mean !== 0 ? (sd / Math.abs(mean)) * 100 : 0;
    ssBetween += n * (mean - grandMean) ** 2;
    ssWithin += sqDiff;
    return { name: g.name, n, mean, sd, sem, cvPercent };
  });

  const ssTotal = ssBetween + ssWithin;
  const dfBetween = validGroups.length - 1;
  const dfWithin = totalN - validGroups.length;
  const msBetween = ssBetween / dfBetween;
  const msWithin = ssWithin / dfWithin;
  if (msWithin === 0) {
    throw new Error('Within-group variance is zero; F-ratio cannot be computed.');
  }
  const fRatio = msBetween / msWithin;

  return {
    groups,
    grandMean,
    totalN,
    ssBetween,
    ssWithin,
    ssTotal,
    dfBetween,
    dfWithin,
    msBetween,
    msWithin,
    fRatio,
  };
}

export interface KineticModelFit {
  model: 'Zero-Order' | 'First-Order' | 'Higuchi' | 'Korsmeyer-Peppas' | 'Hixson-Crowell';
  equation: string;
  rateConstant: number;
  exponentN?: number;
  rSquared: number;
  interpretation: string;
}

export interface DissolutionAnalysisResult {
  models: KineticModelFit[];
  bestModel: string;
  f1?: number;
  f2?: number;
  f2Interpretation?: string;
}

function rSquaredFromLinear(xs: number[], ys: number[]): { slope: number; intercept: number; r2: number } {
  const n = xs.length;
  if (n < 2) return { slope: 0, intercept: 0, r2: 0 };
  const mx = xs.reduce((a, b) => a + b, 0) / n;
  const my = ys.reduce((a, b) => a + b, 0) / n;
  let sxx = 0;
  let syy = 0;
  let sxy = 0;
  for (let i = 0; i < n; i++) {
    const dx = xs[i] - mx;
    const dy = ys[i] - my;
    sxx += dx * dx;
    syy += dy * dy;
    sxy += dx * dy;
  }
  if (sxx === 0 || syy === 0) return { slope: 0, intercept: my, r2: 0 };
  const slope = sxy / sxx;
  const intercept = my - slope * mx;
  const r2 = (sxy * sxy) / (sxx * syy);
  return { slope, intercept, r2 };
}

export function analyzeDissolutionProfile(
  timePoints: { time: number; testRelease: number; refRelease?: number }[],
): DissolutionAnalysisResult {
  const sorted = [...timePoints]
    .filter((p) => Number.isFinite(p.time) && Number.isFinite(p.testRelease))
    .sort((a, b) => a.time - b.time);

  if (sorted.length < 3) {
    throw new Error('At least 3 dissolution time points are required for kinetic modeling.');
  }

  const ts = sorted.map((p) => p.time);
  const qs = sorted.map((p) => p.testRelease);

  // 1. Zero-order: Q_t = K_0 * t
  const zero = rSquaredFromLinear(ts, qs);

  // 2. First-order: log10(100 - Q_t) = log10(100) - (K_1 / 2.303) * t
  const foPoints = sorted.filter((p) => p.testRelease < 100);
  const first =
    foPoints.length >= 2
      ? rSquaredFromLinear(
          foPoints.map((p) => p.time),
          foPoints.map((p) => Math.log10(100 - p.testRelease)),
        )
      : { slope: 0, intercept: 0, r2: 0 };

  // 3. Higuchi: Q_t = K_H * sqrt(t)
  const higuchi = rSquaredFromLinear(
    ts.map((t) => Math.sqrt(Math.max(0, t))),
    qs,
  );

  // 4. Korsmeyer-Peppas: log10(Mt/Minf) = log10(k) + n * log10(t) for 0 < release <= 60% (or up to available >0)
  const kpSlice = sorted.filter((p) => p.time > 0 && p.testRelease > 0 && p.testRelease <= 65);
  const kpBasis = kpSlice.length >= 2 ? kpSlice : sorted.filter((p) => p.time > 0 && p.testRelease > 0);
  const kp =
    kpBasis.length >= 2
      ? rSquaredFromLinear(
          kpBasis.map((p) => Math.log10(p.time)),
          kpBasis.map((p) => Math.log10(p.testRelease / 100)),
        )
      : { slope: 0, intercept: 0, r2: 0 };

  let kpMechanism = 'Fickian diffusion (n <= 0.45)';
  if (kp.slope > 0.45 && kp.slope < 0.89) kpMechanism = 'Anomalous (non-Fickian) transport (0.45 < n < 0.89)';
  else if (kp.slope >= 0.89 && kp.slope < 1.0) kpMechanism = 'Case-II zero-order transport (n ≈ 0.89)';
  else if (kp.slope >= 1.0) kpMechanism = 'Super Case-II transport (n >= 1.0)';

  // 5. Hixson-Crowell: (100)^(1/3) - (100 - Q_t)^(1/3) = K_HC * t
  const hcPoints = sorted.filter((p) => p.testRelease <= 100);
  const hc =
    hcPoints.length >= 2
      ? rSquaredFromLinear(
          hcPoints.map((p) => p.time),
          hcPoints.map((p) => Math.cbrt(100) - Math.cbrt(Math.max(0, 100 - p.testRelease))),
        )
      : { slope: 0, intercept: 0, r2: 0 };

  const models: KineticModelFit[] = [
    {
      model: 'Zero-Order',
      equation: 'Q_t = Q_0 + K_0 t',
      rateConstant: zero.slope,
      rSquared: zero.r2,
      interpretation: 'Constant drug release rate independent of remaining drug concentration.',
    },
    {
      model: 'First-Order',
      equation: 'log(100 - Q_t) = log(100) - K_1 t / 2.303',
      rateConstant: -first.slope * 2.303,
      rSquared: first.r2,
      interpretation: 'Release rate proportional to amount of drug remaining in matrix.',
    },
    {
      model: 'Higuchi',
      equation: 'Q_t = K_H * sqrt(t)',
      rateConstant: higuchi.slope,
      rSquared: higuchi.r2,
      interpretation: 'Fickian diffusion-controlled release from an insoluble matrix.',
    },
    {
      model: 'Korsmeyer-Peppas',
      equation: 'log(M_t / M_inf) = log(k) + n log(t)',
      rateConstant: Math.pow(10, kp.intercept),
      exponentN: kp.slope,
      rSquared: kp.r2,
      interpretation: `${kpMechanism} (fitted on <=65% release window).`,
    },
    {
      model: 'Hixson-Crowell',
      equation: 'W_0^(1/3) - W_t^(1/3) = K_HC t',
      rateConstant: hc.slope,
      rSquared: hc.r2,
      interpretation: 'Release driven by change in surface area and particle diameter (erosion).',
    },
  ];

  const best = [...models].sort((a, b) => b.rSquared - a.rSquared)[0];

  // Similarity f2 and Difference f1 if reference points exist (exclude t=0)
  const paired = sorted.filter((p) => p.time > 0 && p.refRelease !== undefined && Number.isFinite(p.refRelease));
  let f1: number | undefined;
  let f2: number | undefined;
  let f2Interpretation: string | undefined;

  if (paired.length >= 3) {
    const sumRef = paired.reduce((s, p) => s + (p.refRelease ?? 0), 0);
    const sumAbsDiff = paired.reduce((s, p) => s + Math.abs((p.refRelease ?? 0) - p.testRelease), 0);
    const sumSqDiff = paired.reduce((s, p) => s + ((p.refRelease ?? 0) - p.testRelease) ** 2, 0);
    f1 = sumRef > 0 ? (sumAbsDiff / sumRef) * 100 : 0;
    f2 = 50 * Math.log10(Math.pow(1 + sumSqDiff / paired.length, -0.5) * 100);
    f2Interpretation =
      f2 >= 50
        ? `Similar dissolution profiles (f2 = ${f2.toFixed(2)} >= 50; f1 = ${f1.toFixed(2)}).`
        : `Dissimilar dissolution profiles (f2 = ${f2.toFixed(2)} < 50; f1 = ${f1.toFixed(2)}).`;
  }

  return {
    models,
    bestModel: `${best.model} (R² = ${best.rSquared.toFixed(4)})`,
    f1,
    f2,
    f2Interpretation,
  };
}
