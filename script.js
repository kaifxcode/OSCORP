const $ = id => document.getElementById(id);

// Live clock in India time, updated every second
function tick() {
  const now = new Date(), zone = { timeZone: "Asia/Kolkata" };
  const day = now.toLocaleDateString("en-IN", { ...zone, weekday: "long", day: "numeric", month: "long" });
  const time = now.toLocaleTimeString("en-IN", { ...zone, hour: "2-digit", minute: "2-digit", second: "2-digit" }).toUpperCase();
  $("clock").textContent = `${day}, ${time} IST in Kannauj. Your website is open right now, even if your shop is closed.`;
}
tick();
setInterval(tick, 1000);

// Demo preview: [icon, item, item, button] for each business
const shops = {
  "Perfume shop": ["🌸", "Attar", "Perfumes", "Order on WhatsApp"],
  "Clothing store": ["👗", "New arrivals", "Offers", "Ask for sizes"],
  "Salon": ["💇", "Haircut", "Bridal", "Book a visit"],
  "Coaching centre": ["📚", "Courses", "Results", "Join a demo class"],
  "Clinic": ["🩺", "Timings", "Services", "Book appointment"],
  "Restaurant": ["🍛", "Menu", "Specials", "Order now"],
  "Grocery store": ["🛒", "Daily needs", "Offers", "Send your list"],
  "Jewellery shop": ["💍", "Gold", "Silver", "Ask today’s rate"],
  "Bakery": ["🎂", "Cakes", "Snacks", "Order a cake"],
  "Gym": ["🏋️", "Plans", "Timings", "Start a trial"],
  "Mobile shop": ["📱", "Phones", "Repairs", "Ask the price"],
  "Other": ["✨", "Products", "Services", "Message us"]
};
function message() {
  const name = $("shop").value.trim();
  const picked = $("type").value;
  const type = picked === "Other" ? $("custom").value.trim() || "Your business" : picked;
  $("custom").hidden = picked !== "Other";
  $("pName").textContent = name || "Kannauj Perfumes";
  $("pType").textContent = type;
  ["pIcon", "pOne", "pTwo", "pCta"].forEach((id, i) => $(id).textContent = shops[picked][i]);
  const text = `Hi OscorpBuilds, I want a free demo for ${name || "my shop"} (${type}).`;
  $("send").href = `https://wa.me/${CONFIG.whatsapp}?text=${encodeURIComponent(text)}`;
  $("send").target = "_blank";
}
["shop", "custom"].forEach(id => $(id).addEventListener("input", message));
$("type").addEventListener("change", () => {
  message();
  const phone = document.querySelector(".phone");
  phone.classList.remove("pop");
  void phone.offsetWidth; // restarts the animation
  phone.classList.add("pop");
});
message();

// Plan buttons open WhatsApp with the plan name
document.querySelectorAll("#prices .split > div").forEach(card => {
  const link = card.querySelector("a");
  const plan = `${card.querySelector("h3").textContent} (${card.querySelector(".price").textContent})`;
  link.href = `https://wa.me/${CONFIG.whatsapp}?text=${encodeURIComponent("Hi OscorpBuilds, I want the plan: " + plan)}`;
  link.target = "_blank";
});

// Contact links appear once config.js is filled in
const links = [];
links.push(["Call us", "tel:+917607424446"]);
if (CONFIG.whatsapp) links.push(["WhatsApp us", `https://wa.me/${CONFIG.whatsapp}`]);
if (CONFIG.instagram) links.push(["Instagram", `https://instagram.com/${CONFIG.instagram}`]);
if (links.length) {
  $("links").replaceChildren(...links.map(([label, url]) =>
    Object.assign(document.createElement("a"), { textContent: label, href: url, className: "btn", target: url.startsWith("http") ? "_blank" : "_self" })));
}

// Cursor glow
addEventListener("pointermove", e => {
  document.body.style.setProperty("--x", e.clientX + "px");
  document.body.style.setProperty("--y", e.clientY + "px");
});

// Sections slide in on scroll
const watcher = new IntersectionObserver(items => items.forEach(item => {
  if (item.isIntersecting) {
    item.target.classList.remove("hide");
    watcher.unobserve(item.target);
  }
}), { threshold: 0.15 });
document.querySelectorAll("h2, .split > div, ol li").forEach(el => {
  el.classList.add("reveal", "hide");
  watcher.observe(el);
});

// Cards tilt toward the pointer
document.querySelectorAll(".founder, .phone").forEach(card => {
  card.addEventListener("pointermove", e => {
    if (e.pointerType !== "mouse") return;
    const r = card.getBoundingClientRect();
    const x = (e.clientX - r.left) / r.width - 0.5, y = (e.clientY - r.top) / r.height - 0.5;
    card.style.transform = `perspective(900px) rotateX(${-y * 8}deg) rotateY(${x * 8}deg)`;
  });
  card.addEventListener("pointerleave", () => card.style.transform = "");
});

// Background music with a soft fade in (starts only when tapped)
const song = $("song"), music = $("music");
let fade;
music.addEventListener("click", async () => {
  clearInterval(fade);
  if (!song.paused) {
    song.pause();
    music.textContent = "♫ Play music";
    music.setAttribute("aria-pressed", "false");
    return;
  }
  try {
    song.volume = 0;
    await song.play();
    music.textContent = "❚❚ Pause music";
    music.setAttribute("aria-pressed", "true");
    fade = setInterval(() => {
      song.volume = Math.min(song.volume + 0.03, 0.5);
      if (song.volume >= 0.5) clearInterval(fade);
    }, 100);
  } catch {
    music.textContent = "Music unavailable";
  }
});

// Floating music notes in the header
const hero = document.querySelector("header");
for (let n = 0; n < 10; n++) {
  const note = Object.assign(document.createElement("span"), { className: "note", textContent: n % 2 ? "♪" : "♫" });
  note.style.cssText = `left:${n * 10 + 3}%;animation-delay:-${n * 1.3}s`;
  note.setAttribute("aria-hidden", "true");
  hero.append(note);
}
