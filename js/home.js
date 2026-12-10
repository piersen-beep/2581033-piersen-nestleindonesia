// =====================================================
// home.js — khusus index.html
// 1) Slider hero   2) Filter produk   3) Demo pencarian lowongan
// =====================================================

// ---------- 1) SLIDER HERO ----------
const slides = document.querySelectorAll(".slide");
const dots = document.querySelectorAll("#slideDots button");
const slideNumber = document.getElementById("slideNumber");
const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

let currentSlide = 0;
let autoplayTimer = null;

function pad(number) {
    return String(number).padStart(2, "0");
}

function showSlide(index) {
    // Modulo membuat slider berputar: setelah slide terakhir kembali ke slide pertama
    currentSlide = (index + slides.length) % slides.length;

    slides.forEach(function (slide, i) {
        const active = i === currentSlide;
        slide.classList.toggle("opacity-100", active);
        slide.classList.toggle("opacity-0", !active);
        slide.classList.toggle("pointer-events-none", !active);
        slide.inert = !active; // link di slide tersembunyi tidak bisa difokus
    });

    dots.forEach(function (dot, i) {
        const active = i === currentSlide;
        dot.classList.toggle("bg-white", active);
        dot.classList.toggle("bg-white/40", !active);
        dot.setAttribute("aria-current", active ? "true" : "false");
    });

    slideNumber.textContent = pad(currentSlide + 1) + " / " + pad(slides.length);
}

function restartAutoplay() {
    clearInterval(autoplayTimer);
    if (!reduceMotion) {
        autoplayTimer = setInterval(function () {
            showSlide(currentSlide + 1);
        }, 7000);
    }
}

document.getElementById("prevSlide").addEventListener("click", function () {
    showSlide(currentSlide - 1);
    restartAutoplay();
});

document.getElementById("nextSlide").addEventListener("click", function () {
    showSlide(currentSlide + 1);
    restartAutoplay();
});

dots.forEach(function (dot, i) {
    dot.addEventListener("click", function () {
        showSlide(i);
        restartAutoplay();
    });
});

showSlide(0);
restartAutoplay();


// ---------- 2) FILTER PRODUK ----------
const filterButtons = document.querySelectorAll("[data-filter]");
const productItems = document.querySelectorAll("#productList [data-category]");
const productEmpty = document.getElementById("productEmpty");

function applyFilter(filter) {
    let visibleCount = 0;

    productItems.forEach(function (item) {
        const categories = item.dataset.category.split(" ");
        const match = filter === "semua" || categories.includes(filter);
        item.classList.toggle("hidden", !match);
        if (match) visibleCount++;
    });

    filterButtons.forEach(function (button) {
        const active = button.dataset.filter === filter;
        button.classList.toggle("bg-white", active);
        button.classList.toggle("text-gray-900", active);
        button.setAttribute("aria-pressed", String(active));
    });

    productEmpty.classList.toggle("hidden", visibleCount > 0);
}

filterButtons.forEach(function (button) {
    button.addEventListener("click", function () {
        applyFilter(button.dataset.filter);
    });
});

document.getElementById("showAllProducts").addEventListener("click", function () {
    applyFilter("semua");
});


// ---------- 3) DEMO PENCARIAN LOWONGAN ----------
const jobForm = document.getElementById("jobSearch");
const jobKeyword = document.getElementById("jobKeyword");
const jobNote = document.getElementById("jobNote");

jobForm.addEventListener("submit", function (event) {
    event.preventDefault();

    const keyword = jobKeyword.value.trim();

    jobNote.textContent = keyword
        ? 'Pencarian "' + keyword + '" hanya tampilan demo: fitur lowongan tidak terhubung ke sistem karier di proyek ini.'
        : "Ketik kata kunci posisi terlebih dahulu.";

    jobNote.classList.remove("hidden");
});
