
  // --- USER SESSION CHECK ---
  const user = JSON.parse(localStorage.getItem("user"));
  if (!user) window.location.replace("login.html"); // redirect if not logged in

  document.getElementById("userInfo").innerText = `${user.username} (${user.role})`;

  if (user.role === "admin") {
    document.getElementById("adminPanel").classList.remove("hidden");
  }

  // --- LOGOUT ---
  function logout() {
    localStorage.removeItem('user');
    window.location.replace('login.html'); // replaces history to prevent back navigation
  }

  // --- CALENDAR SETUP ---
  let selectedDate = "";
  let calendar;
  const STORAGE_KEY = "bookings";

  document.addEventListener("DOMContentLoaded", () => {
    calendar = new FullCalendar.Calendar(document.getElementById("calendar"), {
      initialView: "dayGridMonth",
      events: loadBookings(),
      dateClick(info) {
        selectedDate = info.dateStr;
        openModal();
      },
      eventClick(info) {
        if (confirm("Cancel this booking?")) {
          info.event.remove();
          saveAll();
        }
      }
    });

    calendar.render();
  });

  function openModal() {
    const modal = document.getElementById("modal");
    modal.classList.remove("hidden");
    modal.classList.add("flex");
  }

  function closeModal() {
    const modal = document.getElementById("modal");
    modal.classList.add("hidden");
    modal.classList.remove("flex");
  }

  function saveBooking() {
    const time = document.getElementById("timeSlot").value;

    calendar.addEvent({
      title: `${user.username} - ${time}`,
      start: selectedDate,
      allDay: true
    });

    saveAll();
    closeModal();
  }

  function saveAll() {
    const events = calendar.getEvents().map(e => ({
      title: e.title,
      start: e.startStr
    }));
    localStorage.setItem(STORAGE_KEY, JSON.stringify(events));
  }

  function loadBookings() {
    return JSON.parse(localStorage.getItem(STORAGE_KEY)) || [];
  }

  // --- EXPORT CSV ---
  function exportCSV() {
    const events = loadBookings();
    let csv = "Title,Date\n";
    events.forEach(e => csv += `${e.title},${e.start}\n`);

    const blob = new Blob([csv], { type: "text/csv" });
    const url = URL.createObjectURL(blob);

    const a = document.createElement("a");
    a.href = url;
    a.download = "bookings.csv";
    a.click();
  }
