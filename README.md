<div align="center">

# 🤰 NutriSAFE Mother

### Predicting Maternal Health Risks Early — Where Access to Care is Hardest

*A lightweight, browser-based machine learning system for early detection of pregnancy risks in underserved and rural communities*

[![Python](https://img.shields.io/badge/Python-3776AB?style=flat&logo=python&logoColor=white)](https://www.python.org/)
[![Machine Learning](https://img.shields.io/badge/Machine%20Learning-KNN%20%7C%20Naive%20Bayes-orange?style=flat)](#)
[![Scikit-learn](https://img.shields.io/badge/scikit--learn-F7931E?style=flat&logo=scikit-learn&logoColor=white)](https://scikit-learn.org/)
[![Web App](https://img.shields.io/badge/Platform-Browser--Based-4CAF50?style=flat)](#)
[![Rural Healthcare](https://img.shields.io/badge/Focus-Rural%20Healthcare-blueviolet?style=flat)](#)

</div>

---

## 📌 Overview

In many parts of India, expectant mothers — especially in rural areas — face pregnancy without access to regular checkups, trained staff, or warning signs they know to look for. Risks that could be caught early often go unnoticed until they become serious.

**NutriSAFE Mother** is a machine-learning-powered web tool that predicts maternal health risk levels (**Low / Medium / High**) using simple, measurable parameters — age, weight, hemoglobin level, and basic nutrition data. Built to run entirely in the browser with minimal setup, it's designed for real use by pregnant women, ASHA workers, and local health staff, not just clinicians.

> *Small ML systems, applied thoughtfully, can close real gaps in maternal care.*

---

## 🎯 Problem Statement

- Routine prenatal checkups are inaccessible for many rural and underserved women
- Warning signs of pregnancy complications often go unnoticed without regular monitoring
- Existing diet/health tools rely on rigid, one-size-fits-all rules that don't adapt to individual health data
- There's a gap in tools that combine **risk prediction** with **personalized nutrition guidance** for pregnancy specifically

---

## ✨ Key Features

| Feature | Description |
|---|---|
| 🧠 **Dual ML Classification** | Uses both **KNN** (similarity-based) and **Naive Bayes** (probability-based) for reliable risk classification |
| 🚦 **3-Tier Risk Output** | Classifies maternal health into **Low**, **Medium**, or **High** risk |
| 📋 **Simple Input Form** | Just age, weight, height, hemoglobin level, trimester & basic nutrition data |
| ⚡ **Client-Side Processing** | Runs predictions directly in-browser — fast, works on low-end devices, low internet dependency |
| 🥗 **Personalized Recommendations** | Generates dietary, lifestyle & food suggestions based on predicted risk level |
| 🎨 **Color-Coded Results** | Clear visual + text output understandable without medical/technical background |
| 👩‍⚕️ **Doctor Consultation Module** | Connect with available gynecologists for booking & messaging directly from the app |
| 🌾 **Built for Rural Accessibility** | No special hardware, minimal data, designed for ASHA workers & low-resource settings |

---

## 🏗 System Architecture

```
                    ┌─────────────────────┐
                    │  Input Collection    │
                    │  (Age, Weight, Hb,   │
                    │  Trimester, etc.)    │
                    └──────────┬───────────┘
                               ▼
                    ┌─────────────────────┐
                    │ Data Preprocessing  │
                    │ (Normalize, Encode) │
                    └──────────┬───────────┘
                               ▼
                    ┌─────────────────────┐
                    │  ML Classification   │
                    │   KNN + Naive Bayes  │
                    └──────────┬───────────┘
                               ▼
                    ┌─────────────────────┐
                    │  Risk Prediction &   │
                    │   Interpretation     │
                    └──────────┬───────────┘
                               ▼
                    ┌─────────────────────┐
                    │ Result Visualization │
                    │  (Color-coded UI)    │
                    └──────────┬───────────┘
                               ▼
                    ┌─────────────────────┐
                    │   Recommendation     │
                    │  Generation Module    │
                    └─────────────────────┘
```

---

## 🧮 Algorithms Used

### 1️⃣ K-Nearest Neighbors (KNN)
- Classifies risk by comparing a new case against the most similar past records
- Uses **Euclidean Distance** to find the `k` nearest neighbors
- Final risk level = majority class among nearest neighbors

### 2️⃣ Naive Bayes
- Classifies risk using probability theory (Bayes' Theorem)
- Calculates prior + likelihood probabilities per risk class
- Final risk level = class with the **maximum posterior probability**

| Formula | Expression |
|---|---|
| Euclidean Distance | `D = √((x₂-x₁)² + (y₂-y₁)²)` |
| Bayes' Theorem | `P(C\|X) = [P(X\|C) · P(C)] / P(X)` |
| MAP Classification | `Ĉ = argmax [P(C) · Π P(Xᵢ\|C)]` |
| Gaussian Likelihood | `P(Xᵢ\|C) = (1/√(2πσ²)) · exp(-(Xᵢ-μ)²/2σ²)` |

---

## 📊 Input Parameters

| Parameter | Typical Range |
|---|---|
| Age | 18 – 38 years |
| Weight | 45 – 95 kg |
| Hemoglobin Level | 9.0 – 14.5 g/dL |
| Trimester | 1 – 3 |

*(Reference ranges based on typical maternal healthcare distributions)*

---

## 🖥️ How It Works

1. **Enter patient details** — name, age, weight, hemoglobin level, trimester, medical conditions
2. **Get instant analysis** — system normalizes input and runs it through KNN + Naive Bayes
3. **View risk classification** — color-coded Low / Medium / High risk badge with BMI index & risk distribution
4. **Receive recommendations** — tailored across Dietary, Lifestyle, and Food tabs (e.g., regular exercise, TSH monitoring, recommended foods like eggs, whole grains, fish)
5. **Book a consultation** — connect with available gynecologists directly if risk level warrants medical attention

---

## 🌍 Social Impact

- 👩‍⚕️ **Supports ASHA workers** with faster, data-backed referral decisions in the field
- 🏘️ **Built for rural India** — no expensive equipment, runs on data already collected at local checkups
- 🤝 **Augments, not replaces, medical staff** — designed for transparency and trust in clinical decision support
- 🌐 **Globally relevant** — applicable anywhere maternal healthcare access is limited, not just India

---

## 🚀 Future Scope

- [ ] 📱 Dedicated mobile application
- [ ] 🧬 Advanced ML models trained on larger, clinically validated datasets
- [ ] ⌚ Live wearable/fitness tracker integration for continuous monitoring
- [ ] 🌐 Multi-language support to reduce communication barriers
- [ ] ☁️ Secure cloud storage for long-term maternal health history tracking
- [ ] 🏥 Clinical partnerships for real-world validation and refinement

---

## 📚 References

This work builds on research in AI-driven nutrition systems, maternal health prediction models, and rule-based vs. ML-based diet recommendation systems. Full citations available in the accompanying research paper.

---

## 🙏 Acknowledgment

This research was carried out at **Poojya Doddappa Appa College of Engineering, Kalaburagi – 585102, India**, whose facilities and support made this work possible.

---

## 👩‍💻 Author

**Vaishnavi Mailwar**
Final Year, B.E. — Computer Science & Engineering
Poojya Doddappa Appa College of Engineering, Kalaburagi (VTU)

[![GitHub](https://img.shields.io/badge/GitHub-100000?style=flat&logo=github&logoColor=white)](https://github.com/vaishnavimailwar)
[![LinkedIn](https://img.shields.io/badge/LinkedIn-0077B5?style=flat&logo=linkedin&logoColor=white)](https://www.linkedin.com/in/vaishnavi-mailwar-333862331)

---
