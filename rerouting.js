/**
 * markers.js
 * Sample "intersection" data plus helpers to draw them on the Leaflet
 * map and repaint them as congestion load changes.
 *
 * Replace SAMPLE_INTERSECTIONS with real coordinates for your project.
 * congestionFactor (0-1) controls how bad each junction gets at the
 * peak of a peak window — tune it per real-world hotspot.
 */

const SAMPLE_INTERSECTIONS = [
  { id: "int-1", name: "MG Road Junction", lat: 12.9756, lng: 77.6068, congestionFactor: 0.80 },
  { id: "int-2", name: "Silk Board", lat: 12.9172, lng: 77.6228, congestionFactor: 1.00 },
  { id: "int-3", name: "Hebbal Flyover", lat: 13.0358, lng: 77.5970, congestionFactor: 0.85 },
  { id: "int-4", name: "Yeshwanthpur", lat: 13.0234, lng: 77.5540, congestionFactor: 0.60 },
  { id: "int-5", name: "Electronic City Toll", lat: 12.8452, lng: 77.6602, congestionFactor: 0.95 },
].map((intersection, index) => ({
  ...intersection,
  _seed: index * 1.7, // offsets each marker's off-peak wobble so they don't move in lockstep
}));

/** Maps a 0-100 load score to a marker fill color using CONFIG's thresholds. */
function getLoadColor(load) {
  const { thresholds, colorStops } = CONFIG.congestion;
  if (load < thresholds.moderate) return colorStops.free;
  if (load < thresholds.heavy) return colorStops.moderate;
  if (load < thresholds.severe) return colorStops.heavy;
  return colorStops.severe;
}

/** Maps load to a marker radius (8-14px) so severity reads even in grayscale. */
function getLoadRadius(load) {
  return 8 + (load / 100) * 6;
}

/**
 * Creates a circle marker per intersection and returns a lookup map
 * of id -> Leaflet layer, so updateMarkerAppearance can restyle them
 * cheaply each tick (no re-render, just a style patch).
 */
function createMarkers(map, intersections = SAMPLE_INTERSECTIONS) {
  const markerLookup = {};

  intersections.forEach((point) => {
    const circle = L.circleMarker([point.lat, point.lng], {
      radius: 8,
      color: "#ffffff",
      weight: 2,
      fillColor: CONFIG.congestion.colorStops.free,
      fillOpacity: 0.9,
      className: "traffic-marker",
    }).addTo(map);

    circle.bindTooltip(point.name, { direction: "top", offset: [0, -6] });
    markerLookup[point.id] = circle;
  });

  return markerLookup;
}

/**
 * Repaints every marker's color, radius, and tooltip based on its
 * current load. Called from the clock's onTick listener in main.js.
 */
function updateMarkerAppearance(markerLookup, intersections, loads) {
  intersections.forEach((point) => {
    const marker = markerLookup[point.id];
    const load = loads[point.id];

    marker.setStyle({
      fillColor: getLoadColor(load),
      radius: getLoadRadius(load),
    });
    marker.setTooltipContent(`${point.name} — ${Math.round(load)}% load`);
  });
}