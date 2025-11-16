document.addEventListener("DOMContentLoaded", () => {
  const reg = document.getElementById("registerForm");
  if (reg) {
    reg.addEventListener("submit", (e) => {
      const pwd = reg.querySelector('input[name="password"]').value;
      const email = reg.querySelector('input[name="email"]').value;
      if (pwd.length < 4) {
        e.preventDefault();
        alert("Password must be at least 4 characters");
      }
      if (!email.includes("@")) {
        e.preventDefault();
        alert("Enter a valid email");
      }
    });
  }

  const login = document.getElementById("loginForm");
  if (login) {
    login.addEventListener("submit", (e) => {
      const pwd = login.querySelector('input[name="password"]').value;
      if (!pwd) {
        e.preventDefault();
        alert("Enter your password");
      }
    });
  }
});
