// INTERNSHIP JOURNEY — pencarian menyeluruh dan 20 hari kegiatan (2 peserta per tanggal).
const activityList = document.getElementById("activityList");
const searchInput = document.getElementById("searchInput");
const monthFilter = document.getElementById("monthFilter");
const studentFilter = document.getElementById("studentFilter");
const emptyState = document.getElementById("emptyState");

function formatDate(dateString){
  return new Date(dateString + "T00:00:00").toLocaleDateString("id-ID",{
    weekday:"long", day:"numeric", month:"long", year:"numeric"
  });
}
function escapeHTML(value){
  return String(value ?? "").replace(/[&<>"']/g, char => ({
    "&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#039;"
  }[char]));
}
function searchableText(item){
  return [
    item.student, item.activity, item.description, item.result,
    item.date, item.day, item.division
  ].join(" ").toLocaleLowerCase("id-ID");
}
function renderActivities(){
  const query = searchInput.value.trim().toLocaleLowerCase("id-ID");
  const month = monthFilter.value;
  const student = studentFilter.value;

  // Satukan catatan dua peserta pada tanggal yang sama agar tampil 20 hari, bukan 40 kartu.
  const byDate = new Map();
  activities.forEach(item => {
    if(!byDate.has(item.date)) byDate.set(item.date, []);
    byDate.get(item.date).push(item);
  });

  const filteredDays = [...byDate.entries()]
    .sort(([dateA],[dateB]) => dateA.localeCompare(dateB))
    .map(([date, entries]) => {
      let visibleEntries = entries.filter(item =>
        (student === "all" || item.student === student) &&
        (!query || searchableText(item).includes(query))
      );
      const dateMatches = !query || [date, entries[0]?.day, formatDate(date)].join(" ").toLocaleLowerCase("id-ID").includes(query);
      if(dateMatches && visibleEntries.length === 0) {
        visibleEntries = entries.filter(item => student === "all" || item.student === student);
      }
      return {date, entries:visibleEntries};
    })
    .filter(day => day.entries.length > 0 && (month === "all" || day.date.startsWith(month)));

  activityList.innerHTML = filteredDays.map(day => `
    <article class="activity-card">
      <div class="activity-top">
        <span class="activity-date">${escapeHTML(formatDate(day.date))}</span>
        <span class="student-pill">${day.entries.length} peserta</span>
      </div>
      <div class="day-entries">
        ${day.entries.map(item => `
          <section class="student-entry">
            <div class="entry-person">${escapeHTML(item.student)}</div>
            <h3>${escapeHTML(item.activity)}</h3>
            <p><b>Deskripsi:</b> ${escapeHTML(item.description)}</p>
            <p class="result"><b>Hasil:</b> ${escapeHTML(item.result)}</p>
            <p class="entry-division"><b>Divisi:</b> ${escapeHTML(item.division || "Sesuai penugasan")}</p>
          </section>`).join("")}
      </div>
    </article>`).join("");

  emptyState.hidden = filteredDays.length !== 0;
  const resultLabel = document.getElementById("searchResultCount");
  if(resultLabel) resultLabel.textContent = `${filteredDays.length} hari ditemukan`;
  document.getElementById("entryCount").textContent = byDate.size;
}
[searchInput,monthFilter,studentFilter].forEach(el => {
  el.addEventListener("input",renderActivities);
  el.addEventListener("change",renderActivities);
});
renderActivities();

const menuToggle = document.getElementById("menuToggle");
const mainNav = document.getElementById("mainNav");
menuToggle.addEventListener("click",()=>{
  const opened = mainNav.classList.toggle("open");
  menuToggle.setAttribute("aria-expanded",String(opened));
  menuToggle.textContent = opened ? "×" : "☰";
});
document.querySelectorAll(".nav-link").forEach(link=>link.addEventListener("click",()=>{
  mainNav.classList.remove("open");menuToggle.setAttribute("aria-expanded","false");menuToggle.textContent="☰";
}));

const themeToggle = document.getElementById("themeToggle");
themeToggle.addEventListener("click",()=>{
  document.body.classList.toggle("dark");
  const dark = document.body.classList.contains("dark");
  themeToggle.textContent = dark ? "☀" : "☾";
  themeToggle.setAttribute("aria-label",dark ? "Gunakan tema terang" : "Gunakan tema gelap");
});

const lightbox = document.getElementById("lightbox");
const lightboxImage = document.getElementById("lightboxImage");
document.querySelectorAll(".gallery-item").forEach(item=>item.addEventListener("click",()=>{
  lightboxImage.src = item.dataset.image;
  lightbox.classList.add("open");
  lightbox.setAttribute("aria-hidden","false");
}));
function closeLightbox(){lightbox.classList.remove("open");lightbox.setAttribute("aria-hidden","true");lightboxImage.src="";}
document.getElementById("closeLightbox").addEventListener("click",closeLightbox);
lightbox.addEventListener("click",event=>{if(event.target===lightbox)closeLightbox();});
document.addEventListener("keydown",event=>{if(event.key==="Escape")closeLightbox();});

const backToTop = document.getElementById("backToTop");
window.addEventListener("scroll",()=>{
  backToTop.classList.toggle("show",window.scrollY>450);
},{passive:true});
backToTop.addEventListener("click",()=>window.scrollTo({top:0,behavior:"smooth"}));

const sections = document.querySelectorAll("main section[id]");
const navLinks = document.querySelectorAll(".nav-link");
const observer = new IntersectionObserver(entries=>{
  entries.forEach(entry=>{
    if(entry.isIntersecting){
      navLinks.forEach(link=>link.classList.toggle("active",link.getAttribute("href")==="#"+entry.target.id));
    }
  });
},{rootMargin:"-35% 0px -55% 0px"});
sections.forEach(section=>observer.observe(section));
