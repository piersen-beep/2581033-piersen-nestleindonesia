// =====================================================
// posts.js — mengambil data dengan Fetch API (posts.html)
// =====================================================

const NIM = "2581033";

// Aturan: 2 digit terakhir NIM sebagai angka 1–99 (07 → 7); jika 00 → post 100
function getPostId(nim) {
    const lastTwo = parseInt(nim.slice(-2), 10);
    return lastTwo === 0 ? 100 : lastTwo;
}

const postId = getPostId(NIM);
const API_URL = "https://jsonplaceholder.typicode.com/posts/" + postId;

const postState = document.getElementById("postState");

document.getElementById("nimValue").textContent = NIM;
document.getElementById("lastTwoValue").textContent = NIM.slice(-2);
document.getElementById("postIdValue").textContent = postId;
document.getElementById("endpoint").textContent = API_URL;


// ---------- Tampilan: loading ----------
function showLoading() {
    postState.innerHTML = `
        <div class="flex items-center gap-3 rounded-2xl bg-white p-6 text-gray-600 shadow-sm ring-1 ring-black/5">
            <span class="h-5 w-5 animate-spin rounded-full border-2 border-green-700 border-t-transparent"></span>
            Memuat data post #${postId}…
        </div>`;
}

// ---------- Tampilan: data post ----------
// Data dari API dimasukkan dengan textContent (bukan innerHTML) agar aman
function showPost(post) {
    postState.innerHTML = `
        <article class="overflow-hidden rounded-2xl bg-white shadow-sm ring-1 ring-black/5 transition duration-300 hover:shadow-lg">
            <div class="flex flex-wrap items-center gap-3 bg-[#16708D] px-6 py-4 text-white">
                <span class="rounded-full bg-white px-3 py-1 text-sm font-bold text-[#16708D]">Post ID: <span data-field="id"></span></span>
                <span class="text-sm text-blue-100">User ID: <span data-field="userId"></span></span>
            </div>
            <div class="p-6 md:p-8">
                <p class="mb-2 text-sm font-semibold uppercase tracking-wide text-green-700">Title</p>
                <h2 data-field="title" class="mb-6 text-2xl font-bold leading-snug first-letter:uppercase md:text-3xl"></h2>
                <p class="mb-2 text-sm font-semibold uppercase tracking-wide text-green-700">Body</p>
                <p data-field="body" class="whitespace-pre-line text-lg leading-relaxed text-gray-700 first-letter:uppercase"></p>
            </div>
            <div class="border-t border-gray-100 px-6 py-4 text-sm text-gray-500">
                Berhasil dimuat pukul <span data-field="time"></span>
            </div>
        </article>`;

    postState.querySelector('[data-field="id"]').textContent = post.id;
    postState.querySelector('[data-field="userId"]').textContent = post.userId;
    postState.querySelector('[data-field="title"]').textContent = post.title;
    postState.querySelector('[data-field="body"]').textContent = post.body;
    postState.querySelector('[data-field="time"]').textContent =
        new Date().toLocaleTimeString("id-ID", { hour: "2-digit", minute: "2-digit" });
}

// ---------- Tampilan: error ----------
function showError(message) {
    postState.innerHTML = `
        <div class="rounded-2xl border border-red-200 bg-red-50 p-6 text-red-800" role="alert">
            <p class="mb-1 text-lg font-bold">Gagal memuat post</p>
            <p data-field="message" class="mb-5"></p>
            <button id="retryButton" type="button"
                    class="rounded-full bg-red-700 px-6 py-3 font-semibold text-white transition duration-200 hover:bg-red-600 active:scale-95">
                Coba Lagi
            </button>
        </div>`;

    postState.querySelector('[data-field="message"]').textContent = message;
    document.getElementById("retryButton").addEventListener("click", loadPost);
}


// ---------- Ambil data ----------
async function loadPost() {
    showLoading();

    try {
        const response = await fetch(API_URL);

        if (!response.ok) {
            throw new Error("Server membalas dengan status " + response.status + ". Post mungkin tidak ditemukan.");
        }

        const post = await response.json();

        if (!post || !post.id) {
            throw new Error("Post #" + postId + " tidak ditemukan.");
        }

        showPost(post);
    } catch (error) {
        const message = error instanceof TypeError
            ? "Tidak dapat terhubung ke server. Periksa koneksi internet lalu coba lagi."
            : error.message;
        showError(message);
    }
}

loadPost();
