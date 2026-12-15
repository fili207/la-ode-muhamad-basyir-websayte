// menunggu sampai seluruh struktur  HTML selesai di baca  oleh browser
// sebelom javaskrip di jalankan

document.addEventListener("DOMContentLoaded", () => {

    // Tahun otomatis 
    document.querySelectorAll(".current-year").forEach((item) => {
        item.textContent = new Date().getFullYear();
    });

    // Menu navigasi HP
    const menuButton = document.querySelector(".menu-toggle");
    const navigation = document.querySelector(".main-nav");

    if (menuButton && navigation) {
        menuButton.addEventListener("click", () => {
            const isOpen = navigation.classList.toggle("open");
            menuButton.setAttribute("aria-expanded", String(isOpen));
            menuButton.textContent = isOpen ? "✕" : "☰";
        });
    }

    // Animasi halaman
    const revealItems = document.querySelectorAll(".reveal");

    if ("IntersectionObserver" in window) {
        const observer = new IntersectionObserver((entries, obs) => {
            entries.forEach((entry) => {
                if (entry.isIntersecting) {
                    entry.target.classList.add("visible");
                    obs.unobserve(entry.target);
                }
            });
        }, { threshold: 0.12 });

        revealItems.forEach((item) => observer.observe(item));
    } else {
        revealItems.forEach((item) => item.classList.add("visible"));
    }

    // Formulir komitmen bagian kontak
    const form = document.getElementById("commitmentForm");

    if (!form) return;

    const nameInput = document.getElementById("nama");
    const emailInput = document.getElementById("email");
    const actionInput = document.getElementById("aksi");
    const agreeInput = document.getElementById("setuju");
    const resultBox = document.getElementById("formResult");

    function showError(id, message) {
        document.getElementById(id).textContent = message;
    }

    form.addEventListener("submit", (event) => {
        event.preventDefault();

        ["namaError", "emailError", "aksiError", "setujuError"]
            .forEach(id => showError(id, ""));

        resultBox.classList.remove("show");

        const name = nameInput.value.trim();
        const email = emailInput.value.trim();
        const action = actionInput.value;

        let valid = true;

        if (name.length < 20) {
            showError("namaError", "Nama minimal 20 karakter.");
            valid = false;
        }

        const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

        if (!emailPattern.test(email)) {
            showError("emailError", "Email tidak valid.");
            valid = false;
        }

        if (action === "") {
            showError("aksiError", "Silakan pilih komitmen.");
            valid = false;
        }

        if (!agreeInput.checked) {
            showError("setujuError", "Centang persetujuan terlebih dahulu.");
            valid = false;
        }

        if (!valid) return;

        resultBox.textContent =
            "Terima kasih, " + name +
            "! Komitmen kamu: " + action +
            ". Semoga bisa kamu jalankan mulai hari ini.";

        resultBox.classList.add("show");

        form.reset();
    });

});
