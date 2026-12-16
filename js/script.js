// Highlight the nav button of the section being viewed
const navLinks = document.querySelectorAll(".btn.nav");
const observer = new IntersectionObserver(entries => {
  entries.forEach(e => {
    if (e.isIntersecting) {
      navLinks.forEach(a => a.classList.toggle("active", a.getAttribute("href") === "#" + e.target.id));
    }
  });
}, { rootMargin: "-45% 0px -50% 0px" });
document.querySelectorAll("main, section[id]").forEach(s => observer.observe(s));

// Leaflet map
const map = L.map("map").setView([8.3695, 124.8643], 12);
L.tileLayer("https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png", {
  attribution: "&copy; OpenStreetMap contributors"
}).addTo(map);

// GIF popup
const box = document.getElementById("gifBox");
const gifImg = document.getElementById("gifImg");
const gifTitle = document.getElementById("gifTitle");
const gifMsg = document.getElementById("gifMsg");
document.getElementById("gifClose").onclick = () => (box.hidden = true);
document.addEventListener("keydown", e => { if (e.key === "Escape") box.hidden = true; });

async function getGif(loc) {
  if (loc.gif) return loc.gif;
  if (!GIPHY_API_KEY) return "";
  try {
    const url = `https://api.giphy.com/v1/gifs/search?api_key=${GIPHY_API_KEY}&q=${encodeURIComponent(loc.search)}&limit=10&rating=g`;
    const data = await (await fetch(url)).json();
    const pick = data.data[Math.floor(Math.random() * data.data.length)];
    return pick.images.downsized.url;
  } catch { return ""; }
}

async function showGif(loc) {
  gifTitle.textContent = loc.name;
  gifMsg.textContent = loc.msg;
  const src = await getGif(loc);
  gifImg.hidden = !src;
  gifImg.src = src;
  gifImg.alt = loc.search;
  box.hidden = false;
}

locations.forEach(loc => {
  L.marker([loc.lat, loc.lng]).addTo(map)
    .bindTooltip(loc.name)
    .on("click", () => showGif(loc));
});
