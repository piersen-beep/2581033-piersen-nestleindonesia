// =====================================================
// contact.js — validasi formulir di contact_us.html
// =====================================================

const form = document.getElementById("registrationForm");
const errorSummary = document.getElementById("formErrorSummary");
const successBox = document.getElementById("formSuccess");

// Tanggal lahir tidak boleh melewati hari ini
const todayISO = new Date().toISOString().split("T")[0];
form.elements.birthDate.max = todayISO;

// Pola email sederhana: teks@teks.domain (minimal 2 huruf setelah titik)
const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

// Setiap aturan mengembalikan pesan error, atau "" jika isian sudah benar
const rules = {
    fullName: function (value) {
        return value ? "" : "Full Name is required.";
    },
    nim: function (value) {
        return value ? "" : "Student ID (NIM) is required.";
    },
    email: function (value) {
        if (!value) return "Email Address is required.";
        if (!emailPattern.test(value)) return "Please enter a valid email address (e.g. name@domain.com).";
        return "";
    },
    faculty: function (value) {
        return value ? "" : "Please select your Faculty / Major.";
    },
    birthDate: function (value) {
        if (!value) return "Date of Birth is required.";
        if (value > todayISO) return "Date of Birth cannot be in the future.";
        return "";
    },
    gender: function (value) {
        return value ? "" : "Please select Male or Female.";
    },
    address: function (value) {
        return value ? "" : "Address is required.";
    },
    phone: function (value) {
        if (!value) return "Phone Number is required.";
        if (!/^\d+$/.test(value)) return "Phone Number must contain numeric digits (0-9) only.";
        if (value.length < 10) return "Phone Number must be at least 10 digits (currently " + value.length + ").";
        if (value.length > 15) return "Phone Number must be at most 15 digits.";
        return "";
    },
};

function getValue(name) {
    if (name === "gender") {
        const checked = form.querySelector('input[name="gender"]:checked');
        return checked ? checked.value : "";
    }
    return form.elements[name].value.trim();
}

function showError(name, message) {
    const errorText = document.getElementById("error-" + name);
    errorText.textContent = message;
    errorText.classList.toggle("hidden", !message);

    if (name === "gender") {
        const group = document.getElementById("genderGroup");
        group.classList.toggle("border-red-500", !!message);
        group.classList.toggle("border-transparent", !message);
        form.querySelectorAll('input[name="gender"]').forEach(function (radio) {
            radio.setAttribute("aria-invalid", message ? "true" : "false");
        });
        return;
    }

    const field = form.elements[name];
    field.setAttribute("aria-invalid", message ? "true" : "false");
    field.classList.toggle("border-red-500", !!message);
    field.classList.toggle("bg-red-50", !!message);
    field.classList.toggle("border-gray-300", !message);
}

function firstField(name) {
    return name === "gender" ? form.querySelector('input[name="gender"]') : form.elements[name];
}

// ---------- Saat tombol Kirim ditekan ----------
form.addEventListener("submit", function (event) {
    event.preventDefault();
    successBox.classList.add("hidden");

    const invalid = [];

    Object.keys(rules).forEach(function (name) {
        const message = rules[name](getValue(name));
        showError(name, message);
        if (message) invalid.push(name);
    });

    if (invalid.length > 0) {
        errorSummary.textContent =
            "Please fix " + invalid.length + " field(s) highlighted in red below before submitting.";
        errorSummary.classList.remove("hidden");
        firstField(invalid[0]).focus();
        return;
    }

    // Semua valid: tampilkan pesan sukses lalu kosongkan form
    errorSummary.classList.add("hidden");
    form.reset();
    Object.keys(rules).forEach(function (name) {
        showError(name, "");
    });
    successBox.classList.remove("hidden");
    successBox.focus();
});

// ---------- Perbarui pesan error saat pengguna memperbaiki isian ----------
Object.keys(rules).forEach(function (name) {
    const fields = name === "gender"
        ? form.querySelectorAll('input[name="gender"]')
        : [form.elements[name]];

    fields.forEach(function (field) {
        const eventName = field.tagName === "SELECT" || field.type === "radio" || field.type === "date"
            ? "change"
            : "input";

        field.addEventListener(eventName, function () {
            successBox.classList.add("hidden");
            const errorText = document.getElementById("error-" + name);
            // Hanya cek ulang kolom yang sedang menampilkan error
            if (!errorText.classList.contains("hidden")) {
                showError(name, rules[name](getValue(name)));
            }
        });
    });
});

// ---------- Tombol Kosongkan ----------
form.addEventListener("reset", function () {
    errorSummary.classList.add("hidden");
    successBox.classList.add("hidden");
    // Tunggu browser selesai mengosongkan isian, lalu hapus tanda error
    setTimeout(function () {
        Object.keys(rules).forEach(function (name) {
            showError(name, "");
        });
    }, 0);
});
