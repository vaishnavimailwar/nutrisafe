// --- KNN & NAIVE BAYES LOGIC ---

function normalize(value, min, max) {
    return (value - min) / (max - min);
}
  
const ages = DATASET.map(d => d.age);
const weights = DATASET.map(d => d.weight);
const hbs = DATASET.map(d => d.hemoglobin);
  
const RANGES = {
    age: { min: Math.min(...ages), max: Math.max(...ages) },
    weight: { min: Math.min(...weights), max: Math.max(...weights) },
    hb: { min: Math.min(...hbs), max: Math.max(...hbs) }
};
  
function predictNutritionKNN(input, k = 5) {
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
  
    distances.sort((a, b) => a.distance - b.distance);
    const neighbors = distances.slice(0, k);
  
    const votes = { Good: 0, Moderate: 0, Poor: 0 };
    neighbors.forEach(n => {
      if (votes[n.nutrition] !== undefined) votes[n.nutrition]++;
    });
  
    return Object.keys(votes).reduce((a, b) => votes[a] > votes[b] ? a : b);
}

// Naive Bayes Helpers
function mean(values) {
    return values.reduce((sum, val) => sum + val, 0) / values.length;
}
  
function stdev(values) {
    const avg = mean(values);
    const squareDiffs = values.map(val => Math.pow(val - avg, 2));
    const avgSquareDiff = mean(squareDiffs);
    return Math.sqrt(avgSquareDiff);
}
  
function gaussianProbability(x, mean, stdev) {
    const exponent = Math.exp(-Math.pow(x - mean, 2) / (2 * Math.pow(stdev, 2)));
    return (1 / (Math.sqrt(2 * Math.PI) * stdev)) * exponent;
}

const classes = ["Low", "Medium", "High"];
const modelStats = {};
  
classes.forEach(cls => {
    const subset = DATASET.filter(d => d.risk === cls);
    if (subset.length === 0) return;
    
    modelStats[cls] = {
      count: subset.length,
      prior: subset.length / DATASET.length,
      age: { mean: mean(subset.map(d => d.age)), stdev: stdev(subset.map(d => d.age)) },
      weight: { mean: mean(subset.map(d => d.weight)), stdev: stdev(subset.map(d => d.weight)) },
      hemoglobin: { mean: mean(subset.map(d => d.hemoglobin)), stdev: stdev(subset.map(d => d.hemoglobin)) },
      conditions: {},
      trimester: {}
    };
  
    // Conditions 0-7
    [0, 1, 2, 3, 4, 5, 6, 7].forEach(cond => {
      const count = subset.filter(d => d.conditions === cond).length;
      modelStats[cls].conditions[cond] = (count + 1) / (subset.length + 8);
    });
  
    [1, 2, 3].forEach(tri => {
      const count = subset.filter(d => d.trimester === tri).length;
      modelStats[cls].trimester[tri] = (count + 1) / (subset.length + 3);
    });
});
  
function predictRiskNB(input) {
    let bestClass = "Low";
    let maxProb = -1;
    const scores = {};
  
    classes.forEach(cls => {
      if (!modelStats[cls]) return;
  
      const stats = modelStats[cls];
      let logProb = Math.log(stats.prior);
      
      logProb += Math.log(gaussianProbability(input.age, stats.age.mean, stats.age.stdev) + 1e-10);
      logProb += Math.log(gaussianProbability(input.weight, stats.weight.mean, stats.weight.stdev) + 1e-10);
      logProb += Math.log(gaussianProbability(input.hemoglobin, stats.hemoglobin.mean, stats.hemoglobin.stdev) + 1e-10);
      
      logProb += Math.log(stats.conditions[input.conditions] || 0.001);
      logProb += Math.log(stats.trimester[input.trimester]);
  
      scores[cls] = logProb;
      
      if (maxProb === -1 || logProb > maxProb) {
        maxProb = logProb;
        bestClass = cls;
      }
    });
  
    return { class: bestClass, scores };
}

function getRecommendations(nutrition, risk, conditions) {
    const recs = {
      diet: [],
      lifestyle: [],
      precautions: [],
      foods: []
    };
  
    // Nutrition
    if (nutrition === "Poor") {
      recs.diet.push("Increase caloric intake by 500kcal/day.");
      recs.diet.push("Prioritize iron-rich foods and protein.");
      recs.foods.push("Spinach", "Red Meat", "Lentils");
    } else if (nutrition === "Moderate") {
      recs.diet.push("Maintain balanced diet with more fruits.");
      recs.foods.push("Yogurt", "Berries", "Nuts");
    } else {
      recs.diet.push("Maintain current excellent habits.");
      recs.foods.push("Whole Grains", "Leafy Greens");
    }
  
    // Risk
    if (risk === "High") {
      recs.lifestyle.push("Weekly prenatal checkups required.");
      recs.lifestyle.push("Strict bed rest may be advised.");
    } else if (risk === "Medium") {
      recs.lifestyle.push("Monitor blood pressure daily.");
    } else {
      recs.lifestyle.push("Regular exercise permitted.");
    }
  
    // Conditions
    if (conditions === 1) recs.diet.push("Strictly limit sugars (Diabetes).");
    if (conditions === 2) recs.diet.push("Reduce salt (<1.5g/day).");
    if (conditions === 3) recs.diet.push("Take iron supplements with Vit C.");
    if (conditions === 4) { recs.diet.push("Ensure adequate iodine."); recs.foods.push("Eggs", "Dairy"); }
    if (conditions === 5) { recs.lifestyle.push("Rest on left side."); recs.diet.push("High protein intake."); }
    if (conditions === 6) recs.diet.push("Increase calories +600kcal/day.");
    if (conditions === 7) { recs.diet.push("Small frequent meals."); recs.foods.push("Ginger Tea", "Crackers"); }

    return recs;
}

// --- UI INTERACTION ---

document.addEventListener('DOMContentLoaded', () => {
    // Render Doctors
    const docList = document.getElementById('doctorList');
    DOCTORS.forEach(doc => {
        const div = document.createElement('div');
        div.className = 'doctor-card';
        div.style.cssText = 'display:flex; align-items:center; gap:10px; padding:10px; border:1px solid #eee; border-radius:8px; margin-bottom:10px; cursor:pointer; transition:background 0.2s;';
        div.innerHTML = `
            <div style="width:40px; height:40px; background:#ddd; border-radius:50%;"></div>
            <div>
                <div style="font-weight:bold; font-size:0.9rem;">${doc.name}</div>
                <div style="font-size:0.75rem; color:#666;">${doc.specialty}</div>
            </div>
            <div style="margin-left:auto; font-size:0.75rem; color:${doc.available ? 'green' : 'red'};">${doc.available ? 'Available' : 'Busy'}</div>
        `;
        div.onclick = () => alert(`Booking request sent for ${doc.name}.`);
        div.onmouseover = () => div.style.background = '#f9f9f9';
        div.onmouseout = () => div.style.background = 'white';
        docList.appendChild(div);
    });

    // Init Chart
    const ctx = document.getElementById('featureChart').getContext('2d');
    new Chart(ctx, {
        type: 'bar',
        data: {
            labels: ['Hb', 'Weight', 'Age', 'Cond', 'Trim'],
            datasets: [{
                label: 'Impact Factor',
                data: [0.85, 0.65, 0.45, 0.70, 0.30],
                backgroundColor: [
                    'rgba(255, 99, 132, 0.5)',
                    'rgba(54, 162, 235, 0.5)',
                    'rgba(255, 206, 86, 0.5)',
                    'rgba(75, 192, 192, 0.5)',
                    'rgba(153, 102, 255, 0.5)'
                ],
                borderRadius: 5
            }]
        },
        options: {
            responsive: true,
            plugins: { legend: { display: false } },
            scales: { y: { display: false }, x: { grid: { display: false } } }
        }
    });

    // Handle Form Submit
    document.getElementById('healthForm').addEventListener('submit', (e) => {
        e.preventDefault();
        
        const name = document.getElementById('name').value;
        const input = {
            age: parseFloat(document.getElementById('age').value),
            weight: parseFloat(document.getElementById('weight').value),
            hemoglobin: parseFloat(document.getElementById('hemoglobin').value),
            trimester: parseInt(document.getElementById('trimester').value),
            conditions: parseInt(document.getElementById('conditions').value)
        };

        const nutritionPred = predictNutritionKNN(input);
        const riskPred = predictRiskNB(input);
        const bmi = (input.weight / (1.65 * 1.65)).toFixed(1);
        const recs = getRecommendations(nutritionPred, riskPred.class, input.conditions);

        // Update UI
        document.getElementById('resultsSection').style.display = 'block';
        
        const nutEl = document.getElementById('nutritionValue');
        nutEl.innerText = nutritionPred;
        updateCardClass(document.getElementById('nutritionCard'), nutritionPred);

        const riskEl = document.getElementById('riskValue');
        riskEl.innerText = riskPred.class;
        updateCardClass(document.getElementById('riskCard'), riskPred.class);

        document.getElementById('bmiValue').innerText = bmi;

        // Recommendations
        const recContent = document.getElementById('recommendationsContent');
        recContent.innerHTML = `
            <div class="rec-section">
                <h4>Dietary Advice</h4>
                <ul class="rec-list">${recs.diet.map(r => `<li>${r}</li>`).join('')}</ul>
            </div>
            <div class="rec-section">
                <h4>Lifestyle & Precautions</h4>
                <ul class="rec-list">${recs.lifestyle.concat(recs.precautions).map(r => `<li>${r}</li>`).join('')}</ul>
            </div>
             <div class="rec-section">
                <h4>Recommended Foods</h4>
                <p>${recs.foods.join(', ')}</p>
            </div>
        `;

        // Prepare Download
        const report = { patient: name, date: new Date(), input, analysis: { nutrition: nutritionPred, risk: riskPred.class, bmi }, recommendations: recs };
        document.getElementById('downloadBtn').onclick = () => {
            const blob = new Blob([JSON.stringify(report, null, 2)], {type : 'application/json'});
            const url = URL.createObjectURL(blob);
            const a = document.createElement('a');
            a.href = url;
            a.download = `NutriSafe_Report_${name.replace(/\s+/g, '_')}.json`;
            a.click();
        };

        // Smooth scroll
        document.getElementById('resultsSection').scrollIntoView({ behavior: 'smooth' });
    });
});

function updateCardClass(card, value) {
    card.classList.remove('success', 'warning', 'danger');
    if (value === 'Good' || value === 'Low') card.classList.add('success');
    else if (value === 'Moderate' || value === 'Medium') card.classList.add('warning');
    else card.classList.add('danger');
}
