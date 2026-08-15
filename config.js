/**
 * config.js
 * Central place to tune the simulation without touching logic files.
 * Times are expressed in minutes-since-midnight (0-1439) to keep
 * comparisons cheap and timezone-free.
 */

const CONFIG = {
  // Map defaults — swap in your own city's center/zoom.
  map: {
    center: [12.9716, 77.5946], // e.g. Bengaluru; replace with your area
    zoom: 13,
    tileUrl: "https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png",
    tileAttribution: "&copy; OpenStreetMap contributors",
  },

  // Peak-hour windows: 9AM-12PM and 4PM-7PM.
  peakWindows: [
    { label: "Morning peak", startMin: 9 * 60, endMin: 12 * 60 },
    { label: "Evening peak", startMin: 16 * 60, endMin: 19 * 60 },
  ],

  // Congestion load -> marker color. Load is a 0-100 score per intersection.
  congestion: {
    thresholds: {
      moderate: 35, // load >= this is "moderate"
      heavy: 60,    // load >= this is "heavy"
      severe: 80,   // load >= this is "severe"
    },
    colorStops: {
      free: "#22c55e",     // green
      moderate: "#eab308", // amber
      heavy: "#f97316",    // orange
      severe: "#ef4444",   // red
    },
  },

  // Dynamic rerouting: shifts excess load from overloaded intersections
  // to nearby ones that still have spare capacity.
  rerouting: {
    overloadThreshold: 75,       // load above this triggers a reroute search
    spareCapacityThreshold: 55,  // neighbors below this are treated as having room
    maxNeighborDistanceKm: 8,    // only reroute within this radius
    redistributionFraction: 0.4, // fraction of excess moved per tick
    maxRecipients: 2,            // spread excess across at most N neighbors
  },

  // Simulation clock settings.
  clock: {
    startMin: 6 * 60,       // sim starts at 06:00
    tickRealMs: 1000,       // wall-clock ms between ticks
    defaultSpeedMultiplier: 60, // 1 real second = 60 simulated seconds by default
  },
};