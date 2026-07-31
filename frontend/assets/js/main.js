/**
 * Weather Dashboard — main.js
 *
 * Sets data-temp attribute on weather cards/forecast items so the
 * dynamic temperature CSS theme updates automatically.
 *
 * Temperature bands (°C):
 *   ≤ 0         → "freezing"
 *   1  – 10     → "cold"
 *   11 – 17     → "cool"
 *   18 – 24     → "mild"
 *   25 – 30     → "warm"
 *   31 – 37     → "hot"
 *   ≥ 38        → "scorching"
 */

/**
 * Map a temperature (°C) to a CSS data-temp band name.
 * @param {number} celsius
 * @returns {string}
 */
function tempBand(celsius) {
  if (celsius <= 0)  return "freezing";
  if (celsius <= 10) return "cold";
  if (celsius <= 17) return "cool";
  if (celsius <= 24) return "mild";
  if (celsius <= 30) return "warm";
  if (celsius <= 37) return "hot";
  return "scorching";
}

/**
 * Apply the temperature theme to an element.
 * @param {HTMLElement} el
 * @param {number} celsius
 */
function applyTempTheme(el, celsius) {
  el.dataset.temp = tempBand(celsius);
}

// Example: wire up after a search returns data.
// Replace this block with real API integration.
document.addEventListener("DOMContentLoaded", () => {
  const form       = document.getElementById("city-search-form");
  const errorEl    = document.getElementById("search-error");
  const currentCard = document.getElementById("current-card");

  form?.addEventListener("submit", (e) => {
    e.preventDefault();
    const city = document.getElementById("city-input")?.value.trim();
    if (!city) {
      errorEl.textContent = "Please enter a city name.";
      return;
    }
    errorEl.textContent = "";

    // TODO: replace with real fetch() call to /api/weather?city=...
    // Simulated response for UI demonstration:
    const mockTemp = Math.round(Math.random() * 55 - 5); // -5 … 50
    document.getElementById("current-city").textContent     = city;
    document.getElementById("current-condition").textContent = "Partly cloudy";
    document.getElementById("current-temp").textContent     = `${mockTemp} °C`;
    document.getElementById("current-humidity").textContent  = "62%";
    document.getElementById("current-wind").textContent      = "14 km/h NW";

    applyTempTheme(currentCard, mockTemp);
  });
});
