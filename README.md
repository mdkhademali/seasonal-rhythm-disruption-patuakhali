## Seasonal Rhythm Disruption Analysis – Patuakhali (2001–2024)

**A remote sensing–based assessment of seasonal vegetation dynamics and disruption patterns using Google Earth Engine**

---

## Project Overview

This project analyzes **seasonal rhythm disruption** in vegetation across **Patuakhali District, Bangladesh** from **2001 to 2024** using multi-source satellite and reanalysis datasets.  
The main objective is to quantify how strongly vegetation behavior differs between **Monsoon** and **Winter** seasons.

---

## Study Area

- **Region:** Patuakhali District  
- **Country:** Bangladesh  
- **Boundary Source:** FAO GAUL Level-2  

---

## Temporal Coverage

- **Start Year:** 2001  
- **End Year:** 2024  

---

## Datasets Used

| Dataset | Source | Temporal Resolution | Spatial Resolution |
|------|------|--------------------|-------------------|
| **NDVI** | MODIS MOD13Q1 (v061) | 16-day | 250 m |
| **Rainfall** | CHIRPS Daily | Daily | ~5 km |
| **Temperature** | ERA5 Monthly | Monthly | ~9 km |

---

## Methodology

### 1️ NDVI Pre-processing
- MODIS NDVI scaled using factor **0.0001**
- Images clipped to Patuakhali district

### 2️ Seasonal Aggregation
- **Winter:** December – February  
- **Monsoon:** June – September  
- Mean NDVI calculated for each season across all years

### 3️ Seasonal Rhythm Disruption Index
The core index is calculated as:

\[
\text{Disruption} = \lvert NDVI_{Monsoon} - NDVI_{Winter} \rvert
\]

Higher values indicate stronger seasonal instability.

### 4️ Spatial Smoothing
- Applied focal mean filter for visual clarity

---

## Visualization

### Seasonal Rhythm Disruption Map
| Color | Interpretation |
|-----|---------------|
| Dark Red | Very High Disruption |
| Red | High Disruption |
| Orange | Moderate Disruption |
| Yellow | Low Disruption |
| Green | Seasonally Stable |

### NDVI Difference Map
- Positive values → Monsoon dominant vegetation
- Negative values → Winter dominant vegetation

© mdkhademali
