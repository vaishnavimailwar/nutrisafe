export interface HealthRecord {
  id: number;
  age: number;        // years
  weight: number;     // kg
  hemoglobin: number; // g/dL
  trimester: number;  // 1, 2, 3
  conditions: number; // 0: None, 1: Gestational Diabetes, 2: Hypertension, 3: Anemia, 4: Thyroid, 5: Preeclampsia, 6: Multiple Gestation, 7: Hyperemesis
  nutrition: string;  // "Good", "Moderate", "Poor"
  risk: string;       // "Low", "Medium", "High"
}

// Synthetic dataset of 50 records designed to show clear patterns
export const DATASET: HealthRecord[] = [
  // HEALTHY / LOW RISK CLUSTER (Young, Good Weight, High Hb, No Conditions)
  { id: 1, age: 24, weight: 60, hemoglobin: 13.5, trimester: 1, conditions: 0, nutrition: "Good", risk: "Low" },
  { id: 2, age: 26, weight: 62, hemoglobin: 12.8, trimester: 1, conditions: 0, nutrition: "Good", risk: "Low" },
  { id: 3, age: 22, weight: 58, hemoglobin: 13.0, trimester: 2, conditions: 0, nutrition: "Good", risk: "Low" },
  { id: 4, age: 28, weight: 65, hemoglobin: 12.5, trimester: 2, conditions: 0, nutrition: "Good", risk: "Low" },
  { id: 5, age: 25, weight: 61, hemoglobin: 13.2, trimester: 3, conditions: 0, nutrition: "Good", risk: "Low" },
  { id: 6, age: 23, weight: 59, hemoglobin: 12.9, trimester: 1, conditions: 0, nutrition: "Good", risk: "Low" },
  { id: 7, age: 27, weight: 64, hemoglobin: 12.6, trimester: 2, conditions: 0, nutrition: "Good", risk: "Low" },
  { id: 8, age: 29, weight: 66, hemoglobin: 13.1, trimester: 3, conditions: 0, nutrition: "Good", risk: "Low" },
  { id: 9, age: 21, weight: 57, hemoglobin: 13.4, trimester: 1, conditions: 0, nutrition: "Good", risk: "Low" },
  { id: 10, age: 30, weight: 68, hemoglobin: 12.7, trimester: 2, conditions: 0, nutrition: "Good", risk: "Low" },
  
  // MODERATE NUTRITION / MEDIUM RISK (Slightly older, underweight/overweight, borderline Hb)
  { id: 11, age: 32, weight: 80, hemoglobin: 11.5, trimester: 1, conditions: 0, nutrition: "Moderate", risk: "Medium" },
  { id: 12, age: 34, weight: 82, hemoglobin: 11.2, trimester: 2, conditions: 1, nutrition: "Moderate", risk: "Medium" },
  { id: 13, age: 19, weight: 50, hemoglobin: 11.8, trimester: 3, conditions: 0, nutrition: "Moderate", risk: "Medium" },
  { id: 14, age: 31, weight: 78, hemoglobin: 11.4, trimester: 1, conditions: 0, nutrition: "Moderate", risk: "Medium" },
  { id: 15, age: 33, weight: 85, hemoglobin: 11.0, trimester: 2, conditions: 2, nutrition: "Moderate", risk: "Medium" },
  { id: 16, age: 35, weight: 88, hemoglobin: 10.9, trimester: 3, conditions: 1, nutrition: "Moderate", risk: "High" },
  { id: 17, age: 20, weight: 48, hemoglobin: 11.6, trimester: 1, conditions: 3, nutrition: "Poor", risk: "Medium" },
  { id: 18, age: 36, weight: 90, hemoglobin: 11.3, trimester: 2, conditions: 2, nutrition: "Moderate", risk: "High" },
  { id: 19, age: 29, weight: 75, hemoglobin: 11.1, trimester: 3, conditions: 0, nutrition: "Moderate", risk: "Medium" },
  { id: 20, age: 30, weight: 76, hemoglobin: 11.7, trimester: 1, conditions: 0, nutrition: "Moderate", risk: "Medium" },

  // POOR NUTRITION / HIGH RISK (Older/Very Young, Low Hb, Conditions Present)
  { id: 21, age: 38, weight: 95, hemoglobin: 9.5, trimester: 1, conditions: 1, nutrition: "Poor", risk: "High" },
  { id: 22, age: 40, weight: 92, hemoglobin: 9.2, trimester: 2, conditions: 2, nutrition: "Poor", risk: "High" },
  { id: 23, age: 42, weight: 98, hemoglobin: 8.8, trimester: 3, conditions: 1, nutrition: "Poor", risk: "High" },
  { id: 24, age: 17, weight: 45, hemoglobin: 9.8, trimester: 1, conditions: 3, nutrition: "Poor", risk: "High" },
  { id: 25, age: 39, weight: 88, hemoglobin: 9.4, trimester: 2, conditions: 1, nutrition: "Poor", risk: "High" },
  { id: 26, age: 41, weight: 94, hemoglobin: 9.0, trimester: 3, conditions: 2, nutrition: "Poor", risk: "High" },
  { id: 27, age: 18, weight: 46, hemoglobin: 9.6, trimester: 1, conditions: 3, nutrition: "Poor", risk: "High" },
  { id: 28, age: 37, weight: 85, hemoglobin: 10.0, trimester: 2, conditions: 1, nutrition: "Poor", risk: "High" },
  { id: 29, age: 43, weight: 91, hemoglobin: 8.5, trimester: 3, conditions: 2, nutrition: "Poor", risk: "High" },
  { id: 30, age: 16, weight: 44, hemoglobin: 9.1, trimester: 1, conditions: 3, nutrition: "Poor", risk: "High" },

  // NEW CONDITIONS (Thyroid, Preeclampsia, Multiple Gestation)
  { id: 51, age: 28, weight: 70, hemoglobin: 12.0, trimester: 2, conditions: 4, nutrition: "Moderate", risk: "Medium" }, // Thyroid
  { id: 52, age: 35, weight: 88, hemoglobin: 11.0, trimester: 3, conditions: 5, nutrition: "Poor", risk: "High" }, // Preeclampsia
  { id: 53, age: 30, weight: 80, hemoglobin: 10.5, trimester: 3, conditions: 6, nutrition: "Moderate", risk: "High" }, // Twins
  { id: 54, age: 24, weight: 54, hemoglobin: 11.8, trimester: 1, conditions: 7, nutrition: "Poor", risk: "Medium" }, // Hyperemesis
  { id: 55, age: 29, weight: 72, hemoglobin: 12.2, trimester: 2, conditions: 4, nutrition: "Good", risk: "Low" }, // Thyroid Controlled
  
  // MORE VARIED CASES
  { id: 56, age: 31, weight: 66, hemoglobin: 11.2, trimester: 1, conditions: 0, nutrition: "Moderate", risk: "Low" },
  { id: 57, age: 33, weight: 82, hemoglobin: 10.8, trimester: 3, conditions: 2, nutrition: "Moderate", risk: "High" },
  { id: 58, age: 20, weight: 50, hemoglobin: 10.0, trimester: 1, conditions: 3, nutrition: "Poor", risk: "Medium" },
  { id: 59, age: 36, weight: 90, hemoglobin: 11.5, trimester: 2, conditions: 6, nutrition: "Moderate", risk: "High" },
  { id: 60, age: 40, weight: 95, hemoglobin: 9.8, trimester: 3, conditions: 5, nutrition: "Poor", risk: "High" },

  // MIXED CASES
  { id: 31, age: 28, weight: 70, hemoglobin: 12.0, trimester: 1, conditions: 0, nutrition: "Good", risk: "Low" },
  { id: 32, age: 27, weight: 55, hemoglobin: 10.5, trimester: 2, conditions: 3, nutrition: "Moderate", risk: "Medium" },
  { id: 33, age: 35, weight: 72, hemoglobin: 11.9, trimester: 3, conditions: 0, nutrition: "Moderate", risk: "Medium" },
  { id: 34, age: 26, weight: 85, hemoglobin: 12.2, trimester: 1, conditions: 0, nutrition: "Moderate", risk: "Low" },
  { id: 35, age: 31, weight: 60, hemoglobin: 10.2, trimester: 2, conditions: 3, nutrition: "Poor", risk: "Medium" },
  { id: 36, age: 29, weight: 68, hemoglobin: 11.5, trimester: 3, conditions: 0, nutrition: "Good", risk: "Low" },
  { id: 37, age: 33, weight: 78, hemoglobin: 10.8, trimester: 1, conditions: 1, nutrition: "Moderate", risk: "Medium" },
  { id: 38, age: 25, weight: 52, hemoglobin: 11.0, trimester: 2, conditions: 0, nutrition: "Moderate", risk: "Low" },
  { id: 39, age: 30, weight: 82, hemoglobin: 12.5, trimester: 3, conditions: 1, nutrition: "Moderate", risk: "Medium" },
  { id: 40, age: 22, weight: 56, hemoglobin: 10.5, trimester: 1, conditions: 3, nutrition: "Poor", risk: "Medium" },

  // ADDITIONAL DATA TO REACH 50
  { id: 41, age: 24, weight: 63, hemoglobin: 13.2, trimester: 2, conditions: 0, nutrition: "Good", risk: "Low" },
  { id: 42, age: 26, weight: 64, hemoglobin: 12.9, trimester: 3, conditions: 0, nutrition: "Good", risk: "Low" },
  { id: 43, age: 32, weight: 81, hemoglobin: 11.3, trimester: 1, conditions: 0, nutrition: "Moderate", risk: "Medium" },
  { id: 44, age: 38, weight: 93, hemoglobin: 9.3, trimester: 2, conditions: 1, nutrition: "Poor", risk: "High" },
  { id: 45, age: 19, weight: 49, hemoglobin: 11.5, trimester: 3, conditions: 0, nutrition: "Moderate", risk: "Medium" },
  { id: 46, age: 28, weight: 67, hemoglobin: 12.8, trimester: 1, conditions: 0, nutrition: "Good", risk: "Low" },
  { id: 47, age: 34, weight: 86, hemoglobin: 10.7, trimester: 2, conditions: 2, nutrition: "Moderate", risk: "High" },
  { id: 48, age: 41, weight: 96, hemoglobin: 8.9, trimester: 3, conditions: 1, nutrition: "Poor", risk: "High" },
  { id: 49, age: 23, weight: 58, hemoglobin: 13.0, trimester: 1, conditions: 0, nutrition: "Good", risk: "Low" },
  { id: 50, age: 36, weight: 89, hemoglobin: 11.0, trimester: 2, conditions: 2, nutrition: "Moderate", risk: "High" },
  
  // FILLER DATA TO REACH ~70
  { id: 61, age: 27, weight: 62, hemoglobin: 13.1, trimester: 1, conditions: 0, nutrition: "Good", risk: "Low" },
  { id: 62, age: 29, weight: 75, hemoglobin: 11.9, trimester: 2, conditions: 4, nutrition: "Moderate", risk: "Medium" },
  { id: 63, age: 34, weight: 80, hemoglobin: 10.2, trimester: 3, conditions: 3, nutrition: "Poor", risk: "High" },
  { id: 64, age: 22, weight: 58, hemoglobin: 12.4, trimester: 1, conditions: 0, nutrition: "Good", risk: "Low" },
  { id: 65, age: 38, weight: 87, hemoglobin: 9.9, trimester: 2, conditions: 5, nutrition: "Poor", risk: "High" },
  { id: 66, age: 31, weight: 69, hemoglobin: 12.3, trimester: 3, conditions: 0, nutrition: "Good", risk: "Low" },
  { id: 67, age: 25, weight: 55, hemoglobin: 11.2, trimester: 1, conditions: 7, nutrition: "Poor", risk: "Medium" },
  { id: 68, age: 39, weight: 92, hemoglobin: 9.1, trimester: 2, conditions: 2, nutrition: "Poor", risk: "High" },
  { id: 69, age: 26, weight: 65, hemoglobin: 12.7, trimester: 3, conditions: 0, nutrition: "Good", risk: "Low" },
  { id: 70, age: 32, weight: 78, hemoglobin: 11.1, trimester: 1, conditions: 4, nutrition: "Moderate", risk: "Medium" }
];

export const CONDITION_LABELS = {
  0: "None",
  1: "Gestational Diabetes",
  2: "Hypertension",
  3: "Anemia",
  4: "Thyroid Disorders",
  5: "Preeclampsia Risk",
  6: "Multiple Gestation (Twins+)",
  7: "Hyperemesis Gravidarum"
};

export const DOCTORS = [
  {
    id: 1,
    name: "Dr. Sarah Jenkins",
    specialty: "Obstetrician & Gynecologist",
    hospital: "City Maternal Hospital",
    image: "female_doctor_1.png", // Placeholder, mapped in component
    available: true
  },
  {
    id: 2,
    name: "Dr. Michael Chen",
    specialty: "Maternal Nutritionist",
    hospital: "Wellness Clinic",
    image: "male_doctor.png", // Placeholder
    available: true
  },
  {
    id: 3,
    name: "Dr. Elena Rodriguez",
    specialty: "High-Risk Pregnancy Specialist",
    hospital: "General Hospital",
    image: "female_doctor_2.png", // Placeholder
    available: false
  }
];
