# Heatx

##  Project Overview

Heatx is a geospatial analysis project focused on studying **Land Surface Temperature (LST)** and **vegetation patterns** using Landsat satellite imagery from the USGS. The project uses QGIS to visualize thermal hotspots and assess green cover.

---

## Objectives

* Visualize **thermal data** from Landsat imagery
* Generate **heat maps** for land surface temperature
* Analyze **vegetation cover** using spectral bands
* Compare heat distribution with vegetation patterns

---

##  Dataset

Source: USGS Landsat 8 Collection 2 Level-2

Scene Used:
`LC08_L2SP_142051_20240312_20240401_02_T1`

### Important Bands

* **ST_B10** → Surface Temperature (recommended for heat analysis)
* **B10 / B11** → Thermal Infrared Bands
* **B5** → Near Infrared (vegetation analysis)
* **B4** → Red
* **B3** → Green

---

##  Tools Used

* QGIS Desktop
* Landsat 8 satellite imagery
* USGS EarthExplorer

---

##  Methodology

### 1. Data Import

* Download Landsat dataset from USGS
* Extract ZIP folder
* Load `.TIF` files into QGIS:

  * **Layer → Data Source Manager → Raster**

### 2. Thermal Analysis

* Load **ST_B10 / B10** raster
* Open:

  * **Layer Properties → Symbology**
* Change:

  * **Singleband Gray → Singleband Pseudocolor**
* Apply heat color ramps:

  * Inferno / Turbo / Spectral

### 3. Vegetation Analysis

* Use:

  * **B5 (NIR)**
  * **B4 (Red)**
* Generate:

  * False Color Composite
  * NDVI for vegetation health

### 4. Map Layout and Grid

* Create map layouts in QGIS
* Add coordinate grid and legends for presentation

---

##  Outputs

* Thermal heat maps
* Vegetation distribution maps
* Temperature histograms
* Comparative spatial analysis

---

##  How to Run

1. Download Landsat data from USGS
2. Extract the dataset
3. Open QGIS
4. Load thermal and vegetation bands
5. Apply symbology and analysis tool

---

##  References

* USGS Landsat Data
* QGIS Documentation

---

##  Author

Monish Kumar A

---

##  Notes

* Thermal images appear grayscale by default
* Use pseudocolor for heat visualization
* ST_B10 is preferred for accurate temperature mapping

