/* RouteCast prototype — ties the sample data to a live map + timeline. */

(function () {
  "use strict";

  // --- Inline weather icons (kept self-contained, no external image calls) ---
  const ICONS = {
    sun: `<svg viewBox="0 0 64 64" fill="none"><circle cx="32" cy="32" r="13" fill="#fbbf24"/>${rays()}</svg>`,
    "sun-cloud": `<svg viewBox="0 0 64 64" fill="none"><circle cx="24" cy="24" r="10" fill="#fbbf24"/><path d="M20 44 a12 12 0 0 1 22-6 a9 9 0 0 1 2 18 H22 a9 9 0 0 1-2-12 z" fill="#e2e8f0" stroke="#cbd5e1" stroke-width="1.5"/></svg>`,
    cloud: `<svg viewBox="0 0 64 64" fill="none"><path d="M18 42 a13 13 0 0 1 25-7 a10 10 0 0 1 2 20 H20 a10 10 0 0 1-2-13 z" fill="#cbd5e1" stroke="#94a3b8" stroke-width="1.5"/></svg>`,
    fog: `<svg viewBox="0 0 64 64" fill="none"><path d="M18 36 a13 13 0 0 1 25-7 a10 10 0 0 1 2 18 H20 a10 10 0 0 1-2-11 z" fill="#cbd5e1" stroke="#94a3b8" stroke-width="1.5"/><line x1="16" y1="50" x2="48" y2="50" stroke="#94a3b8" stroke-width="3" stroke-linecap="round"/><line x1="20" y1="56" x2="44" y2="56" stroke="#cbd5e1" stroke-width="3" stroke-linecap="round"/></svg>`,
    rain: `<svg viewBox="0 0 64 64" fill="none"><path d="M18 36 a13 13 0 0 1 25-7 a10 10 0 0 1 2 18 H20 a10 10 0 0 1-2-11 z" fill="#cbd5e1" stroke="#94a3b8" stroke-width="1.5"/><g stroke="#3b82f6" stroke-width="3" stroke-linecap="round"><line x1="24" y1="50" x2="22" y2="58"/><line x1="33" y1="50" x2="31" y2="58"/><line x1="42" y1="50" x2="40" y2="58"/></g></svg>`,
    storm: `<svg viewBox="0 0 64 64" fill="none"><path d="M18 34 a13 13 0 0 1 25-7 a10 10 0 0 1 2 18 H20 a10 10 0 0 1-2-11 z" fill="#94a3b8" stroke="#64748b" stroke-width="1.5"/><path d="M34 46 l-8 10 h6 l-4 8 12 -12 h-6 l4 -6 z" fill="#fbbf24"/></svg>`,
  };
  function rays() {
    let r = "";
    for (let i = 0; i < 8; i++) {
      const a = (i * Math.PI) / 4;
      const x1 = 32 + Math.cos(a) * 18, y1 = 32 + Math.sin(a) * 18;
      const x2 = 32 + Math.cos(a) * 24, y2 = 32 + Math.sin(a) * 24;
      r += `<line x1="${x1.toFixed(1)}" y1="${y1.toFixed(1)}" x2="${x2.toFixed(1)}" y2="${y2.toFixed(1)}" stroke="#fbbf24" stroke-width="3" stroke-linecap="round"/>`;
    }
    return r;
  }

  // --- Elements ---
  const routeSelect = document.getElementById("route");
  const departInput = document.getElementById("depart");
  const form = document.getElementById("trip-form");
  const timeline = document.getElementById("timeline");
  const summaryEl = document.getElementById("summary");

  // --- Map setup ---
  const map = L.map("map", { scrollWheelZoom: false }).setView([42.0, -74.5], 6);
  L.tileLayer("https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png", {
    attribution: "© OpenStreetMap contributors",
    maxZoom: 18,
  }).addTo(map);

  let layerGroup = L.layerGroup().addTo(map);
  let markers = [];

  // --- Helpers ---
  function fmtTime(date) {
    return date.toLocaleTimeString([], { hour: "numeric", minute: "2-digit" });
  }
  function fmtDayTime(date) {
    return date.toLocaleString([], { weekday: "short", hour: "numeric", minute: "2-digit" });
  }
  function addMinutes(date, mins) {
    return new Date(date.getTime() + mins * 60000);
  }
  function toneColor(tone) {
    return { good: "#0ea5e9", ok: "#64748b", watch: "#f59e0b", alert: "#ef4444" }[tone] || "#64748b";
  }

  function getRoute() {
    return ROUTES.find((r) => r.id === routeSelect.value) || ROUTES[0];
  }
  function getDeparture() {
    const v = departInput.value;
    const d = v ? new Date(v) : new Date();
    return isNaN(d.getTime()) ? new Date() : d;
  }

  // --- Rendering ---
  function render() {
    const route = getRoute();
    const depart = getDeparture();

    layerGroup.clearLayers();
    markers = [];
    timeline.innerHTML = "";

    const latlngs = [];

    route.stops.forEach((stop, i) => {
      const w = WEATHER[stop.weather];
      const arrival = addMinutes(depart, stop.minutesFromStart);
      latlngs.push([stop.lat, stop.lng]);

      // Map marker
      const marker = L.circleMarker([stop.lat, stop.lng], {
        radius: 9,
        color: "#fff",
        weight: 2,
        fillColor: toneColor(w.tone),
        fillOpacity: 1,
      }).bindPopup(
        `<div class="mappop__city">${stop.city}</div>
         <div class="mappop__line"><span class="mappop__temp">${stop.tempF}°F</span> · ${w.label}</div>
         <div class="mappop__line">Arrive ~${fmtTime(arrival)} · ${stop.precip}% precip</div>`
      );
      marker.addTo(layerGroup);
      markers.push(marker);

      // Timeline card
      const card = document.createElement("div");
      card.className = `stop-card tone-${w.tone}`;
      card.setAttribute("role", "listitem");
      card.innerHTML = `
        <span class="dot tone-${w.tone}"></span>
        <div class="stop-card__time">${i === 0 ? "DEPART" : "~" + fmtTime(arrival)}</div>
        <div class="stop-card__city">${stop.city}</div>
        <div class="stop-card__icon">${ICONS[w.icon] || ICONS.cloud}</div>
        <div class="stop-card__temp">${stop.tempF}°</div>
        <div class="stop-card__cond">${w.label}</div>
        <div class="stop-card__meta"><span>💧 <b>${stop.precip}%</b></span><span>💨 <b>${stop.windMph}</b> mph</span></div>
      `;
      card.addEventListener("click", () => {
        document.querySelectorAll(".stop-card").forEach((c) => c.classList.remove("is-active"));
        card.classList.add("is-active");
        map.setView([stop.lat, stop.lng], 8, { animate: true });
        marker.openPopup();
      });
      timeline.appendChild(card);
    });

    // Route line
    L.polyline(latlngs, { color: "#2563eb", weight: 4, opacity: 0.7 }).addTo(layerGroup);
    map.fitBounds(L.latLngBounds(latlngs).pad(0.18));

    renderSummary(route, depart);
  }

  function renderSummary(route, depart) {
    const last = route.stops[route.stops.length - 1];
    const arrival = addMinutes(depart, last.minutesFromStart);
    const hrs = Math.floor(last.minutesFromStart / 60);
    const mins = last.minutesFromStart % 60;

    // Find the roughest stretch of the trip.
    const order = { good: 0, ok: 1, watch: 2, alert: 3 };
    let worst = route.stops[0];
    route.stops.forEach((s) => {
      if (order[WEATHER[s.weather].tone] > order[WEATHER[worst.weather].tone]) worst = s;
    });
    const worstTone = WEATHER[worst.weather].tone;
    const worstArrival = addMinutes(depart, worst.minutesFromStart);

    let alertHtml;
    if (worstTone === "alert" || worstTone === "watch") {
      alertHtml = `<div class="summary__alert">
        <span>⚠️</span>
        <span><b>Heads up near ${worst.city}</b>${WEATHER[worst.weather].label} expected around ${fmtTime(worstArrival)}. Plan for slower going through there.</span>
      </div>`;
    } else {
      alertHtml = `<div class="summary__alert is-clear">
        <span>✅</span>
        <span><b>Smooth forecast</b>No rough weather expected along this route at your departure time.</span>
      </div>`;
    }

    summaryEl.hidden = false;
    summaryEl.innerHTML = `
      <div class="summary__row"><span class="summary__label">Depart</span><span class="summary__value">${fmtDayTime(depart)}</span></div>
      <div class="summary__row"><span class="summary__label">Arrive ${last.city}</span><span class="summary__value">${fmtTime(arrival)}</span></div>
      <div class="summary__row"><span class="summary__label">Drive time</span><span class="summary__value">${hrs}h ${mins}m</span></div>
      ${alertHtml}
    `;
  }

  // --- Init ---
  function populateRoutes() {
    ROUTES.forEach((r) => {
      const opt = document.createElement("option");
      opt.value = r.id;
      opt.textContent = r.name;
      routeSelect.appendChild(opt);
    });
  }
  function defaultDeparture() {
    // Default to 9:00 AM "today" so the demo storms land in the afternoon.
    const d = new Date();
    d.setHours(9, 0, 0, 0);
    const pad = (n) => String(n).padStart(2, "0");
    return `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}T${pad(d.getHours())}:${pad(d.getMinutes())}`;
  }

  populateRoutes();
  departInput.value = defaultDeparture();

  form.addEventListener("submit", (e) => { e.preventDefault(); render(); });
  routeSelect.addEventListener("change", render);
  departInput.addEventListener("change", render);

  // Leaflet needs a sizing nudge once the panel has laid out.
  setTimeout(() => { map.invalidateSize(); render(); }, 60);
})();
