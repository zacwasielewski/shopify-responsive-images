/*
 * RouteCast sample data.
 *
 * Each route is an ordered list of stops along a drive. For every stop we know:
 *   - where it is (lat/lng) so we can draw it on the map
 *   - how long into the trip you reach it (minutesFromStart)
 *   - what the weather looks like there (simulated for this demo)
 *
 * Arrival times are computed at runtime from your chosen departure time, so the
 * forecast you see lines up with when you'd actually be passing through.
 */

const WEATHER = {
  sunny:        { label: "Sunny",            icon: "sun",      tone: "good"  },
  mostlySunny:  { label: "Mostly Sunny",     icon: "sun-cloud", tone: "good" },
  partlyCloudy: { label: "Partly Cloudy",    icon: "sun-cloud", tone: "good" },
  cloudy:       { label: "Cloudy",           icon: "cloud",    tone: "ok"    },
  fog:          { label: "Fog",              icon: "fog",      tone: "ok"    },
  showers:      { label: "Passing Showers",  icon: "rain",     tone: "watch" },
  rain:         { label: "Rain",             icon: "rain",     tone: "watch" },
  heavyRain:    { label: "Heavy Rain",       icon: "rain",     tone: "alert" },
  storms:       { label: "Thunderstorms",    icon: "storm",    tone: "alert" },
};

const ROUTES = [
  {
    id: "phl-btv",
    name: "Philadelphia, PA → Burlington, VT",
    summaryHint: "A clear-sky start that drives straight into afternoon mountain storms.",
    stops: [
      { city: "Philadelphia, PA", lat: 39.9526, lng: -75.1652, minutesFromStart: 0,   weather: "sunny",        tempF: 82, precip: 5,  windMph: 6  },
      { city: "Allentown, PA",    lat: 40.6084, lng: -75.4902, minutesFromStart: 65,  weather: "mostlySunny",  tempF: 80, precip: 10, windMph: 8  },
      { city: "Scranton, PA",     lat: 41.4090, lng: -75.6624, minutesFromStart: 125, weather: "partlyCloudy", tempF: 77, precip: 20, windMph: 9  },
      { city: "Binghamton, NY",   lat: 42.0987, lng: -75.9180, minutesFromStart: 195, weather: "cloudy",       tempF: 74, precip: 35, windMph: 10 },
      { city: "Albany, NY",       lat: 42.6526, lng: -73.7562, minutesFromStart: 285, weather: "storms",       tempF: 71, precip: 70, windMph: 16 },
      { city: "Rutland, VT",      lat: 43.6106, lng: -72.9726, minutesFromStart: 360, weather: "heavyRain",    tempF: 66, precip: 80, windMph: 14 },
      { city: "Burlington, VT",   lat: 44.4759, lng: -73.2121, minutesFromStart: 420, weather: "showers",      tempF: 68, precip: 45, windMph: 11 },
    ],
  },
  {
    id: "sf-la",
    name: "San Francisco, CA → Los Angeles, CA",
    summaryHint: "Coastal fog burns off into a warm, dry run down the Central Valley.",
    stops: [
      { city: "San Francisco, CA", lat: 37.7749, lng: -122.4194, minutesFromStart: 0,   weather: "fog",          tempF: 58, precip: 0, windMph: 12 },
      { city: "San Jose, CA",      lat: 37.3382, lng: -121.8863, minutesFromStart: 60,  weather: "partlyCloudy", tempF: 67, precip: 0, windMph: 7  },
      { city: "Gilroy, CA",        lat: 37.0058, lng: -121.5683, minutesFromStart: 95,  weather: "mostlySunny",  tempF: 74, precip: 0, windMph: 6  },
      { city: "Coalinga, CA",      lat: 36.1397, lng: -120.3601, minutesFromStart: 180, weather: "sunny",        tempF: 88, precip: 0, windMph: 9  },
      { city: "Bakersfield, CA",   lat: 35.3733, lng: -119.0187, minutesFromStart: 255, weather: "sunny",        tempF: 95, precip: 0, windMph: 8  },
      { city: "Santa Clarita, CA", lat: 34.3917, lng: -118.5426, minutesFromStart: 330, weather: "mostlySunny",  tempF: 86, precip: 0, windMph: 10 },
      { city: "Los Angeles, CA",   lat: 34.0522, lng: -118.2437, minutesFromStart: 375, weather: "partlyCloudy", tempF: 79, precip: 5, windMph: 7  },
    ],
  },
  {
    id: "chi-bna",
    name: "Chicago, IL → Nashville, TN",
    summaryHint: "Dry through Indiana, then a band of showers waits near the Kentucky line.",
    stops: [
      { city: "Chicago, IL",      lat: 41.8781, lng: -87.6298, minutesFromStart: 0,   weather: "partlyCloudy", tempF: 70, precip: 10, windMph: 13 },
      { city: "Lafayette, IN",    lat: 40.4167, lng: -86.8753, minutesFromStart: 120, weather: "cloudy",       tempF: 73, precip: 25, windMph: 11 },
      { city: "Indianapolis, IN", lat: 39.7684, lng: -86.1581, minutesFromStart: 180, weather: "cloudy",       tempF: 75, precip: 30, windMph: 10 },
      { city: "Louisville, KY",   lat: 38.2527, lng: -85.7585, minutesFromStart: 290, weather: "showers",      tempF: 76, precip: 55, windMph: 9  },
      { city: "Bowling Green, KY",lat: 36.9685, lng: -86.4808, minutesFromStart: 365, weather: "rain",         tempF: 74, precip: 65, windMph: 12 },
      { city: "Nashville, TN",    lat: 36.1627, lng: -86.7816, minutesFromStart: 425, weather: "showers",      tempF: 77, precip: 50, windMph: 8  },
    ],
  },
];
