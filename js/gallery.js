// =====================================================
// gallery.js — lightbox galeri di freepage.html
// =====================================================

const galleryItems = Array.from(document.querySelectorAll("[data-gallery-item]"));
const lightbox = document.getElementById("lightbox");
const lightboxImage = document.getElementById("lightboxImage");
const lightboxCaption = document.getElementById("lightboxCaption");
const lightboxPrev = document.getElementById("lightboxPrev");
const lightboxNext = document.getElementById("lightboxNext");
const lightboxClose = document.getElementById("lightboxClose");

let galleryIndex = 0;

function openPhoto(index) {
    if (!lightbox || !lightboxImage || !lightboxCaption || galleryItems.length === 0) return;

    galleryIndex = (index + galleryItems.length) % galleryItems.length;
    const item = galleryItems[galleryIndex];
    const thumb = item.querySelector("img");

    lightboxImage.src = item.dataset.src || (thumb ? thumb.src : "");
    lightboxImage.alt = thumb ? thumb.alt : "";
    lightboxCaption.textContent = (galleryIndex + 1) + "/" + galleryItems.length + " · " + (item.dataset.caption || "");

    if (!lightbox.open) lightbox.showModal();
}

if (lightbox && galleryItems.length > 0) {
    galleryItems.forEach(function (item, index) {
        item.addEventListener("click", function () {
            openPhoto(index);
        });
    });

    if (lightboxPrev) {
        lightboxPrev.addEventListener("click", function () {
            openPhoto(galleryIndex - 1);
        });
    }

    if (lightboxNext) {
        lightboxNext.addEventListener("click", function () {
            openPhoto(galleryIndex + 1);
        });
    }

    if (lightboxClose) {
        lightboxClose.addEventListener("click", function () {
            lightbox.close();
        });
    }

    // Klik area gelap di luar foto untuk menutup
    lightbox.addEventListener("click", function (event) {
        if (event.target === lightbox) lightbox.close();
    });

    // Panah kiri/kanan di keyboard (Esc sudah otomatis menutup <dialog>)
    document.addEventListener("keydown", function (event) {
        if (!lightbox.open) return;
        if (event.key === "ArrowLeft") openPhoto(galleryIndex - 1);
        if (event.key === "ArrowRight") openPhoto(galleryIndex + 1);
    });
}
