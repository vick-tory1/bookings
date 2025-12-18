  const STORAGE_KEY = "users";

  function login() {
    const username = document.getElementById("username").value.trim();
    const role = document.getElementById("role").value;

    if (!username) return alert("Enter a username");

    const users = JSON.parse(localStorage.getItem(STORAGE_KEY)) || [];
    const user = users.find(u => u.username === username && u.role === role);

    if (!user) return alert("User not found. Please create an account.");

    // Save user session
    localStorage.setItem("user", JSON.stringify(user));

    // Redirect to dashboard
    window.location.replace("dashboard.html");
  }

  function createAccount() {
    const username = prompt("Enter a new username:");
    if (!username) return;

    const role = prompt("Enter role (user/admin):", "user");
    if (!role || (role !== "user" && role !== "admin")) return alert("Invalid role");

    const users = JSON.parse(localStorage.getItem(STORAGE_KEY)) || [];

    if (users.some(u => u.username === username && u.role === role)) {
      return alert("This user already exists.");
    }

    users.push({ username, role });
    localStorage.setItem(STORAGE_KEY, JSON.stringify(users));

    alert("Account created! You can now log in.");
  }