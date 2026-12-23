// Alt bilgideki yılı otomatik güncelle
const yearEl = document.getElementById("year");
if (yearEl) {
  yearEl.textContent = new Date().getFullYear();
}

// Mobilde menü linkine tıklanınca Bootstrap menüsünü kapat
const mainNav = document.getElementById("mainNav");
if (mainNav && typeof bootstrap !== "undefined") {
  mainNav.querySelectorAll(".nav-link, .btn").forEach((link) => {
    link.addEventListener("click", () => {
      if (mainNav.classList.contains("show")) {
        const collapse = bootstrap.Collapse.getOrCreateInstance(mainNav);
        collapse.hide();
      }
    });
  });
}

// İletişim formu basit doğrulama ve önizleme mesajı
const contactForm = document.getElementById("contactForm");
const formNote = document.getElementById("formNote");

if (contactForm && formNote) {
  contactForm.addEventListener("submit", (event) => {
    event.preventDefault();
    const nameInput = document.getElementById("name");
    const emailInput = document.getElementById("email");
    const messageInput = document.getElementById("message");

    const name = nameInput.value.trim();
    const email = emailInput.value.trim();
    const message = messageInput.value.trim();

    if (!name || !email || !message) {
      formNote.textContent = "Lütfen tüm alanları doldurun.";
      formNote.style.color = "#e58667";
      return;
    }

    formNote.style.color = "#8ab193";
    formNote.textContent = `Teşekkürler ${name}! Mesajınız alındı (demo modunda gönderim yapılmaz).`;
    contactForm.reset();
  });
}
