// waktu sesi (zona WIB)
const sessions = [
  { id: 'sydney',  start: 6,  end: 15 },
  { id: 'tokyo',   start: 7,  end: 16 },
  { id: 'london',  start: 14, end: 23 },
  { id: 'newyork', start: 20, end: 29 } // 29 = 05 WIB (24 + 5)
];

function updateClock() {
  const now = new Date();
  let hour = now.getHours();
  let min = now.getMinutes();
  let sec = now.getSeconds();

  // tampilkan waktu lokal di atas
  const pad = n => n.toString().padStart(2, "0");
  document.getElementById("localTime").textContent =
    `Waktu Lokal: ${pad(hour)}:${pad(min)}:${pad(sec)}`;

  // tentukan status
  sessions.forEach(s => {
    const div = document.getElementById(s.id);
    const status = div.querySelector(".status");
    let h = hour;
    if (h < s.start) h += 24;

    if (h >= s.start && h <= s.end) {
      status.textContent = "OPEN";
      status.classList.add("open");
      status.classList.remove("closed");
    } else {
      status.textContent = "CLOSED";
      status.classList.add("closed");
      status.classList.remove("open");
    }
  });
}

updateClock();
setInterval(updateClock, 1000);