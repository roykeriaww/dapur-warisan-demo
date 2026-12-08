
const menuToggle = document.getElementById("menuToggle");
const navMenu = document.getElementById("navMenu");

// MENU TELEFON
if (menuToggle && navMenu) {
  menuToggle.addEventListener("click", () => {
    navMenu.classList.toggle("active");
    menuToggle.textContent = navMenu.classList.contains("active") ? "✕" : "☰";
  });

  navMenu.querySelectorAll("a").forEach(link => {
    link.addEventListener("click", () => {
      navMenu.classList.remove("active");
      menuToggle.textContent = "☰";
    });
  });
}

// NOMBOR WHATSAPP RESTORAN
const RESTAURANT_WHATSAPP = "60123456789";

// TEMPAHAN WHATSAPP
const whatsappButton = document.getElementById("whatsappButton");

if (whatsappButton) {
  whatsappButton.addEventListener("click", event => {
    event.preventDefault();

    const message =
      "Hai Dapur Warisan! Saya ingin bertanya tentang tempahan meja.";

    const url = `https://wa.me/${RESTAURANT_WHATSAPP}?text=${encodeURIComponent(message)}`;

    window.open(url, "_blank");
  });
}

// BORANG TEMPAHAN MEJA
const reservationForm = document.getElementById("reservationForm");

if (reservationForm) {
  reservationForm.addEventListener("submit", event => {
    event.preventDefault();

    const name = document.getElementById("customerName").value.trim();
    const phone = document.getElementById("customerPhone").value.trim();
    const date = document.getElementById("reservationDate").value;
    const time = document.getElementById("reservationTime").value;
    const guests = document.getElementById("guestCount").value;
    const notes = document.getElementById("reservationNotes")?.value.trim() || "-";

    if (!name || !phone || !date || !time || !guests) {
      alert("Sila lengkapkan semua maklumat tempahan.");
      return;
    }

    const message = `
TEMPAHAN MEJA - DAPUR WARISAN

Nama: ${name}
No. Telefon: ${phone}
Tarikh: ${date}
Masa: ${time}
Jumlah Tetamu: ${guests}
Catatan: ${notes}

Terima kasih!
    `;

    const url = `https://wa.me/${RESTAURANT_WHATSAPP}?text=${encodeURIComponent(message)}`;

    window.open(url, "_blank");
  });
}

// TAHUN AUTOMATIK
const yearElement = document.getElementById("year");

if (yearElement) {
  yearElement.textContent = new Date().getFullYear();
}
