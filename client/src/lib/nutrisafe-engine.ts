import { DATASET, HealthRecord } from "./nutrisafe-data";

// --- KNN CLASSIFIER (For Nutrition Prediction) ---
// Uses Euclidean distance on normalized features to find nearest neighbors

function normalize(value: number, min: number, max: number) {
  return (value - min) / (max - min);
}

// Calculate ranges for normalization
const ages = DATASET.map(d => d.age);
const weights = DATASET.map(d => d.weight);
const hbs = DATASET.map(d => d.hemoglobin);

const RANGES = {
  age: { min: Math.min(...ages), max: Math.max(...ages) },
  weight: { min: Math.min(...weights), max: Math.max(...weights) },
  hb: { min: Math.min(...hbs), max: Math.max(...hbs) }
};

export function predictNutritionKNN(input: Omit<HealthRecord, 'id' | 'nutrition' | 'risk'>, k: number = 5): string {
  const normInput = {
    age: normalize(input.age, RANGES.age.min, RANGES.age.max),
    weight: normalize(input.weight, RANGES.weight.min, RANGES.weight.max),
    hemoglobin: normalize(input.hemoglobin, RANGES.hb.min, RANGES.hb.max)
  };

  const distances = DATASET.map(record => {
    const normRecord = {
      age: normalize(record.age, RANGES.age.min, RANGES.age.max),
      weight: normalize(record.weight, RANGES.weight.min, RANGES.weight.max),
      hemoglobin: normalize(record.hemoglobin, RANGES.hb.min, RANGES.hb.max)
    };

    // Euclidean distance
    const dist = Math.sqrt(
      Math.pow(normInput.age - normRecord.age, 2) +
      Math.pow(normInput.weight - normRecord.weight, 2) +
      Math.pow(normInput.hemoglobin - normRecord.hemoglobin, 2)
    );

    return { ...record, distance: dist };
  });

  // Sort by distance and take top K
  distances.sort((a, b) => a.distance - b.distance);
  const neighbors = distances.slice(0, k);

  // Vote
  const votes: Record<string, number> = { Good: 0, Moderate: 0, Poor: 0 };
  neighbors.forEach(n => {
    if (votes[n.nutrition] !== undefined) votes[n.nutrition]++;
  });

  // Return max vote
  return Object.keys(votes).reduce((a, b) => votes[a] > votes[b] ? a : b);
}


// --- NAIVE BAYES CLASSIFIER (For Risk Prediction) ---
// Gaussian NB for numeric, standard NB for categorical

function mean(values: number[]) {
  return values.reduce((sum, val) => sum + val, 0) / values.length;
}

function stdev(values: number[]) {
  const avg = mean(values);
  const squareDiffs = values.map(val => Math.pow(val - avg, 2));
  const avgSquareDiff = mean(squareDiffs);
  return Math.sqrt(avgSquareDiff);
}

function gaussianProbability(x: number, mean: number, stdev: number) {
  const exponent = Math.exp(-Math.pow(x - mean, 2) / (2 * Math.pow(stdev, 2)));
  return (1 / (Math.sqrt(2 * Math.PI) * stdev)) * exponent;
}

// Pre-calculate stats for NB
const classes = ["Low", "Medium", "High"];
const modelStats: any = {};

classes.forEach(cls => {
  const subset = DATASET.filter(d => d.risk === cls);
  if (subset.length === 0) return;
  
  modelStats[cls] = {
    count: subset.length,
    prior: subset.length / DATASET.length,
    age: { mean: mean(subset.map(d => d.age)), stdev: stdev(subset.map(d => d.age)) },
    weight: { mean: mean(subset.map(d => d.weight)), stdev: stdev(subset.map(d => d.weight)) },
    hemoglobin: { mean: mean(subset.map(d => d.hemoglobin)), stdev: stdev(subset.map(d => d.hemoglobin)) },
    // Categorical probabilities (Laplace smoothing)
    conditions: {},
    trimester: {}
  };

  // Conditions Probabilities (Updated for new conditions 0-7)
  [0, 1, 2, 3, 4, 5, 6, 7].forEach(cond => {
    const count = subset.filter(d => d.conditions === cond).length;
    modelStats[cls].conditions[cond] = (count + 1) / (subset.length + 8); // +8 for smoothing
  });

  // Trimester Probabilities
  [1, 2, 3].forEach(tri => {
    const count = subset.filter(d => d.trimester === tri).length;
    modelStats[cls].trimester[tri] = (count + 1) / (subset.length + 3);
  });
});

export function predictRiskNB(input: Omit<HealthRecord, 'id' | 'nutrition' | 'risk'>): { class: string, scores: any } {
  let bestClass = "Low";
  let maxProb = -1;
  const scores: any = {};

  classes.forEach(cls => {
    if (!modelStats[cls]) return;

    const stats = modelStats[cls];
    
    // Calculate Log likelihood to avoid underflow
    let logProb = Math.log(stats.prior);
    
    // Numeric features (Gaussian)
    logProb += Math.log(gaussianProbability(input.age, stats.age.mean, stats.age.stdev) + 1e-10);
    logProb += Math.log(gaussianProbability(input.weight, stats.weight.mean, stats.weight.stdev) + 1e-10);
    logProb += Math.log(gaussianProbability(input.hemoglobin, stats.hemoglobin.mean, stats.hemoglobin.stdev) + 1e-10);
    
    // Categorical features
    logProb += Math.log(stats.conditions[input.conditions] || 0.001); // Fallback
    logProb += Math.log(stats.trimester[input.trimester]);

    scores[cls] = logProb; // These are log probabilities (negative numbers)
    
    if (maxProb === -1 || logProb > maxProb) {
      maxProb = logProb;
      bestClass = cls;
    }
  });

  return { class: bestClass, scores };
}


// --- RECOMMENDATIONS SYSTEM ---

export function getRecommendations(nutrition: string, risk: string, conditions: number) {
  const recs = {
    diet: [] as string[],
    lifestyle: [] as string[],
    precautions: [] as string[],
    foods: [] as string[]
  };

  // Nutrition based
  if (nutrition === "Poor") {
    recs.diet.push("Increase caloric intake by 500kcal/day.");
    recs.diet.push("Prioritize iron-rich foods and protein.");
    recs.foods.push("Spinach", "Red Meat", "Lentils", "Fortified Cereals");
  } else if (nutrition === "Moderate") {
    recs.diet.push("Maintain balanced diet with more fruits.");
    recs.foods.push("Yogurt", "Berries", "Nuts", "Lean Chicken");
  } else {
    recs.diet.push("Maintain current excellent habits.");
    recs.foods.push("Whole Grains", "Leafy Greens", "Fish (low mercury)");
  }

  // Risk based
  if (risk === "High") {
    recs.precautions.push("Weekly prenatal checkups required.");
    recs.lifestyle.push("Strict bed rest may be advised.");
  } else if (risk === "Medium") {
    recs.precautions.push("Monitor blood pressure daily.");
    recs.lifestyle.push("Moderate activity like walking.");
  } else {
    recs.lifestyle.push("Regular exercise (Yoga/Walking) permitted.");
  }

  // Condition based
  if (conditions === 1) { // Diabetes
    recs.diet.push("Strictly limit sugars and simple carbs.");
    recs.precautions.push("Monitor blood glucose 4x daily.");
  } else if (conditions === 2) { // Hypertension
    recs.diet.push("Reduce salt intake (<1.5g sodium/day).");
    recs.precautions.push("Watch for swelling or headaches.");
  } else if (conditions === 3) { // Anemia
    recs.diet.push("Take iron supplements with Vitamin C.");
    recs.foods.push("Citrus Fruits", "Liver", "Beans");
  } else if (conditions === 4) { // Thyroid
    recs.diet.push("Ensure adequate iodine intake.");
    recs.precautions.push("Regular TSH monitoring required.");
    recs.foods.push("Iodized Salt", "Dairy", "Eggs");
  } else if (conditions === 5) { // Preeclampsia
    recs.lifestyle.push("Rest on left side to improve blood flow.");
    recs.precautions.push("Immediate help if vision blurs or severe headache.");
    recs.diet.push("High protein intake recommended.");
  } else if (conditions === 6) { // Twins
    recs.diet.push("Increase calories by 600kcal/day.");
    recs.lifestyle.push("More frequent rest periods needed.");
  } else if (conditions === 7) { // Hyperemesis
    recs.diet.push("Eat small, frequent meals (crackers, toast).");
    recs.lifestyle.push("Hydrate constantly with small sips.");
    recs.foods.push("Ginger Tea", "Dry Toast", "Bananas");
  }

  return recs;
}

export function calculateBMI(weight: number, heightCm: number = 165) { 
  // Assuming average height 165cm if not provided, or we can just use weight as raw proxy for now 
  // since dataset only had weight. But for display we can show BMI if we had height.
  // Let's just return a rough categorization based on weight for the 'display' logic if needed.
  return (weight / ((heightCm/100) * (heightCm/100))).toFixed(1);
}
