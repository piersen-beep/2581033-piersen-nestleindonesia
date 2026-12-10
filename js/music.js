// =====================================================
// music.js — pemutar musik di freepage.html
// Memastikan hanya 1 lagu diputar pada satu waktu
// =====================================================

const musicPlayers = Array.from(document.querySelectorAll("[data-music-player]"));

function setCardPlaying(player, isPlaying) {
    const card = player.closest("[data-music-card]");
    const statusBadge = card ? card.querySelector("[data-music-status]") : null;

    if (card) {
        card.classList.toggle("ring-2", isPlaying);
        card.classList.toggle("ring-green-700", isPlaying);
        card.classList.toggle("ring-1", !isPlaying);
        card.classList.toggle("ring-black/5", !isPlaying);
    }

    if (statusBadge) {
        statusBadge.classList.toggle("hidden", !isPlaying);
    }
}

function showAudioError(player) {
    const wrapper = player.parentElement;
    if (!wrapper || wrapper.querySelector("[data-music-error]")) return;

    const note = document.createElement("p");
    note.setAttribute("data-music-error", "");
    note.className = "mt-2 text-xs text-red-700";
    note.textContent = "File audio tidak dapat dimuat. Pastikan folder audio/ berada satu folder dengan freepage.html.";
    wrapper.appendChild(note);
}

musicPlayers.forEach(function (player) {
    player.addEventListener("play", function () {
        // Jeda lagu lain agar suara tidak bertumpuk
        musicPlayers.forEach(function (other) {
            if (other !== player && !other.paused) {
                other.pause();
            }
        });
        setCardPlaying(player, true);
    });

    player.addEventListener("pause", function () {
        setCardPlaying(player, false);
    });

    player.addEventListener("ended", function () {
        setCardPlaying(player, false);
    });

    const source = player.querySelector("source");
    if (source) {
        source.addEventListener("error", function () {
            setCardPlaying(player, false);
            showAudioError(player);
        });
    }
});
