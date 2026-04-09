import { useState } from "react";

export type CityKey = "chennai" | "bangalore" | "delhi";

export interface CityData {
  name: string;
  stats: { value: number; suffix: string; label: string }[];
  heatMap: {
    maxTemp: string;
    coolTemp: string;
    description: string;
    zones: { label: string; temp: string }[];
  };
  comparison: {
    before: { label: string; value: string; sub: string }[];
    after: { label: string; value: string; sub: string }[];
  };
  vegetation: {
    treeCanopy: number;
    greenRoofs: number;
    waterBodies: number;
    parks: number;
  };
}

const cityDataMap: Record<CityKey, CityData> = {
  chennai: {
    name: "Chennai",
    stats: [
      { value: 8, suffix: "°C", label: "Hotter than suburban areas" },
      { value: 33, suffix: "%", label: "Green cover reduced since 2000" },
      { value: 18, suffix: "%", label: "Energy savings potential with trees" },
      { value: 55, suffix: "%", label: "Stormwater absorbed by wetlands" },
    ],
    heatMap: {
      maxTemp: "46°C",
      coolTemp: "34°C",
      description:
        "Chennai's coastal location doesn't prevent extreme heat pockets. Areas like T. Nagar and Anna Nagar show surface temps exceeding 44°C, while the Adyar estuary stays 10°C cooler.",
      zones: [
        { label: "T. Nagar / Mylapore", temp: "44-46°C" },
        { label: "Anna Nagar", temp: "42-44°C" },
        { label: "OMR Corridor", temp: "38-42°C" },
        { label: "Adyar / IIT Campus", temp: "34-38°C" },
      ],
    },
    comparison: {
      before: [
        { label: "Surface Temperature", value: "46°C+", sub: "concrete rooftops" },
        { label: "Air Quality Index", value: "Moderate", sub: "vehicular + industrial" },
        { label: "Flood Risk", value: "Very High", sub: "2015 floods impact" },
        { label: "Energy Demand", value: "+22%", sub: "peak AC in summer" },
      ],
      after: [
        { label: "Surface Temperature", value: "36°C", sub: "under tree canopy" },
        { label: "Air Quality Index", value: "Satisfactory", sub: "mangrove filtration" },
        { label: "Flood Risk", value: "Moderate", sub: "restored wetlands" },
        { label: "Energy Demand", value: "-18%", sub: "passive cooling" },
      ],
    },
    vegetation: { treeCanopy: 65, greenRoofs: 30, waterBodies: 80, parks: 45 },
  },
  bangalore: {
    name: "Bangalore",
    stats: [
      { value: 7, suffix: "°C", label: "UHI intensity in core areas" },
      { value: 78, suffix: "%", label: "Lake area lost to urbanization" },
      { value: 22, suffix: "%", label: "Energy savings from urban forests" },
      { value: 65, suffix: "%", label: "Runoff absorbed by restored lakes" },
    ],
    heatMap: {
      maxTemp: "42°C",
      coolTemp: "30°C",
      description:
        "Once the 'Garden City', Bangalore's IT corridors now register 42°C surface temperatures. Cubbon Park and Lalbagh remain cool islands at 30°C, showing the power of preserved green cover.",
      zones: [
        { label: "Whitefield / ITPL", temp: "40-42°C" },
        { label: "Majestic / KR Market", temp: "38-40°C" },
        { label: "HSR / Koramangala", temp: "35-38°C" },
        { label: "Cubbon Park / Lalbagh", temp: "30-34°C" },
      ],
    },
    comparison: {
      before: [
        { label: "Surface Temperature", value: "42°C+", sub: "IT park rooftops" },
        { label: "Air Quality Index", value: "Moderate", sub: "traffic congestion" },
        { label: "Water Table", value: "Depleted", sub: "1000+ ft bore wells" },
        { label: "Energy Demand", value: "+18%", sub: "year-round AC" },
      ],
      after: [
        { label: "Surface Temperature", value: "32°C", sub: "restored lake edges" },
        { label: "Air Quality Index", value: "Good", sub: "urban forest corridors" },
        { label: "Water Table", value: "Recovering", sub: "lake recharge zones" },
        { label: "Energy Demand", value: "-22%", sub: "natural ventilation" },
      ],
    },
    vegetation: { treeCanopy: 75, greenRoofs: 40, waterBodies: 60, parks: 70 },
  },
  delhi: {
    name: "Delhi",
    stats: [
      { value: 10, suffix: "°C", label: "Hotter than Ridge forest areas" },
      { value: 29, suffix: "%", label: "City area classified as green" },
      { value: 15, suffix: "%", label: "Cooling from Yamuna floodplain" },
      { value: 50, suffix: "%", label: "Particulate reduction near parks" },
    ],
    heatMap: {
      maxTemp: "49°C",
      coolTemp: "36°C",
      description:
        "Delhi faces extreme UHI effects with surface temperatures hitting 49°C in Connaught Place during peak summer. The Delhi Ridge and Lodhi Garden provide critical cooling refuges.",
      zones: [
        { label: "Connaught Place", temp: "47-49°C" },
        { label: "Karol Bagh / Chandni Chowk", temp: "44-47°C" },
        { label: "Dwarka / Rohini", temp: "40-44°C" },
        { label: "Delhi Ridge / Lodhi Garden", temp: "36-40°C" },
      ],
    },
    comparison: {
      before: [
        { label: "Surface Temperature", value: "49°C+", sub: "asphalt & concrete" },
        { label: "Air Quality Index", value: "Severe", sub: "AQI 400+ in winter" },
        { label: "Heat Stroke Cases", value: "2,000+", sub: "per summer season" },
        { label: "Energy Demand", value: "+30%", sub: "extreme AC reliance" },
      ],
      after: [
        { label: "Surface Temperature", value: "38°C", sub: "under Ridge canopy" },
        { label: "Air Quality Index", value: "Moderate", sub: "green belt filtration" },
        { label: "Heat Stroke Cases", value: "-60%", sub: "shade corridors" },
        { label: "Energy Demand", value: "-15%", sub: "evaporative cooling" },
      ],
    },
    vegetation: { treeCanopy: 80, greenRoofs: 25, waterBodies: 45, parks: 60 },
  },
};

export const useCityData = () => {
  const [selectedCity, setSelectedCity] = useState<CityKey>("chennai");
  const data = cityDataMap[selectedCity];
  return { selectedCity, setSelectedCity, data, cities: Object.keys(cityDataMap) as CityKey[] };
};
