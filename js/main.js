// =====================================================
// main.js — dipakai di SEMUA halaman
// 1) Menu mobile   2) Tombol kembali ke atas
// =====================================================

// ---------- 1) MENU MOBILE ----------
const menuButton = document.getElementById("menuButton");
const mobileMenu = document.getElementById("mobileMenu");
const menuIcon = document.getElementById("menuIcon");

function setMenu(open) {
    // "hidden" dan "flex" ditukar supaya flex-col + gap berlaku saat menu terbuka
    mobileMenu.classList.toggle("hidden", !open);
    mobileMenu.classList.toggle("flex", open);

    menuButton.setAttribute("aria-expanded", String(open));
    menuButton.setAttribute("aria-label", open ? "Tutup menu" : "Buka menu");
    menuIcon.textContent = open ? "✕" : "☰";
}

if (menuButton && mobileMenu) {
    menuButton.addEventListener("click", function () {
        setMenu(mobileMenu.classList.contains("hidden"));
    });

    // Tutup menu setelah salah satu link diklik
    mobileMenu.querySelectorAll("a").forEach(function (link) {
        link.addEventListener("click", function () {
            setMenu(false);
        });
    });

    // Tutup menu jika layar diperlebar ke ukuran tablet/desktop atau tombol Esc ditekan
    window.addEventListener("resize", function () {
        if (window.innerWidth >= 768) setMenu(false);
    });

    document.addEventListener("keydown", function (event) {
        if (event.key === "Escape") setMenu(false);
    });
}


// ---------- 2) TOMBOL KEMBALI KE ATAS ----------
const backToTop = document.getElementById("backToTop");

if (backToTop) {
    function updateBackToTop() {
        const show = window.scrollY > 600;

        backToTop.classList.toggle("opacity-0", !show);
        backToTop.classList.toggle("translate-y-4", !show);
        backToTop.classList.toggle("pointer-events-none", !show);
        backToTop.tabIndex = show ? 0 : -1;
    }

    window.addEventListener("scroll", updateBackToTop, { passive: true });
    updateBackToTop();

    backToTop.addEventListener("click", function () {
        window.scrollTo({ top: 0, behavior: "smooth" });
    });
}
