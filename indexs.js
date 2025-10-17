import * as L from "https://unpkg.com/leaflet@1.9.4/dist/leaflet-src.esm.js";

document.addEventListener("DOMContentLoaded", () => {
  const map = L.map("map").setView([34.782757, 139.362527], 13);
  console.log("map:", map);
  console.log("map center:", map.getCenter());

  // Street Map Background
  const streetMap = L.tileLayer(
    "https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png",
    {
      maxZoom: 19,
      attribution: "&copy; OpenStreetMap contributors",
    }
  );

  // Satellite Map Background
  const satelliteMap = L.tileLayer(
    "https://server.arcgisonline.com/ArcGIS/rest/services/World_Imagery/MapServer/tile/{z}/{y}/{x}",
    {
      maxZoom: 19,
      attribution:
        "&copy; <a href='https://www.esri.com/'>Esri</a> &mdash; Source: Esri, Maxar, Earthstar Geographics",
    }
  );

  // add Street map defualt
  streetMap.addTo(map);

  // Pinned on the map
  L.marker([34.782757, 139.362527]).addTo(map).bindPopup("sabaiy dee");

  // Create a sample polygon
  const latlngs = [
    [34.783, 139.362],
    [34.784, 139.364],
    [34.782, 139.365],
  ];

  const layer = L.polygon(latlngs).bindTooltip("Hi There!").addTo(map);

  // Close tooltip (open or close as desired)
  layer.closeTooltip();

  // Abandoned Layer Control
  const baseMaps = {
    "Street Map": streetMap,
    Satellite: satelliteMap,
  };

  const overlays = {
    "Polygon Layer": layer,
  };

  // Added Layer toggle button on the top right corner.
  L.control.layers(baseMaps, overlays).addTo(map);
});
