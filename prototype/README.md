# RouteCast — prototype

A concept prototype for an app that shows **weather along your whole driving route**,
at the time you'll actually be at each point — not just a static forecast for a single city.

> Think Google Maps + Weather.com: pick a trip and a departure time, and RouteCast walks
> the forecast forward in time as you'd travel it.

## What's here

- `index.html` — the page
- `styles.css` — styling
- `data.js` — sample routes + simulated forecast data
- `app.js` — map (Leaflet + OpenStreetMap) and timeline rendering

## Try it

It's a static site — just open `index.html` in a browser, or serve the folder:

```bash
cd prototype
python3 -m http.server 8000
# then visit http://localhost:8000
```

Pick a trip (e.g. **Philadelphia → Burlington, VT**), set when you're leaving, and the
map + "Along the way" timeline update so each stop's weather lines up with your arrival time.

## Note

This is an early draft. Routes and forecasts are **sample data** to show the idea.
A production version would plug into a real routing engine (for the road path and drive
times) and a time-based weather API (for the per-stop forecast).
