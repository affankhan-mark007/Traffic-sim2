/**
 * congestionModel.js
 * Pure functions that turn "what time is it" into "how loaded is this
 * intersection right now". Kept separate from rendering/rerouting so
 * the model itself can be tweaked or swapped without touching either.
 */

/**
 * Computes a 0-100 congestion load for one intersection at the current
 * simulated time. Off-peak, load stays low with a gentle per-marker
 * wobble. Inside a peak window, load ramps up toward the window's
 * midpoint and back down, scaled by that intersection's own
 * congestionFactor (how bad it gets relative to other junctions).
 */
function computeRawLoad(intersection, clockSnapshot) {
  const { isPeak, activeWindow, minutesSinceMidnight } = clockSnapshot;

  // Smooth per-marker wobble so off-peak markers don't all move in lockstep.
  const wobble = (Math.sin(minutesSinceMidnight * 0.15 + intersection._seed) + 1) * 7; // 0-14
  const baseline = 16 + wobble;

  if (!isPeak) {
    return Math.min(100, baseline);
  }

  const mid = (activeWindow.startMin + activeWindow.endMin) / 2;
  const halfWidth = (activeWindow.endMin - activeWindow.startMin) / 2;
  const proximity = 1 - Math.min(1, Math.abs(minutesSinceMidnight - mid) / halfWidth); // 0 at edges, 1 at center

  const peakLoad = proximity * intersection.congestionFactor * 100;
  return Math.round(Math.min(100, Math.max(baseline, peakLoad)));
}

/** Computes raw loads for every intersection, keyed by id. */
function computeAllRawLoads(intersections, clockSnapshot) {
  const loads = {};
  intersections.forEach((i) => {
    loads[i.id] = computeRawLoad(i, clockSnapshot);
  });
  return loads;
}