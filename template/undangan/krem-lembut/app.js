// UBAH DATA UNDANGAN DI BAGIAN INI
const CONFIG = {
  couple: "Nadia & Arka",
  weddingDate: "2026-12-20T08:00:00+08:00",
  whatsappNumber: "6281246473002", // format internasional tanpa tanda +
  bankAccount: "1234567890"
};

const params = new URLSearchParams(location.search);
const guest = params.get("to");
if (guest) document.getElementById("guestName").textContent = guest.replace(/\+/g, " ");

document.getElementById("openInvitation").addEventListener("click", () => {
  document.getElementById("cover").classList.add("hidden");
  document.getElementById("invitation").classList.remove("hidden");
  document.body.style.overflow = "auto";
  history.replaceState(null, "", "#home");
});

const target = new Date(CONFIG.weddingDate).getTime();
function updateCountdown() {
  const distance = Math.max(0, target - Date.now());
  const values = {
    days: Math.floor(distance / 86400000),
    hours: Math.floor(distance / 3600000) % 24,
    minutes: Math.floor(distance / 60000) % 60,
    seconds: Math.floor(distance / 1000) % 60
  };
  Object.entries(values).forEach(([id, value]) => {
    document.getElementById(id).textContent = String(value).padStart(2, "0");
  });
}
updateCountdown();
setInterval(updateCountdown, 1000);

document.getElementById("rsvpForm").addEventListener("submit", (event) => {
  event.preventDefault();
  const data = new FormData(event.currentTarget);
  const message = [
    "Konfirmasi Undangan Pernikahan (uji coba dari contoh desain)",
    `Nama: ${data.get("name")}`,
    `Jumlah tamu: ${data.get("guests")}`,
    `Kehadiran: ${data.get("attendance")}`,
    `Ucapan: ${data.get("message") || "-"}`
  ].join("\n");
  const url = `https://wa.me/${CONFIG.whatsappNumber}?text=${encodeURIComponent(message)}`;
  window.open(url, "_blank", "noopener");
});

document.getElementById("copyAccount").addEventListener("click", async () => {
  try {
    await navigator.clipboard.writeText(CONFIG.bankAccount);
    document.getElementById("copyAccount").textContent = "Berhasil disalin ✓";
  } catch {
    document.getElementById("copyAccount").textContent = CONFIG.bankAccount;
  }
});
