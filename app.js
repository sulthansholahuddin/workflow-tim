// Aplikasi demo terintegrasi untuk tugas Workflow Tim.
const loginForm = document.getElementById("loginForm");
const bookingForm = document.getElementById("bookingForm");
const loginMessage = document.getElementById("loginMessage");
const bookingMessage = document.getElementById("bookingMessage");
const userStatus = document.getElementById("userStatus");
const logoutButton = document.getElementById("logoutButton");
const bookingList = document.getElementById("bookingList");
const notificationList = document.getElementById("notificationList");

let currentUser = "";
let bookings = [];
let notifications = [];

function showMessage(element, text, type) {
  element.textContent = text;
  element.className = "message " + type;
}

function updateUserStatus() {
  userStatus.textContent = currentUser ? "Login: " + currentUser : "Belum login";
  logoutButton.classList.toggle("hidden", !currentUser);
}

function addNotification(text) {
  notifications.unshift({ text, time: new Date().toLocaleString("id-ID") });
  renderNotifications();
}

function renderNotifications() {
  notificationList.innerHTML = "";
  if (notifications.length === 0) {
    notificationList.innerHTML = '<p class="empty">Belum ada notifikasi.</p>';
    return;
  }
  notifications.forEach((item) => {
    const div = document.createElement("div");
    div.className = "notification-item";
    const strong = document.createElement("strong");
    strong.textContent = item.text;
    const small = document.createElement("small");
    small.textContent = item.time;
    div.append(strong, small);
    notificationList.appendChild(div);
  });
}

function renderBookings() {
  bookingList.innerHTML = "";
  if (bookings.length === 0) {
    bookingList.innerHTML = '<p class="empty">Belum ada peminjaman.</p>';
    return;
  }
  bookings.forEach((item) => {
    const div = document.createElement("div");
    div.className = "booking-item";
    const strong = document.createElement("strong");
    strong.textContent = item.room + " — " + item.date;
    const detail = document.createElement("span");
    detail.textContent = item.name + " | " + item.time + " | Status: " + item.status;
    div.append(strong, detail);
    bookingList.appendChild(div);
  });
}

// Developer A: Login demo.
loginForm.addEventListener("submit", (event) => {
  event.preventDefault();
  const username = document.getElementById("username").value.trim();
  const password = document.getElementById("password").value;

  if (username === "admin" && password === "12345") {
    currentUser = username;
    showMessage(loginMessage, "Login berhasil. Silakan ajukan peminjaman.", "success");
    updateUserStatus();
    addNotification("Pengguna " + username + " berhasil login.");
  } else {
    showMessage(loginMessage, "Username atau password salah.", "error");
  }
});

logoutButton.addEventListener("click", () => {
  currentUser = "";
  updateUserStatus();
  showMessage(loginMessage, "Kamu sudah logout.", "success");
});

// Developer B + C: Form peminjaman dan validasi jadwal.
bookingForm.addEventListener("submit", (event) => {
  event.preventDefault();

  if (!currentUser) {
    showMessage(bookingMessage, "Silakan login terlebih dahulu.", "error");
    return;
  }

  const name = document.getElementById("borrowerName").value.trim();
  const room = document.getElementById("room").value;
  const date = document.getElementById("bookingDate").value;
  const time = document.getElementById("bookingTime").value;

  if (!name || !date) {
    showMessage(bookingMessage, "Lengkapi semua data.", "error");
    return;
  }

  // Gunakan tengah hari agar tanggal tidak bergeser karena zona waktu.
  const day = new Date(date + "T12:00:00").getDay();
  if (day === 0 || day === 6) {
    showMessage(bookingMessage, "Jadwal ditolak: peminjaman hanya tersedia pada hari kerja.", "error");
    return;
  }

  const conflict = bookings.some((item) =>
    item.room === room && item.date === date && item.time === time
  );

  if (conflict) {
    showMessage(bookingMessage, "Jadwal ditolak: ruangan sudah dipesan pada waktu tersebut.", "error");
    return;
  }

  bookings.push({ name, room, date, time, status: "Diajukan" });
  renderBookings();
  showMessage(bookingMessage, "Peminjaman berhasil diajukan.", "success");
  addNotification("Pengajuan " + room + " oleh " + name + " berhasil dikirim.");
  bookingForm.reset();
});

renderBookings();
renderNotifications();
updateUserStatus();
