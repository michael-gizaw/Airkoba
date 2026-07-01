export type Airport = {
  code: string; // IATA
  city: string;
  name: string;
  country: string;
  lat: number;
  lon: number;
};

// Major commercial airports, spread across regions so random routes feel
// global. Coordinates are approximate (sufficient for great-circle math).
export const AIRPORTS: Airport[] = [
  // North America
  { code: "JFK", city: "New York", name: "John F. Kennedy International", country: "United States", lat: 40.64, lon: -73.78 },
  { code: "EWR", city: "Newark", name: "Newark Liberty International", country: "United States", lat: 40.69, lon: -74.17 },
  { code: "LAX", city: "Los Angeles", name: "Los Angeles International", country: "United States", lat: 33.94, lon: -118.41 },
  { code: "SFO", city: "San Francisco", name: "San Francisco International", country: "United States", lat: 37.62, lon: -122.38 },
  { code: "ORD", city: "Chicago", name: "O'Hare International", country: "United States", lat: 41.98, lon: -87.9 },
  { code: "MIA", city: "Miami", name: "Miami International", country: "United States", lat: 25.79, lon: -80.29 },
  { code: "ATL", city: "Atlanta", name: "Hartsfield-Jackson International", country: "United States", lat: 33.64, lon: -84.43 },
  { code: "DFW", city: "Dallas", name: "Dallas/Fort Worth International", country: "United States", lat: 32.9, lon: -97.04 },
  { code: "SEA", city: "Seattle", name: "Seattle-Tacoma International", country: "United States", lat: 47.45, lon: -122.31 },
  { code: "BOS", city: "Boston", name: "Logan International", country: "United States", lat: 42.36, lon: -71.01 },
  { code: "DEN", city: "Denver", name: "Denver International", country: "United States", lat: 39.86, lon: -104.67 },
  { code: "IAD", city: "Washington", name: "Dulles International", country: "United States", lat: 38.95, lon: -77.46 },
  { code: "HNL", city: "Honolulu", name: "Daniel K. Inouye International", country: "United States", lat: 21.32, lon: -157.92 },
  { code: "YYZ", city: "Toronto", name: "Toronto Pearson International", country: "Canada", lat: 43.68, lon: -79.63 },
  { code: "YVR", city: "Vancouver", name: "Vancouver International", country: "Canada", lat: 49.19, lon: -123.18 },
  { code: "MEX", city: "Mexico City", name: "Benito Juárez International", country: "Mexico", lat: 19.44, lon: -99.07 },
  { code: "CUN", city: "Cancún", name: "Cancún International", country: "Mexico", lat: 21.04, lon: -86.87 },
  // South America
  { code: "GRU", city: "São Paulo", name: "Guarulhos International", country: "Brazil", lat: -23.44, lon: -46.47 },
  { code: "GIG", city: "Rio de Janeiro", name: "Galeão International", country: "Brazil", lat: -22.81, lon: -43.25 },
  { code: "EZE", city: "Buenos Aires", name: "Ministro Pistarini International", country: "Argentina", lat: -34.82, lon: -58.54 },
  { code: "SCL", city: "Santiago", name: "Arturo Merino Benítez International", country: "Chile", lat: -33.39, lon: -70.79 },
  { code: "BOG", city: "Bogotá", name: "El Dorado International", country: "Colombia", lat: 4.7, lon: -74.15 },
  { code: "LIM", city: "Lima", name: "Jorge Chávez International", country: "Peru", lat: -12.02, lon: -77.11 },
  { code: "PTY", city: "Panama City", name: "Tocumen International", country: "Panama", lat: 9.07, lon: -79.38 },
  // Europe
  { code: "LHR", city: "London", name: "Heathrow", country: "United Kingdom", lat: 51.47, lon: -0.45 },
  { code: "LGW", city: "London", name: "Gatwick", country: "United Kingdom", lat: 51.15, lon: -0.18 },
  { code: "CDG", city: "Paris", name: "Charles de Gaulle", country: "France", lat: 49.01, lon: 2.55 },
  { code: "AMS", city: "Amsterdam", name: "Schiphol", country: "Netherlands", lat: 52.31, lon: 4.76 },
  { code: "FRA", city: "Frankfurt", name: "Frankfurt Airport", country: "Germany", lat: 50.04, lon: 8.56 },
  { code: "MUC", city: "Munich", name: "Munich Airport", country: "Germany", lat: 48.35, lon: 11.79 },
  { code: "ZRH", city: "Zurich", name: "Zurich Airport", country: "Switzerland", lat: 47.46, lon: 8.55 },
  { code: "VIE", city: "Vienna", name: "Vienna International", country: "Austria", lat: 48.11, lon: 16.57 },
  { code: "MAD", city: "Madrid", name: "Adolfo Suárez Madrid-Barajas", country: "Spain", lat: 40.47, lon: -3.57 },
  { code: "BCN", city: "Barcelona", name: "Josep Tarradellas Barcelona-El Prat", country: "Spain", lat: 41.3, lon: 2.08 },
  { code: "LIS", city: "Lisbon", name: "Humberto Delgado", country: "Portugal", lat: 38.77, lon: -9.13 },
  { code: "FCO", city: "Rome", name: "Fiumicino", country: "Italy", lat: 41.8, lon: 12.24 },
  { code: "MXP", city: "Milan", name: "Malpensa", country: "Italy", lat: 45.63, lon: 8.72 },
  { code: "CPH", city: "Copenhagen", name: "Copenhagen Airport", country: "Denmark", lat: 55.62, lon: 12.65 },
  { code: "ARN", city: "Stockholm", name: "Arlanda", country: "Sweden", lat: 59.65, lon: 17.92 },
  { code: "OSL", city: "Oslo", name: "Gardermoen", country: "Norway", lat: 60.19, lon: 11.1 },
  { code: "HEL", city: "Helsinki", name: "Helsinki-Vantaa", country: "Finland", lat: 60.32, lon: 24.96 },
  { code: "DUB", city: "Dublin", name: "Dublin Airport", country: "Ireland", lat: 53.42, lon: -6.27 },
  { code: "IST", city: "Istanbul", name: "Istanbul Airport", country: "Türkiye", lat: 41.26, lon: 28.74 },
  { code: "ATH", city: "Athens", name: "Eleftherios Venizelos", country: "Greece", lat: 37.94, lon: 23.94 },
  { code: "WAW", city: "Warsaw", name: "Chopin Airport", country: "Poland", lat: 52.17, lon: 20.97 },
  { code: "PRG", city: "Prague", name: "Václav Havel Airport", country: "Czechia", lat: 50.1, lon: 14.26 },
  { code: "KEF", city: "Reykjavík", name: "Keflavík International", country: "Iceland", lat: 63.98, lon: -22.61 },
  // Middle East & Africa
  { code: "DXB", city: "Dubai", name: "Dubai International", country: "United Arab Emirates", lat: 25.25, lon: 55.36 },
  { code: "AUH", city: "Abu Dhabi", name: "Zayed International", country: "United Arab Emirates", lat: 24.44, lon: 54.65 },
  { code: "DOH", city: "Doha", name: "Hamad International", country: "Qatar", lat: 25.27, lon: 51.61 },
  { code: "TLV", city: "Tel Aviv", name: "Ben Gurion International", country: "Israel", lat: 32.01, lon: 34.89 },
  { code: "CAI", city: "Cairo", name: "Cairo International", country: "Egypt", lat: 30.12, lon: 31.41 },
  { code: "CMN", city: "Casablanca", name: "Mohammed V International", country: "Morocco", lat: 33.37, lon: -7.59 },
  { code: "LOS", city: "Lagos", name: "Murtala Muhammed International", country: "Nigeria", lat: 6.58, lon: 3.32 },
  { code: "ADD", city: "Addis Ababa", name: "Bole International", country: "Ethiopia", lat: 8.98, lon: 38.8 },
  { code: "NBO", city: "Nairobi", name: "Jomo Kenyatta International", country: "Kenya", lat: -1.32, lon: 36.93 },
  { code: "JNB", city: "Johannesburg", name: "O.R. Tambo International", country: "South Africa", lat: -26.14, lon: 28.25 },
  { code: "CPT", city: "Cape Town", name: "Cape Town International", country: "South Africa", lat: -33.96, lon: 18.6 },
  // Asia
  { code: "HND", city: "Tokyo", name: "Haneda", country: "Japan", lat: 35.55, lon: 139.78 },
  { code: "NRT", city: "Tokyo", name: "Narita International", country: "Japan", lat: 35.77, lon: 140.39 },
  { code: "KIX", city: "Osaka", name: "Kansai International", country: "Japan", lat: 34.43, lon: 135.24 },
  { code: "ICN", city: "Seoul", name: "Incheon International", country: "South Korea", lat: 37.46, lon: 126.44 },
  { code: "PEK", city: "Beijing", name: "Beijing Capital International", country: "China", lat: 40.08, lon: 116.58 },
  { code: "PVG", city: "Shanghai", name: "Pudong International", country: "China", lat: 31.14, lon: 121.81 },
  { code: "HKG", city: "Hong Kong", name: "Hong Kong International", country: "Hong Kong", lat: 22.31, lon: 113.91 },
  { code: "TPE", city: "Taipei", name: "Taoyuan International", country: "Taiwan", lat: 25.08, lon: 121.23 },
  { code: "SIN", city: "Singapore", name: "Changi", country: "Singapore", lat: 1.36, lon: 103.99 },
  { code: "BKK", city: "Bangkok", name: "Suvarnabhumi", country: "Thailand", lat: 13.69, lon: 100.75 },
  { code: "KUL", city: "Kuala Lumpur", name: "Kuala Lumpur International", country: "Malaysia", lat: 2.75, lon: 101.71 },
  { code: "CGK", city: "Jakarta", name: "Soekarno-Hatta International", country: "Indonesia", lat: -6.13, lon: 106.66 },
  { code: "MNL", city: "Manila", name: "Ninoy Aquino International", country: "Philippines", lat: 14.51, lon: 121.02 },
  { code: "DEL", city: "Delhi", name: "Indira Gandhi International", country: "India", lat: 28.57, lon: 77.1 },
  { code: "BOM", city: "Mumbai", name: "Chhatrapati Shivaji Maharaj International", country: "India", lat: 19.09, lon: 72.87 },
  { code: "BLR", city: "Bengaluru", name: "Kempegowda International", country: "India", lat: 13.2, lon: 77.71 },
  { code: "HAN", city: "Hanoi", name: "Noi Bai International", country: "Vietnam", lat: 21.21, lon: 105.8 },
  { code: "SGN", city: "Ho Chi Minh City", name: "Tan Son Nhat International", country: "Vietnam", lat: 10.82, lon: 106.65 },
  // Oceania
  { code: "SYD", city: "Sydney", name: "Kingsford Smith", country: "Australia", lat: -33.95, lon: 151.18 },
  { code: "MEL", city: "Melbourne", name: "Melbourne Airport", country: "Australia", lat: -37.67, lon: 144.84 },
  { code: "BNE", city: "Brisbane", name: "Brisbane Airport", country: "Australia", lat: -27.38, lon: 153.12 },
  { code: "AKL", city: "Auckland", name: "Auckland Airport", country: "New Zealand", lat: -37.01, lon: 174.79 },
];
