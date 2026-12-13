# FORMULA_DATABASE.md — PharmaCalc Pro

**Purpose:** Central specification of canonical mathematical equations for the PharmaCalc Pro Formula Library and Calculation Engine. Each formula avoids duplication across modules and maps directly to its corresponding `CALC-*` and `REF-*` identifiers.

---

## 1. General Pharmacy Equations

| Formula ID | Name | Mathematical Expression | Key Symbols & SI/Pharm Units | Linked Calc | Ref ID |
| :--- | :--- | :--- | :--- | :--- | :--- |
| `FRM-001` | Percentage w/v Strength | $\% \text{ w/v} = \frac{m_{\text{solute}}\text{ (g)}}{V_{\text{solution}}\text{ (mL)}} \times 100$ | $m$ in g, $V$ in mL | `CALC-A02` | `REF-ANSEL` |
| `FRM-002` | Dilution Law | $C_1 V_1 = C_2 V_2$ | $C$ consistent conc., $V$ consistent vol. | `CALC-A06` | `REF-ANSEL` |
| `FRM-003` | Alligation Alternate | $P_1 = |C_t - C_2|,\quad P_2 = |C_1 - C_t|$ | $C_1 > C_t > C_2$ (same conc. unit) | `CALC-A09` | `REF-ANSEL` |
| `FRM-004` | Milliequivalents | $\text{mEq} = \frac{\text{mg} \times \text{valence}}{MW}$ | $MW$ in g/mol (mg/mmol) | `CALC-A16` | `REF-ANSEL` |

## 2. Physical Pharmaceutics Equations

| Formula ID | Name | Mathematical Expression | Key Symbols & Units | Linked Calc | Ref ID |
| :--- | :--- | :--- | :--- | :--- | :--- |
| `FRM-005` | Henderson-Hasselbalch (Acid) | $\text{pH} = \text{p}K_a + \log_{10}\frac{[A^-]}{[HA]}$ | $\text{p}K_a$, molar conc. | `CALC-B01` | `REF-MARTIN` |
| `FRM-006` | Henderson-Hasselbalch (Base) | $\text{pH} = \text{p}K_a + \log_{10}\frac{[B]}{[BH^+]}$ | $\text{p}K_a$ of conjugate acid | `CALC-B02` | `REF-MARTIN` |
| `FRM-007` | Van Slyke Buffer Capacity | $\beta = 2.303\, C \frac{K_a [H_3O^+]}{(K_a + [H_3O^+])^2}$ | $C$ total buffer conc. (mol/L) | `CALC-B03` | `REF-MARTIN` |
| `FRM-008` | NaCl Equivalent Isotonicity | $m_{\text{NaCl}} = 0.009\, V - \sum (w_i \cdot E_i)$ | $V$ in mL, $w_i$ in g, $E_i$ dimensionless | `CALC-B04` | `REF-ANSEL` |
| `FRM-009` | Freezing Point Depression | $\% w_{\text{adj}} = \frac{0.52 - a}{b}$ | $a = \Delta T_f^{1\%}\cdot c$, $b = \Delta T_f^{1\%}$ adjuster | `CALC-B05` | `REF-ANSEL` |
| `FRM-010` | White-Vincent Isotonic Volume | $V_{\text{iso}} = w \cdot E \cdot 111.1$ | $w$ in g, $V_{\text{iso}}$ in mL | `CALC-B06` | `REF-ANSEL` |
| `FRM-011` | Griffin HLB (Polyhydric Esters) | $\text{HLB} = 20\left(1 - \frac{S}{A}\right)$ | $S$ saponification no., $A$ acid no. | `CALC-B14` | `REF-MARTIN` |
| `FRM-012` | Stokes' Sedimentation Law | $v = \frac{d^2 (\rho_s - \rho_0) g}{18 \eta_0}$ | $d$ (m), $\rho$ ($\text{kg/m}^3$), $\eta_0$ ($\text{Pa}\cdot\text{s}$) | `CALC-B17` | `REF-MARTIN` |
| `FRM-013` | First-Order Shelf-Life ($t_{90}$) | $t_{90} = \frac{0.1054}{k_1},\quad t_{1/2} = \frac{0.693}{k_1}$ | $k_1$ in $\text{time}^{-1}$ | `CALC-B20` | `REF-MARTIN` |
| `FRM-014` | Arrhenius Equation | $\ln\frac{k_2}{k_1} = \frac{E_a}{R}\left(\frac{1}{T_1} - \frac{1}{T_2}\right)$ | $T$ in K, $R = 8.314\text{ J/(mol}\cdot\text{K)}$ | `CALC-B22` | `REF-MARTIN` |

## 3. Micromeritics & Formulation Equations

| Formula ID | Name | Mathematical Expression | Key Symbols & Units | Linked Calc | Ref ID |
| :--- | :--- | :--- | :--- | :--- | :--- |
| `FRM-015` | Carr's Compressibility Index | $CI(\%) = \frac{\rho_t - \rho_b}{\rho_t} \times 100$ | $\rho_t$ tapped, $\rho_b$ bulk ($\text{g/mL}$) | `CALC-C02` | `REF-USP` |
| `FRM-016` | Hausner Ratio | $HR = \frac{\rho_t}{\rho_b}$ | Dimensionless | `CALC-C03` | `REF-USP` |
| `FRM-017` | Angle of Repose | $\theta = \arctan\left(\frac{h}{r}\right)$ | $h$ cone height, $r$ radius (cm) | `CALC-C04` | `REF-USP` |
| `FRM-018` | Noyes-Whitney Dissolution | $\frac{dM}{dt} = \frac{D A}{h}(C_s - C_b)$ | $D$ ($\text{cm}^2/\text{s}$), $A$ ($\text{cm}^2$), $h$ (cm) | `CALC-C08` | `REF-MARTIN` |

## 4. Analytical & Instrumental Equations

| Formula ID | Name | Mathematical Expression | Key Symbols & Units | Linked Calc | Ref ID |
| :--- | :--- | :--- | :--- | :--- | :--- |
| `FRM-019` | Beer-Lambert Law | $A = \varepsilon\, b\, c = A_{1\text{cm}}^{1\%}\, b\, c_{\%}$ | $b$ in cm, $c$ in mol/L or % w/v | `CALC-E01` | `REF-BECKETT` |
| `FRM-020` | Vierordt's Simultaneous UV | $C_x = \frac{A_2 ay_1 - A_1 ay_2}{ax_2 ay_1 - ax_1 ay_2}$ | $ax, ay$ absorptivities at $\lambda_1, \lambda_2$ | `CALC-E04` | `REF-BECKETT` |
| `FRM-021` | Chromatographic Resolution | $R_s = \frac{2(t_{R2} - t_{R1})}{W_1 + W_2}$ | $t_R$ retention time, $W$ baseline peak width | `CALC-E10` | `REF-USP` |
| `FRM-022` | USP Tailing Factor | $T = \frac{W_{0.05}}{2f}$ | $W_{0.05}$ width at 5% height, $f$ front half | `CALC-E11` | `REF-USP` |
| `FRM-023` | ICH LOD / LOQ (Slope SD) | $\text{LOD} = \frac{3.3\,\sigma}{S},\quad \text{LOQ} = \frac{10\,\sigma}{S}$ | $\sigma$ SD of response, $S$ slope | `CALC-E13` | `REF-ICH-Q2` |

## 5. Pharmacokinetics Equations

| Formula ID | Name | Mathematical Expression | Key Symbols & Units | Linked Calc | Ref ID |
| :--- | :--- | :--- | :--- | :--- | :--- |
| `FRM-024` | Elimination Half-Life | $t_{1/2} = \frac{\ln(2)}{k_e} \approx \frac{0.693}{k_e}$ | $k_e$ ($\text{h}^{-1}$) | `CALC-F02` | `REF-SHARGEL` |
| `FRM-025` | 1-Comp IV Bolus Conc. | $C(t) = C_0\, e^{-k_e t} = \frac{\text{Dose}}{V_d} e^{-k_e t}$ | $C_0$ (mg/L), $V_d$ (L) | `CALC-F05` | `REF-SHARGEL` |
| `FRM-026` | Linear Trapezoidal $AUC$ | $AUC_{t_1}^{t_2} = \frac{C_1 + C_2}{2}(t_2 - t_1),\quad AUC_{0-\infty} = AUC_{0-t_n} + \frac{C_n}{k_e}$ | $\text{mg}\cdot\text{h/L}$ | `CALC-F06` | `REF-SHARGEL` |
| `FRM-027` | Constant-Rate IV Infusion | $C(t) = \frac{R_0}{k_e V_d}\left(1 - e^{-k_e t}\right),\quad C_{ss} = \frac{R_0}{CL}$ | $R_0$ (mg/h), $CL$ (L/h) | `CALC-F08` | `REF-SHARGEL` |
| `FRM-028` | Oral $t_{max}$ & $C_{max}$ | $t_{max} = \frac{\ln(k_a / k_e)}{k_a - k_e},\quad C_{max} = \frac{F D k_a}{V_d(k_a - k_e)}(e^{-k_e t_{max}} - e^{-k_a t_{max}})$ | $k_a > k_e$ | `CALC-F11` | `REF-SHARGEL` |
| `FRM-029` | Wagner-Nelson Absorption | $\% \text{Absorbed}(t) = \frac{C_t + k_e AUC_{0-t}}{k_e AUC_{0-\infty}} \times 100$ | 1-compartment linear PK | `CALC-F14` | `REF-SHARGEL` |
| `FRM-030` | Cockcroft-Gault CrCl | $CrCl = \frac{(140 - \text{Age}) \times \text{Weight (kg)}}{72 \times SCr\text{ (mg/dL)}} \times (0.85 \text{ if female})$ | mL/min (Educational) | `CALC-F24` | `REF-SHARGEL` |

## 6. Microbiology, Industrial, NDDS & Biostatistics Equations

| Formula ID | Name | Mathematical Expression | Key Symbols & Units | Linked Calc | Ref ID |
| :--- | :--- | :--- | :--- | :--- | :--- |
| `FRM-031` | Thermal $D$-Value & $F_0$ | $D = \frac{t}{\log_{10}(N_0/N)},\quad F_0 = \Delta t \sum 10^{(T - 121.1)/Z}$ | $T$ in °C, $Z \approx 10^\circ\text{C}$ | `CALC-J04`, `J06` | `REF-HUGO` |
| `FRM-032` | USP `<905>` Acceptance Value | $AV = |M - \bar{X}| + k s$ | $k = 2.4$ ($n=10$), $2.0$ ($n=30$) | `CALC-K03` | `REF-USP` |
| `FRM-033` | Similarity Factor ($f_2$) | $f_2 = 50 \log_{10}\left\{\left[1 + \frac{1}{n}\sum_{t=1}^{n}(R_t - T_t)^2\right]^{-0.5} \times 100\right\}$ | $50 \le f_2 \le 100$ similar | `CALC-K12` | `REF-SHARGEL` |
| `FRM-034` | Higuchi Matrix Kinetics | $Q_t = K_H \sqrt{t}$ | Diffusion-controlled matrix | `CALC-R01` | `REF-MARTIN` |
| `FRM-035` | Korsmeyer-Peppas Law | $\frac{M_t}{M_\infty} = k t^n$ | $n$ release exponent (first 60%) | `CALC-R02` | `REF-MARTIN` |
| `FRM-036` | Entrapment Efficiency | $\%EE = \frac{\text{Total Drug} - \text{Free Drug}}{\text{Total Drug}} \times 100$ | Mass or conc. in same unit | `CALC-T01` | `REF-AULTON` |
| `FRM-037` | Unpaired $t$-Statistic | $t = \frac{\bar{X}_1 - \bar{X}_2}{s_p\sqrt{\frac{1}{n_1} + \frac{1}{n_2}}}$ | $df = n_1 + n_2 - 2$ | `CALC-M05` | `REF-BOLTON` |
| `FRM-038` | One-Way ANOVA $F$ | $F = \frac{MS_{\text{between}}}{MS_{\text{within}}}$ | $df_1 = k-1,\; df_2 = N-k$ | `CALC-M07` | `REF-BOLTON` |

> **Note:** In the full runtime application (`src/data/formulas.ts` & `src/data/calculations/`), all 210 catalogued calculations carry their dedicated KaTeX formulas, symbol tables, unit conversion metadata, and verified worked examples.
