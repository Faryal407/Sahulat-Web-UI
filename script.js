/* ========== 1. DATA (all stored in JavaScript, no JSON file) ========== */
const AREAS = ["Gulshan-e-Iqbal", "North Nazimabad", "DHA", "Clifton", "Saddar"];
const TIME_SLOTS = ["9:00 AM – 12:00 PM", "12:00 PM – 3:00 PM", "3:00 PM – 6:00 PM", "6:00 PM – 9:00 PM"];

const SERVICES = [
  { name: "Electrician", icon: "fa-bolt", text: "Wiring, fans, switches" },
  { name: "Plumber", icon: "fa-faucet-drip", text: "Leaks, taps, pipes" },
  { name: "AC Repair", icon: "fa-snowflake", text: "Service, gas, repair" },
  { name: "Cleaning", icon: "fa-broom", text: "Deep home cleaning" },
  { name: "Carpenter", icon: "fa-hammer", text: "Furniture & fittings" },
  { name: "Painter", icon: "fa-paint-roller", text: "Interior & exterior" }
];

const PROVIDERS = [
  { id: 1, name: "Muhammad Imran", category: "Electrician", description: "Home wiring, circuit repair, fan and light installation.", experience: 8, rating: 4.8, priceMin: 800, priceMax: 3500, areas: ["Gulshan-e-Iqbal", "North Nazimabad"], verified: true, availability: "Mon – Sat, 9 AM – 8 PM", image: "https://randomuser.me/api/portraits/men/32.jpg" },
  { id: 2, name: "Zubair Ahmed", category: "Electrician", description: "UPS, generator and load-shedding backup solutions.", experience: 5, rating: 4.4, priceMin: 1000, priceMax: 4000, areas: ["DHA", "Clifton"], verified: true, availability: "Daily, 10 AM – 9 PM", image: "https://randomuser.me/api/portraits/men/41.jpg" },
  { id: 3, name: "Rashid Mehmood", category: "Plumber", description: "Leakage fixing, tap and geyser fitting, drain cleaning.", experience: 10, rating: 4.7, priceMin: 700, priceMax: 3000, areas: ["Saddar", "Clifton", "DHA"], verified: true, availability: "Mon – Sun, 8 AM – 7 PM", image: "https://randomuser.me/api/portraits/men/52.jpg" },
  { id: 4, name: "Kashif Ali", category: "Plumber", description: "Bathroom fittings, water tank and pipeline work.", experience: 6, rating: 4.3, priceMin: 600, priceMax: 2800, areas: ["Gulshan-e-Iqbal", "North Nazimabad"], verified: false, availability: "Mon – Sat, 9 AM – 6 PM", image: "https://randomuser.me/api/portraits/men/46.jpg" },
  { id: 5, name: "Faisal Cooling Care", category: "AC Repair", description: "AC service, gas refill, installation and repair.", experience: 9, rating: 4.9, priceMin: 1500, priceMax: 6000, areas: ["DHA", "Clifton", "Saddar"], verified: true, availability: "Daily, 9 AM – 10 PM", image: "https://randomuser.me/api/portraits/men/60.jpg" },
  { id: 6, name: "Tariq Hussain", category: "AC Repair", description: "Split and window AC servicing at fair prices.", experience: 4, rating: 4.2, priceMin: 1200, priceMax: 4500, areas: ["Gulshan-e-Iqbal", "North Nazimabad"], verified: true, availability: "Mon – Sat, 10 AM – 8 PM", image: "https://randomuser.me/api/portraits/men/67.jpg" },
  { id: 7, name: "Sana Home Cleaners", category: "Cleaning", description: "Deep cleaning for homes, kitchens and bathrooms.", experience: 6, rating: 4.8, priceMin: 2500, priceMax: 9000, areas: ["DHA", "Clifton", "Gulshan-e-Iqbal"], verified: true, availability: "Daily, 8 AM – 6 PM", image: "https://randomuser.me/api/portraits/women/44.jpg" },
  { id: 8, name: "Nadia Khatoon", category: "Cleaning", description: "Sofa, carpet and regular house cleaning.", experience: 3, rating: 4.5, priceMin: 1800, priceMax: 6000, areas: ["North Nazimabad", "Saddar"], verified: false, availability: "Mon – Fri, 9 AM – 5 PM", image: "https://randomuser.me/api/portraits/women/68.jpg" },
  { id: 9, name: "Usman Woodworks", category: "Carpenter", description: "Custom wardrobes, doors, beds and repairs.", experience: 12, rating: 4.7, priceMin: 1500, priceMax: 15000, areas: ["Gulshan-e-Iqbal", "Saddar", "North Nazimabad"], verified: true, availability: "Mon – Sat, 9 AM – 7 PM", image: "https://randomuser.me/api/portraits/men/75.jpg" },
  { id: 10, name: "Bilal Hussain", category: "Carpenter", description: "Door and window repair, shelves, kitchen cabinets.", experience: 7, rating: 4.4, priceMin: 1000, priceMax: 8000, areas: ["DHA", "Clifton"], verified: true, availability: "Mon – Sat, 10 AM – 6 PM", image: "https://randomuser.me/api/portraits/men/78.jpg" },
  { id: 11, name: "Ali Raza Painters", category: "Painter", description: "Interior and exterior painting, polish, wall design.", experience: 11, rating: 4.6, priceMin: 5000, priceMax: 40000, areas: ["Clifton", "DHA", "Saddar"], verified: true, availability: "Daily, 8 AM – 6 PM", image: "https://randomuser.me/api/portraits/men/83.jpg" },
  { id: 12, name: "Hamza Colors", category: "Painter", description: "Quick touch-ups and full-room painting.", experience: 4, rating: 4.2, priceMin: 3500, priceMax: 25000, areas: ["Gulshan-e-Iqbal", "North Nazimabad"], verified: false, availability: "Mon – Sat, 9 AM – 6 PM", image: "https://randomuser.me/api/portraits/men/91.jpg" }
];

const STORAGE_KEY = "sahulat_bookings";

/* ========== 2. HELPERS ========== */
const $ = (id) => document.getElementById(id);
const HTML_ENTITIES = {
  "&": "&amp;",
  "<": "&lt;",
  ">": "&gt;",
  '"': "&quot;",
  "'": "&#39;"
};
const escapeHTML = (value) =>
  String(value).replace(/[&<>"']/g, (character) => HTML_ENTITIES[character]);
const formatPrice = (p) => `PKR ${p.min.toLocaleString()} – ${p.max.toLocaleString()}`;
const priceOf = (p) => formatPrice({ min: p.priceMin, max: p.priceMax });
const getProvider = (id) => PROVIDERS.find((p) => p.id === Number(id));
const initials = (name) =>
  name
    .split(" ")
    .slice(0, 2)
    .map((word) => word[0])
    .join("")
    .toUpperCase();

function fillSelect(select, items, placeholder) {
  select.innerHTML = `<option value="">${placeholder}</option>` + items.map((i) => `<option value="${escapeHTML(i)}">${escapeHTML(i)}</option>`).join("");
}

/* LocalStorage (wrapped in try/catch so errors never break the page) */
function loadBookings() {
  try {
    const stored = JSON.parse(localStorage.getItem(STORAGE_KEY));
    return Array.isArray(stored) ? stored : [];
  } catch {
    return [];
  }
}
function saveBookings(list) {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(list));
    return true;
  } catch {
    Swal.fire("Storage error", "Could not save your booking in this browser.", "error");
    return false;
  }
}

/* Form validation messages */
function setError(input, message) {
  input.classList.toggle("!border-[#c0392b]", Boolean(message));
  const small = input.parentElement.querySelector(".error");
  if (small) {
    small.textContent = message || "";
  }
  return !message;
}

/* ========== 3. SERVICES + CATEGORY CARDS ========== */
function renderServices() {
  $("serviceGrid").innerHTML = SERVICES.map((s) => `
    <div class="service-card cursor-pointer rounded-[20px] border border-border/80 bg-white p-7 text-center shadow-[0_10px_30px_rgba(15,42,74,.07)] transition hover:-translate-y-1 hover:border-fresh" data-service="${s.name}" tabindex="0" role="button">
      <i class="fa-solid ${s.icon} mx-auto mb-4 grid h-[68px] w-[68px] place-items-center rounded-[20px] bg-gradient-to-br from-mint to-[#dff1e4] text-[1.9rem] text-green shadow-[0_8px_18px_rgba(30,122,62,.08)]"></i><h3 class="text-[1.08rem] font-bold text-ink">${s.name}</h3><p class="mt-1 text-[0.9rem] text-[#5b6878]">${s.text}</p>
    </div>`).join("");
}

function goToProviders(service) {
  $("categoryFilter").value = service;
  applyFilters();
  $("providers").scrollIntoView({ behavior: "smooth" });
}

/* ========== 4. PROVIDER LIST + FILTERS ========== */
function providerCard(p) {
  return `
    <article class="provider-card cursor-pointer flex flex-col gap-[10px] rounded-[20px] border border-border/80 bg-white p-5 shadow-[0_12px_32px_rgba(15,42,74,.09)] transition hover:-translate-y-1 hover:border-fresh">
      <div class="p-head flex items-center gap-3">
        <div class="avatar provider-avatar grid h-12 w-12 flex-shrink-0 place-items-center rounded-full bg-gradient-to-br from-green to-fresh font-bold text-white shadow-[0_8px_18px_rgba(30,122,62,.18)]">
          <span class="avatar-fallback">${initials(p.name)}</span>
          <img class="provider-photo" src="${escapeHTML(p.image)}" alt="Profile photo of ${escapeHTML(p.name)}" loading="lazy" />
        </div>
        <div><h3 class="text-[1.05rem] font-bold text-ink">${escapeHTML(p.name)}</h3>
          ${p.verified ? '<span class="badge inline-flex items-center gap-1 rounded-full bg-[#e4f4e9] px-[10px] py-[3px] text-[0.75rem] font-semibold text-green"><i class="fa-solid fa-circle-check"></i> Verified</span>' : '<span class="badge no inline-flex items-center gap-1 rounded-full bg-[#fff3d6] px-[10px] py-[3px] text-[0.75rem] font-semibold text-[#8a6100]">Not verified</span>'}
        </div>
      </div>
      <div class="meta flex flex-col gap-1 text-[0.9rem]">
        <span><i class="fa-solid fa-screwdriver-wrench mr-1 w-[18px] text-blue"></i>${p.category}</span>
        <span><i class="fa-solid fa-briefcase mr-1 w-[18px] text-blue"></i>${p.experience} years experience</span>
        <span><i class="fa-solid fa-star mr-1 w-[18px] text-blue"></i><span class="stars font-bold text-[#e0a100]">${p.rating}</span> / 5</span>
        <span><i class="fa-solid fa-money-bill mr-1 w-[18px] text-blue"></i>${priceOf(p)}</span>
        <span><i class="fa-solid fa-location-dot mr-1 w-[18px] text-blue"></i>${p.areas.join(", ")}</span>
      </div>
      <div class="card-actions mt-auto flex gap-[10px]">
        <button class="btn btn-outline flex-1 rounded-xl border-2 border-green bg-white px-[10px] py-[9px] font-semibold text-green hover:bg-green hover:text-white" data-view="${p.id}">View Profile</button>
        <button class="btn btn-primary flex-1 rounded-xl bg-green px-[10px] py-[9px] font-semibold text-white hover:bg-fresh" data-book="${p.id}">Book Now</button>
      </div>
    </article>`;
}

function applyFilters() {
  const query = $("searchInput").value.trim().toLowerCase();
  const category = $("categoryFilter").value;
  const area = $("areaFilter").value;

  const result = PROVIDERS.filter((p) =>
    (!query || p.name.toLowerCase().includes(query) || p.category.toLowerCase().includes(query)) &&
    (!category || p.category === category) &&
    (!area || p.areas.includes(area))
  );

  $("providerGrid").innerHTML = result.map(providerCard).join("");
  $("providerEmpty").classList.toggle("hidden", result.length > 0);
  $("resultCount").textContent = `${result.length} provider${result.length === 1 ? "" : "s"} found`;
}

function clearFilters() {
  $("searchInput").value = "";
  $("categoryFilter").value = "";
  $("areaFilter").value = "";
  applyFilters();
}

/* ========== 5. PROFILE MODAL ========== */
function openProfile(id) {
  const p = getProvider(id);
  if (!p) return;
  $("profileContent").innerHTML = `
    <div class="p-head profile-header mb-3 flex items-center gap-3">
      <div class="avatar grid h-12 w-12 flex-shrink-0 place-items-center rounded-full bg-green font-bold text-white">${initials(p.name)}</div>
      <div><h3 id="profileName" class="profile-name text-ink">${escapeHTML(p.name)}</h3>
      ${p.verified ? '<span class="badge inline-flex items-center gap-1 rounded-full bg-[#e4f4e9] px-[10px] py-[3px] text-[0.75rem] font-semibold text-green"><i class="fa-solid fa-circle-check"></i> Verified</span>' : '<span class="badge no inline-flex items-center gap-1 rounded-full bg-[#fff3d6] px-[10px] py-[3px] text-[0.75rem] font-semibold text-[#8a6100]">Not verified</span>'}</div>
    </div>
    <p class="profile-description mb-[10px]">${escapeHTML(p.description)}</p>
    <div class="profile-row flex justify-between gap-3 border-b border-border py-[10px] text-[0.95rem]"><span class="text-[#5b6878]">Service</span><span class="font-semibold text-right">${p.category}</span></div>
    <div class="profile-row flex justify-between gap-3 border-b border-border py-[10px] text-[0.95rem]"><span class="text-[#5b6878]">Experience</span><span class="font-semibold text-right">${p.experience} years</span></div>
    <div class="profile-row flex justify-between gap-3 border-b border-border py-[10px] text-[0.95rem]"><span class="text-[#5b6878]">Rating</span><span class="stars font-bold text-[#e0a100] text-right">★ ${p.rating} / 5</span></div>
    <div class="profile-row flex justify-between gap-3 border-b border-border py-[10px] text-[0.95rem]"><span class="text-[#5b6878]">Price range</span><span class="font-semibold text-right">${priceOf(p)}</span></div>
    <div class="profile-row flex justify-between gap-3 border-b border-border py-[10px] text-[0.95rem]"><span class="text-[#5b6878]">Areas served</span><span class="font-semibold text-right">${p.areas.join(", ")}</span></div>
    <div class="profile-row flex justify-between gap-3 border-b border-border py-[10px] text-[0.95rem]"><span class="text-[#5b6878]">Availability</span><span class="font-semibold text-right">${p.availability}</span></div>
    <div class="profile-row flex justify-between gap-3 border-b border-border py-[10px] text-[0.95rem]"><span class="text-[#5b6878]">Verified</span><span class="font-semibold text-right">${p.verified ? "Yes" : "Not yet"}</span></div>
    <button class="btn btn-primary btn-block profile-book-button mt-4 inline-flex w-full items-center justify-center gap-2 rounded-xl bg-green px-5 py-[11px] font-semibold text-white hover:bg-fresh" data-book="${p.id}">Book Now</button>`;
  $("profileModal").classList.remove("hidden");
  $("closeModal").focus();
}
const closeProfile = () => {
  $("profileModal").classList.add("hidden");
};

/* ========== 6. BOOKING FORM ========== */
function updateProviderOptions(selectedId = "") {
  const service = $("bookService").value;
  const list = PROVIDERS.filter((p) => !service || p.category === service);
  $("bookProvider").innerHTML = `<option value="">Select provider</option>` +
    list.map((p) => `<option value="${p.id}">${escapeHTML(p.name)} (${p.category})</option>`).join("");
  $("bookProvider").value = selectedId;
}

function startBooking(providerId) {
  const p = getProvider(providerId);
  if (!p) return;
  closeProfile();
  $("bookService").value = p.category;
  updateProviderOptions(String(p.id));
  $("booking").scrollIntoView({ behavior: "smooth" });
}

function validateBooking() {
  let ok = true;
  const name = $("custName"), phone = $("custPhone"), service = $("bookService");
  const provider = $("bookProvider"), area = $("bookArea"), date = $("bookDate"), time = $("bookTime");

  ok = setError(name, name.value.trim().length < 3 ? "Please enter your full name (min 3 letters)." : "") && ok;

  // Pakistani mobile formats: 03XX-XXXXXXX, 03XXXXXXXXX, +923XXXXXXXXX
  const phoneRegex = /^(\+92|0092|92|0)3\d{2}-?\d{7}$/;
  ok = setError(phone, phoneRegex.test(phone.value.trim()) ? "" : "Enter a valid Pakistani number, e.g. 0312-3456789.") && ok;

  ok = setError(service, service.value ? "" : "Please select a service.") && ok;
  ok = setError(provider, provider.value ? "" : "Please select a provider.") && ok;
  ok = setError(area, area.value ? "" : "Please select your area.") && ok;

  // Provider must serve the selected area
  const p = getProvider(provider.value);
  if (p && area.value && !p.areas.includes(area.value)) {
    ok = setError(area, `${p.name} does not serve ${area.value}. Try: ${p.areas.join(", ")}.`) && ok;
  }

  // Date must not be in the past
  const today = new Date();
  today.setHours(0, 0, 0, 0);
  const chosen = date.value ? new Date(date.value + "T00:00:00") : null;
  ok = setError(date, !chosen ? "Please choose a date." : chosen < today ? "Past dates are not allowed." : "") && ok;

  ok = setError(time, time.value ? "" : "Please select a time slot.") && ok;
  return ok;
}

async function handleBookingSubmit(e) {
  e.preventDefault();
  if (!validateBooking()) {
    Swal.fire({ icon: "error", title: "Please check the form", text: "Some fields are missing or invalid.", confirmButtonColor: "#1E7A3E" });
    return;
  }
  const p = getProvider($("bookProvider").value);
  const booking = {
    id: Date.now(),
    customer: $("custName").value.trim(),
    phone: $("custPhone").value.trim(),
    service: $("bookService").value,
    providerName: p.name,
    area: $("bookArea").value,
    date: $("bookDate").value,
    time: $("bookTime").value,
    notes: $("bookNotes").value.trim(),
    status: "Pending"
  };

  const confirm = await Swal.fire({
    title: "Confirm your booking?",
    html: `<b>${escapeHTML(booking.service)}</b> with ${escapeHTML(booking.providerName)}<br>${booking.date}, ${booking.time}<br>${escapeHTML(booking.area)}`,
    icon: "question", showCancelButton: true, confirmButtonText: "Yes, book it", confirmButtonColor: "#1E7A3E", cancelButtonColor: "#6b7280"
  });
  if (!confirm.isConfirmed) return;

  const bookings = loadBookings();
  bookings.unshift(booking);
  if (!saveBookings(bookings)) return;
  $("bookingForm").reset();
  updateProviderOptions();
  renderBookings();
  await Swal.fire({ icon: "success", title: "Booking saved!", text: "Your booking is now in My Bookings.", confirmButtonColor: "#1E7A3E" });
  $("my-bookings").scrollIntoView({ behavior: "smooth" });
}

/* ========== 7. MY BOOKINGS ========== */
function renderBookings() {
  const bookings = loadBookings();
  $("bookingEmpty").classList.toggle("hidden", bookings.length > 0);
  $("bookingList").innerHTML = bookings.map((b) => `
    <article class="booking-card cursor-pointer flex flex-col gap-2 rounded-[20px] border border-border/80 bg-white p-5 shadow-[0_12px_32px_rgba(15,42,74,.09)]">
      <div class="booking-top flex items-center justify-between gap-2"><h3 class="text-[1.05rem] font-bold text-ink">${escapeHTML(b.service)}</h3><span class="chip ${b.status === "Cancelled" ? "bg-[#fde2e2] text-[#b42318]" : b.status === "Completed" ? "bg-[#dcfce7] text-green" : b.status === "Confirmed" ? "bg-[#dbeafe] text-blue" : "bg-[#fff3d6] text-[#8a6100]"} rounded-full px-3 py-[3px] text-[0.78rem] font-bold">${b.status}</span></div>
      <div class="meta flex flex-col gap-1 text-[0.9rem]">
        <span><i class="fa-solid fa-user mr-1 w-[18px] text-blue"></i>${escapeHTML(b.customer)}</span>
        <span><i class="fa-solid fa-user-gear mr-1 w-[18px] text-blue"></i>${escapeHTML(b.providerName)}</span>
        <span><i class="fa-solid fa-calendar mr-1 w-[18px] text-blue"></i>${b.date}</span>
        <span><i class="fa-solid fa-clock mr-1 w-[18px] text-blue"></i>${b.time}</span>
        <span><i class="fa-solid fa-location-dot mr-1 w-[18px] text-blue"></i>${escapeHTML(b.area)}</span>
      </div>
      ${b.status === "Cancelled" || b.status === "Completed" ? "" : `<button class="btn btn-danger mt-[6px] inline-flex items-center justify-center gap-2 rounded-xl border-2 border-[#c0392b] bg-white px-5 py-[11px] font-semibold text-[#c0392b] hover:bg-[#c0392b] hover:text-white" data-cancel="${b.id}"><i class="fa-solid fa-ban"></i> Cancel Booking</button>`}
    </article>`).join("");
}

async function cancelBooking(id) {
  const result = await Swal.fire({
    title: "Cancel this booking?", text: "This action cannot be undone.", icon: "warning",
    showCancelButton: true, confirmButtonText: "Yes, cancel it", cancelButtonText: "Keep it",
    confirmButtonColor: "#c0392b", cancelButtonColor: "#6b7280"
  });
  if (!result.isConfirmed) return;
  const bookings = loadBookings().map((b) => (b.id === Number(id) ? { ...b, status: "Cancelled" } : b));
  if (!saveBookings(bookings)) return;
  renderBookings();
  Swal.fire({ icon: "success", title: "Booking cancelled", timer: 1600, showConfirmButton: false });
}

/* ========== 8. CONTACT FORM (frontend demo only) ========== */
function handleContactSubmit(e) {
  e.preventDefault();
  const name = $("cName"), email = $("cEmail"), msg = $("cMsg");
  let ok = true;
  ok = setError(name, name.value.trim().length < 3 ? "Please enter your name." : "") && ok;
  ok = setError(email, /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email.value.trim()) ? "" : "Enter a valid email address.") && ok;
  ok = setError(msg, msg.value.trim().length < 10 ? "Message must be at least 10 characters." : "") && ok;
  if (!ok) return;
  e.target.reset();
  Swal.fire({ icon: "success", title: "Thank you!", text: "This is a frontend demo, so your message was not sent to a server.", confirmButtonColor: "#1E7A3E" });
}

function updateThemeButton(theme) {
  const isDark = theme === "dark";
  $("themeIcon").className = `fa-solid ${isDark ? "fa-sun" : "fa-moon"}`;
  $("themeLabel").textContent = isDark ? "Light mode" : "Dark mode";
  $("themeToggle").setAttribute("aria-label", `Switch to ${isDark ? "light" : "dark"} mode`);
  $("themeToggle").setAttribute("aria-pressed", String(isDark));
}

/* ========== 9. INIT + EVENTS ========== */
function init() {
  renderServices();
  fillSelect($("categoryFilter"), SERVICES.map((s) => s.name), "All services");
  fillSelect($("areaFilter"), AREAS, "All areas");
  fillSelect($("bookService"), SERVICES.map((s) => s.name), "Select service");
  fillSelect($("bookArea"), AREAS, "Select area");
  fillSelect($("bookTime"), TIME_SLOTS, "Select time slot");
  updateProviderOptions();
  applyFilters();
  renderBookings();

  const initialTheme = document.documentElement.dataset.theme === "dark" ? "dark" : "light";
  updateThemeButton(initialTheme);
  $("themeToggle").addEventListener("click", () => {
    const theme = document.documentElement.dataset.theme === "dark" ? "light" : "dark";
    document.documentElement.dataset.theme = theme;
    updateThemeButton(theme);
    try {
      localStorage.setItem("sahulat_theme", theme);
    } catch (error) {
      console.error("Could not save the theme preference.", error);
      Swal.fire({
        icon: "warning",
        title: "Theme not saved",
        text: "Your theme changed for this visit, but could not be saved in this browser.",
        confirmButtonColor: "#1E7A3E"
      });
    }
  });

  Swal.fire({
    icon: "success",
    title: "Welcome to Sahulat!",
    text: "Your trusted home services partner.",
    confirmButtonColor: "#1E7A3E"
  });

  // Block past dates in the date picker
  const today = new Date();
  const localDate = `${today.getFullYear()}-${String(today.getMonth() + 1).padStart(2, "0")}-${String(today.getDate()).padStart(2, "0")}`;
  $("bookDate").min = localDate;

  // Mobile menu
  const menuButton = $("menuBtn");
  const navLinks = $("navLinks");
  const menuIcon = menuButton.querySelector("i");
  const closeMenu = () => {
    navLinks.classList.remove("open");
    menuButton.setAttribute("aria-expanded", "false");
    menuButton.setAttribute("aria-label", "Open menu");
    menuIcon.classList.replace("fa-xmark", "fa-bars");
  };

  $("menuBtn").addEventListener("click", () => {
    const isOpen = navLinks.classList.toggle("open");
    menuButton.setAttribute("aria-expanded", String(isOpen));
    menuButton.setAttribute("aria-label", isOpen ? "Close menu" : "Open menu");
    menuIcon.classList.toggle("fa-bars", !isOpen);
    menuIcon.classList.toggle("fa-xmark", isOpen);
  });
  navLinks.addEventListener("click", (e) => {
    if (e.target.closest("a")) {
      closeMenu();
    }
  });
  document.addEventListener("click", (e) => {
    if (!e.target.closest(".navbar")) {
      closeMenu();
    }
  });
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") {
      closeMenu();
    }
  });
  window.addEventListener("resize", () => {
    if (window.innerWidth > 860) {
      closeMenu();
    }
  });

  // Filters
  ["searchInput", "categoryFilter", "areaFilter"].forEach((id) => $(id).addEventListener("input", applyFilters));
  $("clearFilters").addEventListener("click", clearFilters);
  $("providerGrid").addEventListener("error", (e) => {
    if (e.target.classList.contains("provider-photo")) {
      e.target.remove();
    }
  }, true);

  // Hero search
  $("heroSearchForm").addEventListener("submit", (e) => {
    e.preventDefault();
    $("searchInput").value = $("heroSearch").value;
    applyFilters();
    $("providers").scrollIntoView({ behavior: "smooth" });
  });

  // Service cards (click or Enter key)
  const serviceClick = (e) => {
    const card = e.target.closest("[data-service]");
    if (card) {
      goToProviders(card.dataset.service);
    }
  };
  $("serviceGrid").addEventListener("click", serviceClick);
  $("serviceGrid").addEventListener("keydown", (e) => {
    if (e.key === "Enter") {
      serviceClick(e);
    }
  });

  // Category cards
  $("categoryGrid").addEventListener("click", (e) => {
    const card = e.target.closest("[data-cat]");
    if (!card) {
      return;
    }
    if (card.dataset.cat === "home") {
      $("services").scrollIntoView({ behavior: "smooth" });
      return;
    }
    Swal.fire({ icon: "info", title: "Coming soon", text: `${card.querySelector("h3").textContent} will be added in a future update. Home Services is available now!`, confirmButtonColor: "#1E7A3E" });
  });

  // Provider buttons (cards + modal)
  document.addEventListener("click", (e) => {
    const view = e.target.closest("[data-view]");
    const book = e.target.closest("[data-book]");
    const cancel = e.target.closest("[data-cancel]");

    if (view) {
      openProfile(view.dataset.view);
    }
    if (book) {
      startBooking(book.dataset.book);
    }
    if (cancel) {
      cancelBooking(cancel.dataset.cancel);
    }
  });

  // Modal close
  $("closeModal").addEventListener("click", closeProfile);
  $("profileModal").addEventListener("click", (e) => { if (e.target === $("profileModal")) closeProfile(); });
  document.addEventListener("keydown", (e) => { if (e.key === "Escape") closeProfile(); });

  // Booking form
  $("bookService").addEventListener("change", () => updateProviderOptions());
  $("bookingForm").addEventListener("submit", handleBookingSubmit);
  $("contactForm").addEventListener("submit", handleContactSubmit);
}

document.addEventListener("DOMContentLoaded", init);

