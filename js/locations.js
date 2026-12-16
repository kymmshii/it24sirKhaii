// Edit this list: name, coordinates (lat, lng), search word for the GIF, and a message.
// Coordinates are approximate. In Google Maps, right-click a place to copy its exact lat/lng.
// Optional: add  gif: "https://media.giphy.com/media/XXXX/giphy.gif"  to use your own GIF.
const GIPHY_API_KEY = ""; // free key: https://developers.giphy.com  (leave empty to use gif links only)

const locations = [
  { name: "Brgy. San Miguel, Manolo Fortich", lat: 8.3560, lng: 124.8400, search: "home sweet home", msg: "My barangay, home sweet home!" },
  { name: "San Miguel Elementary School", lat: 8.3550, lng: 124.8410, search: "back to school", msg: "Where my school journey started." },
  { name: "Jollibee Manolo Fortich", lat: 8.3700, lng: 124.8610, search: "jollibee", msg: "Chickenjoy time!" },
  { name: "Northern Bukidnon State College", lat: 8.3733, lng: 124.8570, search: "college student", msg: "My college, NBSC!" },
  { name: "Watsons Manolo Fortich", lat: 8.3698, lng: 124.8643, search: "shopping", msg: "Health and beauty stop." },
  { name: "Manolo Fortich Police Station", lat: 8.3690, lng: 124.8650, search: "police salute", msg: "Keeping the town safe." },
  { name: "Manolo Fortich Municipal Hall", lat: 8.3688, lng: 124.8640, search: "city hall", msg: "The heart of the municipality." },
  { name: "Manolo Fortich National High School", lat: 8.3680, lng: 124.8600, search: "graduation", msg: "My junior and senior high school." },
  { name: "Manolo Fortich Public Market", lat: 8.3695, lng: 124.8650, search: "market", msg: "Fresh goods every day." },
  { name: "Dahilayan Adventure Park", lat: 8.2956, lng: 124.8576, search: "zipline", msg: "Ride the zipline!" }
];
