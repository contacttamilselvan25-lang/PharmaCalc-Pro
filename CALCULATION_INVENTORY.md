# CALCULATION_INVENTORY.md — PharmaCalc Pro

**Total Catalogued Calculations:** 230 across Categories A–T  
**Curriculum Alignment:** PCI B.Pharm 2014 (CBCS), PCI B.Pharm NEP 2020, TNMGRMU, GPAT  
**Traceability:** Every entry maps to one or more verified sources in [REFERENCE_DATABASE.md](REFERENCE_DATABASE.md).  
**Implementation Status Legend:** `Planned` (Inventoried & sourced) → `Implemented & Tested` (only marked once formula, UI, and Vitest unit tests pass).

---

## Category Summary (A–T)

| Code | Category | Count | Primary B.Pharm Semesters | Primary Tracks |
| :---: | :--- | :---: | :--- | :--- |
| **A** | General Pharmaceutical Calculations | 16 | Sem 1, Sem 2 | Essential, Practice, GPAT |
| **B** | Physical Pharmaceutics | 22 | Sem 3, Sem 4 | Essential, Lab, GPAT |
| **C** | Formulation & Pharmaceutics | 14 | Sem 1, Sem 3, Sem 5 | Essential, Lab, Industrial |
| **D** | Pharmaceutical Analysis | 18 | Sem 1, Sem 4 | Essential, Lab, QC, GPAT |
| **E** | Instrumental Methods of Analysis | 14 | Sem 7 | Lab, QC, Research, GPAT |
| **F** | Biopharmaceutics & Pharmacokinetics | 24 | Sem 6 | Essential, Clinical, GPAT, Research |
| **G** | Pharmacology | 10 | Sem 4, Sem 5, Sem 6 | Essential, GPAT, Clinical |
| **H** | Experimental Pharmacology | 8 | Sem 4, Sem 5, Sem 6 | Lab, Research |
| **I** | Pharmacognosy | 10 | Sem 4, Sem 5 | Lab, GPAT, QC |
| **J** | Pharmaceutical Microbiology | 10 | Sem 3 | Lab, Industrial, GPAT |
| **K** | Industrial Pharmacy | 12 | Sem 5, Sem 7 | Industrial, Lab, GPAT |
| **L** | Pharmaceutical Quality Assurance | 10 | Sem 6 | QC, Industrial, Regulatory |
| **M** | Biostatistics | 12 | Sem 8 | Essential, Research, GPAT |
| **N** | Research Methodology | 6 | Sem 8 | Research |
| **O** | Pharmacy Practice | 8 | Sem 7 | Practice, Clinical |
| **P** | Clinical Pharmacy | 8 | Sem 7, Sem 8 | Clinical, Practice |
| **Q** | Pharmaceutical Engineering | 10 | Sem 3 | Essential, Industrial, GPAT |
| **R** | Advanced Drug Delivery Systems | 6 | Sem 7 | Advanced, Research, GPAT |
| **S** | Pharmaceutical Manufacturing | 6 | Sem 5, Sem 7 | Industrial, Manufacturing |
| **T** | Pharmaceutical R&D | 6 | Sem 7, Sem 8 | Research, Formulation Dev |
| | **TOTAL** | **230** | | |

---

## A. General Pharmaceutical Calculations (16)

| ID | Calculation Name | Subject | Sem | Track | Difficulty | Ref IDs | Status |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| `CALC-A01` | Percentage Weight-in-Weight (% w/w) | Pharmaceutics I | 1 | Essential / Lab | Beginner | `REF-ANSEL`, `REF-IP` | Planned |
| `CALC-A02` | Percentage Weight-in-Volume (% w/v) | Pharmaceutics I | 1 | Essential / Lab | Beginner | `REF-ANSEL`, `REF-IP` | Planned |
| `CALC-A03` | Percentage Volume-in-Volume (% v/v) | Pharmaceutics I | 1 | Essential / Lab | Beginner | `REF-ANSEL`, `REF-IP` | Planned |
| `CALC-A04` | Ratio Strength to Percentage Strength | Pharmaceutics I | 1 | Essential / GPAT | Beginner | `REF-ANSEL` | Planned |
| `CALC-A05` | Parts Per Million (ppm) & ppb Strength | Pharmaceutics I | 1 | Essential / Lab | Beginner | `REF-ANSEL` | Planned |
| `CALC-A06` | Stock Solution Dilution ($C_1V_1 = C_2V_2$) | Pharmaceutics I | 1 | Essential / Lab | Beginner | `REF-ANSEL`, `REF-VOGEL` | Planned |
| `CALC-A07` | Serial Dilution Factor & Final Concentration | Pharmaceutics I | 1 | Lab | Beginner | `REF-ANSEL`, `REF-HUGO` | Planned |
| `CALC-A08` | Alligation Medial (Weighted Average Strength) | Pharmaceutics I | 1 | Essential / GPAT | Beginner | `REF-ANSEL` | Planned |
| `CALC-A09` | Alligation Alternate (Mixing Two Strengths) | Pharmaceutics I | 1 | Essential / GPAT | Intermediate | `REF-ANSEL` | Planned |
| `CALC-A10` | Specific Gravity, Weight & Volume Interconversion | Pharmaceutics I | 1 | Essential | Beginner | `REF-ANSEL`, `REF-REMINGTON` | Planned |
| `CALC-A11` | Proof Spirit & Proof Strength (Alcohol Dilution) | Pharmaceutics I | 1 | Essential / GPAT | Intermediate | `REF-ANSEL`, `REF-IP` | Planned |
| `CALC-A12` | Enlarging & Reducing Master Formulas (Factor Method) | Pharmaceutics I | 1 | Essential / Practice | Beginner | `REF-ANSEL` | Planned |
| `CALC-A13` | Aliquot Method of Weighing (Small Quantities) | Pharmaceutics I | 1 | Essential / Lab | Intermediate | `REF-ANSEL` | Planned |
| `CALC-A14` | Aliquot Method of Measuring Liquids | Pharmaceutics I | 1 | Lab | Intermediate | `REF-ANSEL` | Planned |
| `CALC-A15` | Percentage Error of Balance / Measurement | Pharmaceutics I | 1 | Lab / Essential | Beginner | `REF-ANSEL`, `REF-VOGEL` | Planned |
| `CALC-A16` | Milliequivalents (mEq) & Millimoles (mmol) | Pharmaceutics I | 1 | Essential / Clinical | Intermediate | `REF-ANSEL`, `REF-REMINGTON` | Planned |

---

## B. Physical Pharmaceutics (22)

| ID | Calculation Name | Subject | Sem | Track | Difficulty | Ref IDs | Status |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| `CALC-B01` | Henderson-Hasselbalch Equation (Weak Acid pH & % Ionization) | Physical Pharmaceutics I | 3 | Essential / GPAT | Intermediate | `REF-MARTIN` | Planned |
| `CALC-B02` | Henderson-Hasselbalch Equation (Weak Base pH & % Ionization) | Physical Pharmaceutics I | 3 | Essential / GPAT | Intermediate | `REF-MARTIN` | Planned |
| `CALC-B03` | Buffer Capacity (Van Slyke Equation) | Physical Pharmaceutics I | 3 | Essential / GPAT | Intermediate | `REF-MARTIN` | Planned |
| `CALC-B04` | Isotonicity — Sodium Chloride Equivalent ($E$-value) Method | Physical Pharmaceutics I | 3 | Essential / Lab / GPAT | Intermediate | `REF-ANSEL`, `REF-MARTIN` | Planned |
| `CALC-B05` | Isotonicity — Freezing Point Depression ($\Delta T_f$) Method | Physical Pharmaceutics I | 3 | Essential / Lab / GPAT | Intermediate | `REF-ANSEL`, `REF-MARTIN` | Planned |
| `CALC-B06` | Isotonicity — White-Vincent Method | Physical Pharmaceutics I | 3 | Essential / GPAT | Intermediate | `REF-ANSEL`, `REF-MARTIN` | Planned |
| `CALC-B07` | Isotonicity — Sprowls Method | Physical Pharmaceutics I | 3 | Essential | Intermediate | `REF-ANSEL`, `REF-MARTIN` | Planned |
| `CALC-B08` | Osmolarity & Osmolality (mOsm/L, mOsm/kg) | Physical Pharmaceutics I | 3 | Essential / Clinical | Intermediate | `REF-ANSEL`, `REF-MARTIN` | Planned |
| `CALC-B09` | pH-Solubility Profile ($S = S_0(1 + 10^{pH - pK_a})$ / Weak Base) | Physical Pharmaceutics I | 3 | Advanced / GPAT | Advanced | `REF-MARTIN` | Planned |
| `CALC-B10` | Partition Coefficient ($K_{o/w}$ & $\log P$) | Physical Pharmaceutics I | 3 | Essential / Lab | Beginner | `REF-MARTIN` | Planned |
| `CALC-B11` | Distribution Coefficient ($\log D$) at Given pH | Physical Pharmaceutics I | 3 | Advanced | Advanced | `REF-MARTIN` | Planned |
| `CALC-B12` | Surface Tension — Capillary Rise Method | Physical Pharmaceutics I | 3 | Lab | Intermediate | `REF-MARTIN` | Planned |
| `CALC-B13` | Surface Tension — Drop Weight / Drop Number (Stalagmometer) | Physical Pharmaceutics I | 3 | Lab | Beginner | `REF-MARTIN` | Planned |
| `CALC-B14` | HLB Value — Griffin's Method (Non-ionic Surfactants) | Physical Pharmaceutics I | 3 | Essential / GPAT | Beginner | `REF-MARTIN`, `REF-AULTON` | Planned |
| `CALC-B15` | Required HLB for Blended Emulsifier System | Physical Pharmaceutics I | 3 | Essential / Lab / GPAT | Intermediate | `REF-MARTIN`, `REF-AULTON` | Planned |
| `CALC-B16` | Ostwald Viscometer Relative & Dynamic Viscosity | Physical Pharmaceutics II | 4 | Lab | Beginner | `REF-MARTIN` | Planned |
| `CALC-B17` | Stokes' Law — Sedimentation Velocity | Physical Pharmaceutics II | 4 | Essential / GPAT | Intermediate | `REF-MARTIN`, `REF-AULTON` | Planned |
| `CALC-B18` | Sedimentation Volume ($F$) & Degree of Flocculation ($\beta$) | Physical Pharmaceutics II | 4 | Lab / GPAT | Beginner | `REF-MARTIN` | Planned |
| `CALC-B19` | Zero-Order Reaction Rate Constant & Shelf-Life ($t_{90}, t_{50}$) | Physical Pharmaceutics II | 4 | Essential / GPAT | Beginner | `REF-MARTIN` | Planned |
| `CALC-B20` | First-Order Reaction Rate Constant & Shelf-Life ($t_{90}, t_{50}$) | Physical Pharmaceutics II | 4 | Essential / GPAT | Intermediate | `REF-MARTIN` | Planned |
| `CALC-B21` | Second-Order Reaction Rate Constant & Half-Life | Physical Pharmaceutics II | 4 | Advanced | Advanced | `REF-MARTIN` | Planned |
| `CALC-B22` | Arrhenius Equation (Activation Energy & Accelerated Shelf-Life) | Physical Pharmaceutics II | 4 | Advanced / GPAT | Advanced | `REF-MARTIN`, `REF-ICH-Q1A` | Planned |

---

## C. Formulation & Pharmaceutics (14)

| ID | Calculation Name | Subject | Sem | Track | Difficulty | Ref IDs | Status |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| `CALC-C01` | Bulk Density & Tapped Density | Physical Pharmaceutics II | 4 | Essential / Lab | Beginner | `REF-AULTON`, `REF-USP` | Planned |
| `CALC-C02` | Carr's Compressibility Index (%) | Physical Pharmaceutics II | 4 | Essential / Lab / GPAT | Beginner | `REF-AULTON`, `REF-USP` | Planned |
| `CALC-C03` | Hausner Ratio | Physical Pharmaceutics II | 4 | Essential / Lab / GPAT | Beginner | `REF-AULTON`, `REF-USP` | Planned |
| `CALC-C04` | Angle of Repose ($\theta = \tan^{-1}(h/r)$) | Physical Pharmaceutics II | 4 | Essential / Lab / GPAT | Beginner | `REF-AULTON`, `REF-USP` | Planned |
| `CALC-C05` | Porosity & Void Fraction (True vs Bulk Density) | Physical Pharmaceutics II | 4 | Essential / GPAT | Intermediate | `REF-MARTIN`, `REF-AULTON` | Planned |
| `CALC-C06` | Displacement Value Calculation for Suppositories | Pharmaceutics I | 1 | Essential / Lab / GPAT | Intermediate | `REF-ANSEL`, `REF-AULTON` | Planned |
| `CALC-C07` | Capsule Size & Fill Weight Capacity Estimation | Industrial Pharmacy I | 5 | Essential / Lab | Intermediate | `REF-LACHMAN`, `REF-AULTON` | Planned |
| `CALC-C08` | Noyes-Whitney Dissolution Rate | Physical Pharmaceutics I | 3 | Essential / GPAT | Intermediate | `REF-MARTIN`, `REF-AULTON` | Planned |
| `CALC-C09` | Fick's First Law of Diffusion (Steady-State Flux) | Physical Pharmaceutics I | 3 | Advanced | Intermediate | `REF-MARTIN` | Planned |
| `CALC-C10` | Freundlich Adsorption Isotherm | Physical Pharmaceutics I | 3 | Lab / Advanced | Intermediate | `REF-MARTIN` | Planned |
| `CALC-C11` | Langmuir Adsorption Isotherm | Physical Pharmaceutics I | 3 | Advanced | Intermediate | `REF-MARTIN` | Planned |
| `CALC-C12` | Particle Size — Mean Diameters ($d_{ln}, d_{vs}$ Sauter Mean) | Physical Pharmaceutics II | 4 | Lab / Advanced | Intermediate | `REF-MARTIN`, `REF-AULTON` | Planned |
| `CALC-C13` | Specific Surface Area ($S_w = 6 / (\rho \cdot d_{vs})$) | Physical Pharmaceutics II | 4 | Advanced | Intermediate | `REF-MARTIN` | Planned |
| `CALC-C14` | Creaming / Emulsion Phase Volume Ratio ($\phi$) | Physical Pharmaceutics II | 4 | Essential | Beginner | `REF-MARTIN`, `REF-AULTON` | Planned |

---

## D. Pharmaceutical Analysis (18)

| ID | Calculation Name | Subject | Sem | Track | Difficulty | Ref IDs | Status |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| `CALC-D01` | Molarity ($M$) & Solution Preparation Weight | Pharmaceutical Analysis I | 1 | Essential / Lab | Beginner | `REF-VOGEL`, `REF-BECKETT` | Planned |
| `CALC-D02` | Normality ($N$) & Equivalent Weight | Pharmaceutical Analysis I | 1 | Essential / Lab | Beginner | `REF-VOGEL`, `REF-BECKETT` | Planned |
| `CALC-D03` | Molality ($m$) & Mole Fraction ($\chi$) | Pharmaceutical Analysis I | 1 | Essential | Beginner | `REF-VOGEL`, `REF-MARTIN` | Planned |
| `CALC-D04` | Molarity ↔ Normality Interconversion | Pharmaceutical Analysis I | 1 | Essential | Beginner | `REF-VOGEL` | Planned |
| `CALC-D05` | Standardization of Titrant (Primary Standard Weight) | Pharmaceutical Analysis I | 1 | Lab | Intermediate | `REF-VOGEL`, `REF-IP` | Planned |
| `CALC-D06` | Direct Titration % Assay (with Blank Correction) | Pharmaceutical Analysis I | 1 | Essential / Lab / QC | Intermediate | `REF-BECKETT`, `REF-IP` | Planned |
| `CALC-D07` | Back Titration % Assay | Pharmaceutical Analysis I | 1 | Essential / Lab / GPAT | Intermediate | `REF-BECKETT`, `REF-VOGEL` | Planned |
| `CALC-D08` | Non-Aqueous Titration % Assay | Pharmaceutical Analysis I | 1 | Lab / GPAT | Intermediate | `REF-BECKETT`, `REF-IP` | Planned |
| `CALC-D09` | Complexometric (EDTA) Titration % Assay | Pharmaceutical Analysis I | 1 | Lab | Intermediate | `REF-VOGEL`, `REF-IP` | Planned |
| `CALC-D10` | Gravimetric Factor & % Purity | Pharmaceutical Analysis I | 1 | Lab | Intermediate | `REF-VOGEL` | Planned |
| `CALC-D11` | Limit Test — Chloride / Sulphate Standard Comparison | Pharmaceutical Analysis I | 1 | Lab | Beginner | `REF-IP`, `REF-BECKETT` | Planned |
| `CALC-D12` | Karl Fischer Moisture Content (% Water) | Pharmaceutical Analysis I | 1 | Lab / QC | Intermediate | `REF-VOGEL`, `REF-IP` | Planned |
| `CALC-D13` | Acid Value, Saponification Value & Iodine Value | Pharmaceutical Organic Chem II | 3 | Lab / QC | Intermediate | `REF-IP`, `REF-VOGEL` | Planned |
| `CALC-D14` | Diazotization (Nitrite) Titration % Assay | Pharmaceutical Analysis I | 1 | Lab | Intermediate | `REF-BECKETT`, `REF-IP` | Planned |
| `CALC-D15` | Redox (Permanganometry / Iodometry) % Assay | Pharmaceutical Analysis I | 1 | Lab | Intermediate | `REF-VOGEL`, `REF-IP` | Planned |
| `CALC-D16` | % Assay of Tablets (Average Weight Basis) | Pharmaceutical Analysis | 1 / 7 | Essential / QC | Intermediate | `REF-BECKETT`, `REF-IP` | Planned |
| `CALC-D17` | Moisture Correction on Anhydrous / Dried Basis | Pharmaceutical Analysis | 7 | QC / Lab | Intermediate | `REF-IP`, `REF-USP` | Planned |
| `CALC-D18` | Loss on Drying (LOD %) | Pharmaceutical Analysis | 1 / 7 | Lab / QC | Beginner | `REF-IP`, `REF-USP` | Planned |

---

## E. Instrumental Methods of Analysis (14)

| ID | Calculation Name | Subject | Sem | Track | Difficulty | Ref IDs | Status |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| `CALC-E01` | Beer-Lambert Law ($A = \varepsilon b c$) | Instrumental Analysis | 7 | Essential / Lab / GPAT | Beginner | `REF-BECKETT`, `REF-VOGEL` | Planned |
| `CALC-E02` | Absorbance ↔ % Transmittance Conversion ($A = 2 - \log_{10}(\%T)$) | Instrumental Analysis | 7 | Essential / GPAT | Beginner | `REF-BECKETT` | Planned |
| `CALC-E03` | Specific Absorbance $A(1\%, 1\text{ cm})$ Assay Calculation | Instrumental Analysis | 7 | Essential / QC / GPAT | Intermediate | `REF-BECKETT`, `REF-IP`, `REF-BP` | Planned |
| `CALC-E04` | Simultaneous Equation Method (Vierordt's Dual-Wavelength UV) | Instrumental Analysis | 7 | Lab / Advanced / GPAT | Advanced | `REF-BECKETT` | Planned |
| `CALC-E05` | Q-Absorbance Ratio Method (UV Two-Component Assay) | Instrumental Analysis | 7 | Lab / Advanced | Advanced | `REF-BECKETT` | Planned |
| `CALC-E06` | Standard Calibration Curve Unknown Concentration ($y = mx + c$) | Instrumental Analysis | 7 | Essential / Lab / Research | Beginner | `REF-VOGEL`, `REF-ICH-Q2` | Planned |
| `CALC-E07` | HPLC — Single Point External Standard % Assay | Instrumental Analysis | 7 | Essential / QC | Intermediate | `REF-USP`, `REF-IP` | Planned |
| `CALC-E08` | HPLC — Internal Standard Response Factor & Assay | Instrumental Analysis | 7 | QC / Advanced | Intermediate | `REF-USP`, `REF-VOGEL` | Planned |
| `CALC-E09` | Chromatographic Theoretical Plates ($N$) & HETP | Instrumental Analysis | 7 | Essential / QC / GPAT | Intermediate | `REF-USP`, `REF-IP` | Planned |
| `CALC-E10` | Chromatographic Resolution ($R_s$) | Instrumental Analysis | 7 | Essential / QC / GPAT | Intermediate | `REF-USP`, `REF-IP` | Planned |
| `CALC-E11` | USP Tailing Factor ($T$) / Asymmetry Factor ($A_s$) | Instrumental Analysis | 7 | QC | Beginner | `REF-USP`, `REF-IP` | Planned |
| `CALC-E12` | TLC Retention Factor ($R_f$) & Relative Retention ($R_{rel}$) | Instrumental Analysis | 7 | Lab | Beginner | `REF-BECKETT`, `REF-IP` | Planned |
| `CALC-E13` | ICH Q2(R2) — Limit of Detection (LOD) & Quantitation (LOQ) | Instrumental Analysis | 7 | QC / Research / GPAT | Intermediate | `REF-ICH-Q2`, `REF-USP` | Planned |
| `CALC-E14` | Specific Optical Rotation ($[\alpha]_\lambda^T$) & % Enantiomeric Purity | Instrumental Analysis | 7 | Lab / QC | Intermediate | `REF-IP`, `REF-BECKETT` | Planned |

---

## F. Biopharmaceutics & Pharmacokinetics (24)

| ID | Calculation Name | Subject | Sem | Track | Difficulty | Ref IDs | Status |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| `CALC-F01` | First-Order Elimination Rate Constant ($k_e$) from Two Concentrations | Biopharmaceutics & PK | 6 | Essential / GPAT | Beginner | `REF-SHARGEL` | Planned |
| `CALC-F02` | Biological / Elimination Half-Life ($t_{1/2} = 0.693 / k_e$) | Biopharmaceutics & PK | 6 | Essential / GPAT | Beginner | `REF-SHARGEL` | Planned |
| `CALC-F03` | Apparent Volume of Distribution ($V_d$) — IV Bolus | Biopharmaceutics & PK | 6 | Essential / GPAT | Beginner | `REF-SHARGEL` | Planned |
| `CALC-F04` | Total Systemic Clearance ($CL = k_e \cdot V_d = \text{Dose}/AUC$) | Biopharmaceutics & PK | 6 | Essential / GPAT | Beginner | `REF-SHARGEL` | Planned |
| `CALC-F05` | Plasma Concentration at Time $t$ (1-Compartment IV Bolus) | Biopharmaceutics & PK | 6 | Essential | Beginner | `REF-SHARGEL` | Planned |
| `CALC-F06` | Linear Trapezoidal $AUC_{0-t}$ & Extrapolated $AUC_{0-\infty}$ | Biopharmaceutics & PK | 6 | Essential / Research / GPAT | Intermediate | `REF-SHARGEL` | Planned |
| `CALC-F07` | Log-Linear Trapezoidal $AUC$ (Descending Phase) | Biopharmaceutics & PK | 6 | Advanced / Research | Advanced | `REF-SHARGEL` | Planned |
| `CALC-F08` | Constant-Rate IV Infusion — Concentration at Time $t$ & $C_{ss}$ | Biopharmaceutics & PK | 6 | Essential / Clinical / GPAT | Intermediate | `REF-SHARGEL` | Planned |
| `CALC-F09` | IV Loading Dose ($D_L = C_{ss} \cdot V_d$) & Maintenance Dose Rate | Biopharmaceutics & PK | 6 | Essential / Clinical / GPAT | Intermediate | `REF-SHARGEL` | Planned |
| `CALC-F10` | Multiple IV Bolus — $C_{max,ss}$, $C_{min,ss}$, $C_{avg,ss}$ & Accumulation Index ($R$) | Biopharmaceutics & PK | 6 | Advanced / Clinical / GPAT | Advanced | `REF-SHARGEL` | Planned |
| `CALC-F11` | Oral / Extravascular — $t_{max}$ & $C_{max}$ (1-Compartment) | Biopharmaceutics & PK | 6 | Essential / GPAT | Intermediate | `REF-SHARGEL` | Planned |
| `CALC-F12` | Oral 1-Compartment Concentration-Time Profile (Bateman Equation) | Biopharmaceutics & PK | 6 | Advanced | Advanced | `REF-SHARGEL` | Planned |
| `CALC-F13` | Absorption Rate Constant ($k_a$) via Method of Residuals (Feathering) | Biopharmaceutics & PK | 6 | Lab / GPAT | Intermediate | `REF-SHARGEL` | Planned |
| `CALC-F14` | Wagner-Nelson Method (% Drug Absorbed vs Time) | Biopharmaceutics & PK | 6 | Advanced / Research | Advanced | `REF-SHARGEL` | Planned |
| `CALC-F15` | Absolute Bioavailability ($F$) | Biopharmaceutics & PK | 6 | Essential / GPAT | Beginner | `REF-SHARGEL` | Planned |
| `CALC-F16` | Relative Bioavailability ($F_{rel}$) | Biopharmaceutics & PK | 6 | Essential / GPAT | Beginner | `REF-SHARGEL` | Planned |
| `CALC-F17` | Renal Clearance ($CL_R$) & Fraction Excreted Unchanged ($f_e$) | Biopharmaceutics & PK | 6 | Essential | Intermediate | `REF-SHARGEL` | Planned |
| `CALC-F18` | Hepatic Clearance ($CL_H$) — Well-Stirred Model & Extraction Ratio ($E$) | Biopharmaceutics & PK | 6 | Advanced / GPAT | Advanced | `REF-SHARGEL` | Planned |
| `CALC-F19` | Mean Residence Time ($MRT = AUMC / AUC$) | Biopharmaceutics & PK | 6 | Advanced / Research | Advanced | `REF-SHARGEL` | Planned |
| `CALC-F20` | Michaelis-Menten Non-Linear PK ($V_{max}, K_m$ & $C_{ss}$ Dose Rate) | Biopharmaceutics & PK | 6 | Advanced / Clinical | Advanced | `REF-SHARGEL` | Planned |
| `CALC-F21` | Two-Compartment IV Bolus Macro/Micro Constants ($A, B, \alpha, \beta$) | Biopharmaceutics & PK | 6 | Advanced | Advanced | `REF-SHARGEL` | Planned |
| `CALC-F22` | Fraction Unbound ($f_u$) & Bound Drug Concentration | Biopharmaceutics & PK | 6 | Essential | Beginner | `REF-SHARGEL` | Planned |
| `CALC-F23` | BCS Dose Number ($D_0$), Dissolution Number ($D_n$) & Absorption Number | Biopharmaceutics & PK | 6 | Advanced / Research | Advanced | `REF-SHARGEL`, `REF-AULTON` | Planned |
| `CALC-F24` | Creatinine Clearance — Cockcroft-Gault Equation & Renal Dose Adjustment | Biopharmaceutics / Clinical | 6 / 7 | Clinical / GPAT | Intermediate | `REF-SHARGEL`, `REF-TRIPATHI` | Planned |

---

## G. Pharmacology (10)

| ID | Calculation Name | Subject | Sem | Track | Difficulty | Ref IDs | Status |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| `CALC-G01` | Therapeutic Index ($TI = LD_{50}/ED_{50}$) & Margin of Safety | Pharmacology I | 4 | Essential / GPAT | Beginner | `REF-TRIPATHI` | Planned |
| `CALC-G02` | Hill / $E_{max}$ Dose-Response Equation ($E = E_{max}C^n / (EC_{50}^n + C^n)$) | Pharmacology I | 4 | Essential / Research | Intermediate | `REF-TRIPATHI` | Planned |
| `CALC-G03` | Receptor Occupancy & Dissociation Constant ($K_d$) | Pharmacology I | 4 | Essential | Intermediate | `REF-TRIPATHI` | Planned |
| `CALC-G04` | Competitive Antagonist $pA_2$ Value (Schild Analysis) | Pharmacology I | 4 | Advanced / GPAT | Advanced | `REF-TRIPATHI` | Planned |
| `CALC-G05` | Relative Potency Ratio of Agonists | Pharmacology I | 4 | Essential | Beginner | `REF-TRIPATHI` | Planned |
| `CALC-G06` | Agonist Molar Concentration in Organ Bath (Reservoir Dilution) | Pharmacology I | 4 | Lab | Intermediate | `REF-TRIPATHI` | Planned |
| `CALC-G07` | Percentage Inhibition / Percentage Response | Pharmacology I | 4 | Lab | Beginner | `REF-TRIPATHI` | Planned |
| `CALC-G08` | Animal-to-Human Equivalent Dose (HED via $K_m$ BSA Scaling) | Pharmacology / Preclinical | 6 | Research | Intermediate | `REF-TRIPATHI`, `REF-WHO-GMP` | Planned |
| `CALC-G09` | Median Effective / Lethal Dose ($ED_{50} / LD_{50}$) — Karber's Method | Pharmacology I | 4 | Lab / GPAT | Intermediate | `REF-TRIPATHI` | Planned |
| `CALC-G10` | Probit / Log-Dose Interpolation Estimator | Pharmacology I | 4 | Advanced / Research | Advanced | `REF-TRIPATHI`, `REF-BOLTON` | Planned |

---

## H. Experimental Pharmacology (8)

| ID | Calculation Name | Subject | Sem | Track | Difficulty | Ref IDs | Status |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| `CALC-H01` | Matching Bioassay Unknown Potency | Pharmacology II | 5 | Lab | Beginner | `REF-TRIPATHI`, `REF-IP` | Planned |
| `CALC-H02` | Bracketing Bioassay Potency Estimation | Pharmacology II | 5 | Lab | Intermediate | `REF-TRIPATHI`, `REF-IP` | Planned |
| `CALC-H03` | Three-Point (2+1) Bioassay Potency Calculation | Pharmacology II | 5 | Lab / GPAT | Intermediate | `REF-TRIPATHI`, `REF-IP` | Planned |
| `CALC-H04` | Four-Point (2+2) Bioassay Potency Ratio | Pharmacology II | 5 | Lab / GPAT | Advanced | `REF-TRIPATHI`, `REF-IP`, `REF-BOLTON` | Planned |
| `CALC-H05` | Percentage Edema Inhibition (Anti-Inflammatory Paw Volume) | Pharmacology II | 5 | Lab / Research | Beginner | `REF-TRIPATHI` | Planned |
| `CALC-H06` | Percentage Analgesic Activity / Protection (Tail-Flick / Writhing) | Pharmacology II | 5 | Lab / Research | Beginner | `REF-TRIPATHI` | Planned |
| `CALC-H07` | Physiological Salt Solution (Tyrode / Krebs) Batch Preparation | Pharmacology I | 4 | Lab | Beginner | `REF-TRIPATHI` | Planned |
| `CALC-H08` | Body Weight Based Animal Dosing Volume ($V = \text{Dose} \times W / C$) | Pharmacology I | 4 | Lab | Beginner | `REF-TRIPATHI` | Planned |

---

## I. Pharmacognosy (10)

| ID | Calculation Name | Subject | Sem | Track | Difficulty | Ref IDs | Status |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| `CALC-I01` | Total Ash Value (%) | Pharmacognosy I | 4 | Lab / QC / GPAT | Beginner | `REF-KOKATE`, `REF-IP` | Planned |
| `CALC-I02` | Acid-Insoluble Ash & Water-Soluble Ash (%) | Pharmacognosy I | 4 | Lab / QC | Beginner | `REF-KOKATE`, `REF-IP` | Planned |
| `CALC-I03` | Alcohol-Soluble & Water-Soluble Extractive Value (%) | Pharmacognosy I | 4 | Lab / QC | Beginner | `REF-KOKATE`, `REF-IP` | Planned |
| `CALC-I04` | Stomatal Index ($SI = S \times 100 / (E + S)$) | Pharmacognosy I | 4 | Lab / GPAT | Beginner | `REF-KOKATE` | Planned |
| `CALC-I05` | Vein-Islet Number & Veinlet Termination Number | Pharmacognosy I | 4 | Lab | Beginner | `REF-KOKATE` | Planned |
| `CALC-I06` | Palisade Ratio | Pharmacognosy I | 4 | Lab | Beginner | `REF-KOKATE` | Planned |
| `CALC-I07` | Swelling Index (Mucilage Crude Drugs) | Pharmacognosy I | 4 | Lab / QC | Beginner | `REF-KOKATE`, `REF-IP` | Planned |
| `CALC-I08` | Foaming Index (Saponin-Containing Drugs) | Pharmacognosy I | 4 | Lab / QC | Intermediate | `REF-KOKATE`, `REF-WHO-GMP` | Planned |
| `CALC-I09` | Bitterness Value (Quinine Hydrochloride Equivalence) | Pharmacognosy II | 5 | Lab | Intermediate | `REF-KOKATE`, `REF-WHO-GMP` | Planned |
| `CALC-I10` | Volatile Oil Content (% v/w by Clevenger Hydrodistillation) | Pharmacognosy II | 5 | Lab / QC | Beginner | `REF-KOKATE`, `REF-IP` | Planned |

---

## J. Pharmaceutical Microbiology (10)

| ID | Calculation Name | Subject | Sem | Track | Difficulty | Ref IDs | Status |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| `CALC-J01` | Colony Forming Units (CFU/mL) — Serial Plate Count | Microbiology | 3 | Essential / Lab | Beginner | `REF-HUGO`, `REF-IP` | Planned |
| `CALC-J02` | Microbial Generation Time ($g$) & Number of Generations ($n$) | Microbiology | 3 | Essential / GPAT | Intermediate | `REF-HUGO` | Planned |
| `CALC-J03` | Specific Growth Rate Constant ($\mu$) | Microbiology | 3 | Essential | Intermediate | `REF-HUGO` | Planned |
| `CALC-J04` | Decimal Reduction Time ($D$-Value) | Microbiology | 3 | Essential / Industrial / GPAT | Intermediate | `REF-HUGO`, `REF-LACHMAN` | Planned |
| `CALC-J05` | Thermal Resistance Constant ($Z$-Value) | Microbiology | 3 | Industrial / GPAT | Intermediate | `REF-HUGO`, `REF-LACHMAN` | Planned |
| `CALC-J06` | Sterilization Equivalent Time ($F_0$-Value) | Microbiology | 3 | Industrial / GPAT | Advanced | `REF-HUGO`, `REF-LACHMAN` | Planned |
| `CALC-J07` | Rideal-Walker Phenol Coefficient | Microbiology | 3 | Lab / GPAT | Beginner | `REF-HUGO` | Planned |
| `CALC-J08` | Microbiological Assay of Antibiotics (Cylinder Plate Potency) | Microbiology | 3 | Lab / QC | Intermediate | `REF-HUGO`, `REF-IP` | Planned |
| `CALC-J09` | Bacterial Endotoxin Limit ($K / M$ — LAL Test) | Microbiology | 3 | QC / Industrial | Intermediate | `REF-USP`, `REF-IP` | Planned |
| `CALC-J10` | Cleanroom Air Changes Per Hour (ACH) | Microbiology / Parenterals | 3 / 5 | Industrial | Beginner | `REF-LACHMAN`, `REF-WHO-GMP` | Planned |

---

## K. Industrial Pharmacy (12)

| ID | Calculation Name | Subject | Sem | Track | Difficulty | Ref IDs | Status |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| `CALC-K01` | Tablet Weight Variation (% Deviation from Mean) | Industrial Pharmacy I | 5 | Essential / QC / GPAT | Beginner | `REF-LACHMAN`, `REF-IP`, `REF-USP` | Planned |
| `CALC-K02` | Tablet Friability (% Weight Loss) | Industrial Pharmacy I | 5 | Essential / QC / GPAT | Beginner | `REF-LACHMAN`, `REF-IP`, `REF-USP` | Planned |
| `CALC-K03` | Content Uniformity Acceptance Value ($AV$ — USP `<905>`) | Industrial Pharmacy I | 5 | QC / Advanced | Advanced | `REF-USP`, `REF-IP` | Planned |
| `CALC-K04` | Tablet Tensile Strength ($\sigma_t = 2F / (\pi D t)$) | Industrial Pharmacy I | 5 | Research / Industrial | Intermediate | `REF-AULTON`, `REF-LACHMAN` | Planned |
| `CALC-K05` | Heckel Equation Tablet Compaction Analysis | Industrial Pharmacy I | 5 | Research | Advanced | `REF-AULTON` | Planned |
| `CALC-K06` | Tablet Coating Solid Gain (% Weight Gain) | Industrial Pharmacy I | 5 | Industrial | Beginner | `REF-LACHMAN` | Planned |
| `CALC-K07` | Granulation Binder / Granulating Fluid Requirement | Industrial Pharmacy I | 5 | Industrial / Lab | Beginner | `REF-LACHMAN` | Planned |
| `CALC-K08` | Percentage Yield of Granules / Tablets | Industrial Pharmacy I | 5 | Lab / Industrial | Beginner | `REF-LACHMAN` | Planned |
| `CALC-K09` | Moisture Content (% Dry Basis vs % Wet Basis) | Industrial Pharmacy I | 5 | Industrial / Lab | Beginner | `REF-LACHMAN`, `REF-AULTON` | Planned |
| `CALC-K10` | Scale-Up — Batch Multiplier & Excipient Scaling | Industrial Pharmacy II | 7 | Industrial | Beginner | `REF-LACHMAN` | Planned |
| `CALC-K11` | Dissolution Percentage Drug Release (with Sampling Volume Correction) | Industrial Pharmacy I | 5 | Essential / Lab / Research | Intermediate | `REF-USP`, `REF-AULTON` | Planned |
| `CALC-K12` | Dissolution Similarity Factor ($f_2$) & Difference Factor ($f_1$) | Industrial Pharmacy II | 7 | Research / Regulatory / GPAT | Advanced | `REF-SHARGEL`, `REF-USP` | Planned |

---

## L. Pharmaceutical Quality Assurance (10)

| ID | Calculation Name | Subject | Sem | Track | Difficulty | Ref IDs | Status |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| `CALC-L01` | ICH Q2(R2) Accuracy — Mean % Recovery | Quality Assurance | 6 | QC / Research | Beginner | `REF-ICH-Q2` | Planned |
| `CALC-L02` | ICH Q2(R2) Precision — Repeatability (% RSD) | Quality Assurance | 6 | QC / Research | Beginner | `REF-ICH-Q2` | Planned |
| `CALC-L03` | Process Capability Indices ($C_p$ & $C_{pk}$) | Quality Assurance | 6 | Industrial / QC | Intermediate | `REF-BOLTON`, `REF-WHO-GMP` | Planned |
| `CALC-L04` | Acceptance Quality Limit (AQL) Defect Rate (%) | Quality Assurance | 6 | QC | Beginner | `REF-WHO-GMP`, `REF-LACHMAN` | Planned |
| `CALC-L05` | Cleaning Validation — Maximum Allowable Carryover (MACO) | Quality Assurance | 6 | Industrial / QC | Advanced | `REF-WHO-GMP` | Planned |
| `CALC-L06` | Cleaning Validation — Swab Recovery Factor & Limit | Quality Assurance | 6 | Industrial / QC | Intermediate | `REF-WHO-GMP` | Planned |
| `CALC-L07` | ICH Q1A(R2) Stability — Tentative Shelf-Life ($t_{90}$) | Quality Assurance | 6 | QC / Regulatory | Intermediate | `REF-ICH-Q1A`, `REF-MARTIN` | Planned |
| `CALC-L08` | Out-of-Specification (OOS) Z-Score / Grubbs Outlier Test | Quality Assurance | 6 | QC / Research | Intermediate | `REF-BOLTON`, `REF-USP` | Planned |
| `CALC-L09` | Water System — Total Organic Carbon (TOC) & Conductivity Margin | Quality Assurance | 6 | QC | Beginner | `REF-USP`, `REF-IP` | Planned |
| `CALC-L10` | Sampling Plan Size ($\sqrt{N} + 1$ Rule for Raw Materials) | Quality Assurance | 6 | QC / Industrial | Beginner | `REF-WHO-GMP` | Planned |

---

## M. Biostatistics (12)

| ID | Calculation Name | Subject | Sem | Track | Difficulty | Ref IDs | Status |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| `CALC-M01` | Mean, Median, Variance, Sample SD & % CV | Biostatistics | 8 | Essential / Research / GPAT | Beginner | `REF-BOLTON` | Planned |
| `CALC-M02` | Standard Error of Mean ($SEM = SD / \sqrt{n}$) | Biostatistics | 8 | Essential / Research | Beginner | `REF-BOLTON` | Planned |
| `CALC-M03` | Confidence Interval for Mean (95% / 99% $t$-CI) | Biostatistics | 8 | Essential / Research | Intermediate | `REF-BOLTON` | Planned |
| `CALC-M04` | One-Sample $t$-Test ($t$-statistic & $p$-value) | Biostatistics | 8 | Research | Intermediate | `REF-BOLTON` | Planned |
| `CALC-M05` | Unpaired (Independent Two-Sample) $t$-Test | Biostatistics | 8 | Essential / Research | Intermediate | `REF-BOLTON` | Planned |
| `CALC-M06` | Paired $t$-Test (Before/After Comparisons) | Biostatistics | 8 | Essential / Research | Intermediate | `REF-BOLTON` | Planned |
| `CALC-M07` | One-Way ANOVA ($F$-ratio, Between/Within SS & MS) | Biostatistics | 8 | Essential / Research / GPAT | Advanced | `REF-BOLTON` | Planned |
| `CALC-M08` | Chi-Square ($\chi^2$) Goodness-of-Fit & $2\times 2$ Contingency Test | Biostatistics | 8 | Essential / Research | Intermediate | `REF-BOLTON` | Planned |
| `CALC-M09` | Pearson Correlation Coefficient ($r$) & $R^2$ | Biostatistics | 8 | Essential / Research | Intermediate | `REF-BOLTON` | Planned |
| `CALC-M10` | Simple Linear Regression (Slope, Intercept, SE of Estimate) | Biostatistics | 8 | Essential / Research | Intermediate | `REF-BOLTON` | Planned |
| `CALC-M11` | Sample Size Estimation (Continuous & Proportion Endpoints) | Biostatistics | 8 | Research | Advanced | `REF-BOLTON` | Planned |
| `CALC-M12` | Bioequivalence 90% Confidence Interval (TOST Log-Transformed) | Biostatistics / BA-BE | 8 | Research / Regulatory | Advanced | `REF-BOLTON`, `REF-SHARGEL` | Planned |

---

## N. Research Methodology (6)

| ID | Calculation Name | Subject | Sem | Track | Difficulty | Ref IDs | Status |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| `CALC-N01` | $2^k$ Full Factorial Design — Main Effects & Interaction | Research Methodology | 8 | Research | Advanced | `REF-BOLTON` | Planned |
| `CALC-N02` | Central Composite Design (CCD) Axial Distance ($\alpha = 2^{k/4}$) | Research Methodology | 8 | Research | Advanced | `REF-BOLTON` | Planned |
| `CALC-N03` | Coded ↔ Actual Factor Level Transformation | Research Methodology | 8 | Research | Beginner | `REF-BOLTON` | Planned |
| `CALC-N04` | Desirability Function ($d_i$ & Overall Composite $D$) | Research Methodology | 8 | Research | Intermediate | `REF-BOLTON` | Planned |
| `CALC-N05` | Outlier Rejection — Dixon's Q-Test | Research Methodology | 8 | Lab / Research | Intermediate | `REF-VOGEL`, `REF-BOLTON` | Planned |
| `CALC-N06` | Propagation of Error (Sum, Difference, Product, Quotient) | Research Methodology | 8 | Lab / Research | Intermediate | `REF-VOGEL` | Planned |

---

## O. Pharmacy Practice (8)

| ID | Calculation Name | Subject | Sem | Track | Difficulty | Ref IDs | Status |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| `CALC-O01` | Young's Rule (Pediatric Dose) | Pharmacy Practice | 7 | Practice / GPAT | Beginner | `REF-ANSEL` | Planned |
| `CALC-O02` | Clark's Rule (Weight-Based Pediatric Dose) | Pharmacy Practice | 7 | Practice / GPAT | Beginner | `REF-ANSEL` | Planned |
| `CALC-O03` | Fried's Rule (Infant Dose < 2 years) | Pharmacy Practice | 7 | Practice / GPAT | Beginner | `REF-ANSEL` | Planned |
| `CALC-O04` | Body Surface Area (Mosteller & DuBois) & BSA Pediatric Dose | Pharmacy Practice | 7 | Essential / Practice / GPAT | Intermediate | `REF-ANSEL`, `REF-REMINGTON` | Planned |
| `CALC-O05` | IV Drip Rate (Drops/min & mL/hr) | Pharmacy Practice | 7 | Practice / Clinical | Beginner | `REF-ANSEL` | Planned |
| `CALC-O06` | Day's Supply, Refills & Dispensing Quantity | Pharmacy Practice | 7 | Practice | Beginner | `REF-ANSEL` | Planned |
| `CALC-O07` | Inventory — Economic Order Quantity (EOQ) & Reorder Level | Pharmacy Practice | 7 | Practice | Intermediate | `REF-REMINGTON` | Planned |
| `CALC-O08` | ABC / VED Inventory Classification Helper | Pharmacy Practice | 7 | Practice | Beginner | `REF-REMINGTON` | Planned |

---

## P. Clinical Pharmacy (8)

| ID | Calculation Name | Subject | Sem | Track | Difficulty | Ref IDs | Status |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| `CALC-P01` | Ideal Body Weight (IBW — Devine) & Adjusted Body Weight (AdjBW) | Clinical Pharmacy | 7 | Clinical / Practice | Beginner | `REF-ANSEL`, `REF-REMINGTON` | Planned |
| `CALC-P02` | Body Mass Index (BMI) | Clinical Pharmacy | 7 | Clinical / Practice | Beginner | `REF-REMINGTON` | Planned |
| `CALC-P03` | Corrected Serum Calcium (Albumin-Adjusted) | Clinical Pharmacy | 7 | Clinical | Beginner | `REF-REMINGTON` | Planned |
| `CALC-P04` | Corrected Phenytoin Concentration (Hypoalbuminemia) | Clinical Pharmacy | 7 | Clinical | Intermediate | `REF-SHARGEL`, `REF-REMINGTON` | Planned |
| `CALC-P05` | Serum Anion Gap & Corrected Sodium (Hyperglycemia) | Clinical Pharmacy | 7 | Clinical | Beginner | `REF-REMINGTON` | Planned |
| `CALC-P06` | Estimated Plasma Osmolality ($2\text{Na} + \text{Glucose}/18 + \text{BUN}/2.8$) | Clinical Pharmacy | 7 | Clinical | Beginner | `REF-REMINGTON` | Planned |
| `CALC-P07` | Total Parenteral Nutrition (TPN) — Non-Protein Calories & Osmolarity | Clinical Pharmacy | 7 | Clinical / Practice | Intermediate | `REF-ANSEL`, `REF-REMINGTON` | Planned |
| `CALC-P08` | Aminoglycoside / Vancomycin Empirical Initial Dose Estimation | Clinical Pharmacy | 7 | Clinical (Educ. Only) | Advanced | `REF-SHARGEL` | Planned |

---

## Q. Pharmaceutical Engineering (10)

| ID | Calculation Name | Subject | Sem | Track | Difficulty | Ref IDs | Status |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| `CALC-Q01` | Reynolds Number ($N_{Re}$) & Flow Regime Classification | Pharm. Engineering | 3 | Essential / GPAT | Beginner | `REF-AULTON`, `REF-LACHMAN` | Planned |
| `CALC-Q02` | Darcy-Weisbach Pressure Drop / Friction Loss | Pharm. Engineering | 3 | Industrial | Intermediate | `REF-LACHMAN` | Planned |
| `CALC-Q03` | Fourier's Law — Steady-State Conduction Heat Transfer | Pharm. Engineering | 3 | Essential | Beginner | `REF-LACHMAN` | Planned |
| `CALC-Q04` | Overall Heat Transfer Coefficient ($U$) | Pharm. Engineering | 3 | Industrial | Intermediate | `REF-LACHMAN` | Planned |
| `CALC-Q05` | Drying Rate, Free Moisture & Critical Moisture Content | Pharm. Engineering | 3 | Essential / Lab | Intermediate | `REF-AULTON`, `REF-LACHMAN` | Planned |
| `CALC-Q06` | Size Reduction — Rittinger's, Kick's & Bond's Laws | Pharm. Engineering | 3 | Essential / GPAT | Intermediate | `REF-LACHMAN`, `REF-AULTON` | Planned |
| `CALC-Q07` | Filtration — Kozeny-Carman / Darcy Equation Flow Rate | Pharm. Engineering | 3 | Essential / GPAT | Intermediate | `REF-AULTON`, `REF-LACHMAN` | Planned |
| `CALC-Q08` | Centrifugation — Relative Centrifugal Force (RCF / $g$-force) | Pharm. Engineering | 3 | Lab / Essential | Beginner | `REF-LACHMAN`, `REF-AULTON` | Planned |
| `CALC-Q09` | Mixing Index (Lacey's Mixing Index) | Pharm. Engineering | 3 | Industrial / Research | Intermediate | `REF-AULTON` | Planned |
| `CALC-Q10` | Raoult's Law & Boiling Point Elevation / Steam Distillation Yield | Pharm. Engineering | 3 | Essential | Intermediate | `REF-MARTIN`, `REF-LACHMAN` | Planned |

---

## R. Advanced Drug Delivery Systems (6)

| ID | Calculation Name | Subject | Sem | Track | Difficulty | Ref IDs | Status |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| `CALC-R01` | Higuchi Matrix Release Model ($Q = K_H \sqrt{t}$) | NDDS / Novel Drug Delivery | 7 | Advanced / Research / GPAT | Intermediate | `REF-MARTIN`, `REF-AULTON` | Planned |
| `CALC-R02` | Korsmeyer-Peppas Power Law ($M_t / M_\infty = k t^n$) & Mechanism | NDDS / Novel Drug Delivery | 7 | Research / GPAT | Advanced | `REF-MARTIN`, `REF-AULTON` | Planned |
| `CALC-R03` | Hixson-Crowell Cube-Root Erosion Law ($W_0^{1/3} - W_t^{1/3} = K_{HC} t$) | NDDS / Novel Drug Delivery | 7 | Research | Intermediate | `REF-MARTIN`, `REF-AULTON` | Planned |
| `CALC-R04` | Dissolution Efficiency ($DE\% = \int_0^t y\,dt / (y_{100} \cdot t) \times 100$) | NDDS / Biopharmaceutics | 7 | Research | Intermediate | `REF-AULTON`, `REF-SHARGEL` | Planned |
| `CALC-R05` | Transdermal Permeability Coefficient ($K_p = J_{ss} / C_d$) & Lag Time | NDDS | 7 | Research / Advanced | Intermediate | `REF-MARTIN`, `REF-AULTON` | Planned |
| `CALC-R06` | Liposomal / Nanoparticle Polydispersity Index (PDI) & Zeta Summary | NDDS | 7 | Research | Beginner | `REF-AULTON` | Planned |

---

## S. Pharmaceutical Manufacturing (6)

| ID | Calculation Name | Subject | Sem | Track | Difficulty | Ref IDs | Status |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| `CALC-S01` | Tablet Production Throughput & Machine Cycle Output | Industrial / Manufacturing | 5 / 7 | Industrial | Beginner | `REF-LACHMAN` | Planned |
| `CALC-S02` | Ointment / Cream Batch Yield & Tube Fill Overfill Allowance | Industrial / Manufacturing | 5 | Industrial / Lab | Beginner | `REF-LACHMAN`, `REF-ANSEL` | Planned |
| `CALC-S03` | Liquid Oral / Parenteral Vial Overfill Volume (USP `<1151>`) | Industrial / Manufacturing | 5 | Industrial / QC | Beginner | `REF-USP`, `REF-LACHMAN` | Planned |
| `CALC-S04` | Lyophilization — Cake Solid Content & Reconstitution Volume | Industrial / Manufacturing | 7 | Industrial | Intermediate | `REF-LACHMAN` | Planned |
| `CALC-S05` | Tablet Punch & Die Volume / Theoretical Tablet Weight | Industrial / Manufacturing | 5 | Industrial | Intermediate | `REF-LACHMAN` | Planned |
| `CALC-S06` | Overall Equipment Effectiveness (OEE = Availability × Perf × Quality) | Industrial / Manufacturing | 7 | Industrial | Beginner | `REF-WHO-GMP` | Planned |

---

## T. Pharmaceutical Research & Development (6)

| ID | Calculation Name | Subject | Sem | Track | Difficulty | Ref IDs | Status |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| `CALC-T01` | Nanoparticle / Microsphere Entrapment Efficiency (% EE) | Formulation R&D | 7 / 8 | Research / Lab | Beginner | `REF-AULTON`, `REF-LACHMAN` | Planned |
| `CALC-T02` | Drug Loading Capacity (% DL) | Formulation R&D | 7 / 8 | Research / Lab | Beginner | `REF-AULTON`, `REF-LACHMAN` | Planned |
| `CALC-T03` | Formulation Swelling Index (Hydrogels / Mucoadhesive Films) | Formulation R&D | 7 / 8 | Research / Lab | Beginner | `REF-AULTON` | Planned |
| `CALC-T04` | Moisture Uptake (%) & Moisture Loss (%) of Films/Patches | Formulation R&D | 7 / 8 | Research / Lab | Beginner | `REF-AULTON`, `REF-LACHMAN` | Planned |
| `CALC-T05` | Mucoadhesive Strength (Detachment Force / $\text{cm}^2$) | Formulation R&D | 7 / 8 | Research / Lab | Intermediate | `REF-AULTON` | Planned |
| `CALC-T06` | Assay / Drug Content Uniformity of Prepared Formulations | Formulation R&D | 7 / 8 | Research / Lab | Beginner | `REF-IP`, `REF-AULTON` | Planned |
