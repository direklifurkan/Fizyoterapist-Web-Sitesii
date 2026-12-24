// Numaranızı 90 ile başlayacak şekilde, boşluksuz yazın
const TELEFON = "905XXXXXXXXX";

const bilgiler = {
  "Boyun": "Uzun süre ekran başında kalmak boynu zorlayabilir. Duruş analizi ve güçlendirme egzersizleriyle başlıyoruz.",
  "Omuz": "Kolu kaldırırken zorlanma için hareket açıklığını ölçüp omuz çevresi kaslarını çalıştırıyoruz.",
  "Bel": "Bel ağrısında gövde kaslarını güçlendiriyor, günlük oturma ve kaldırma alışkanlıklarını düzenliyoruz.",
  "Diz": "Merdivende veya sporda zorlayan diz için kalça ve bacak gücünü birlikte değerlendiriyoruz.",
  "Ayak bileği": "Burkulma sonrası denge ve dayanıklılık çalışmalarıyla tekrar riskini azaltmayı hedefliyoruz."
};

const butonlar = document.querySelectorAll(".bolgeler button");
const bolge = document.getElementById("bolge");

butonlar.forEach(btn => btn.addEventListener("click", () => {
  butonlar.forEach(b => b.setAttribute("aria-pressed", b === btn));
  document.getElementById("bilgi").textContent = bilgiler[btn.dataset.b];
  bolge.value = btn.dataset.b;
}));

document.getElementById("form").addEventListener("submit", e => {
  e.preventDefault();
  const ad = document.getElementById("ad").value.trim();
  const gun = document.getElementById("gun").value.split("-").reverse().join(".");
  const mesaj = `Merhaba, ben ${ad}. Şikâyet bölgem: ${bolge.value}. ${gun} tarihi için randevu almak istiyorum.`;
  window.open(`https://wa.me/${TELEFON}?text=${encodeURIComponent(mesaj)}`, "_blank");
});

document.getElementById("yil").textContent = new Date().getFullYear();
