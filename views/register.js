const form = document.getElementById("form");
const msg = document.getElementById("message");

form.addEventListener("submit", e => {
  e.preventDefault();

  const username = form.username.value.trim();
  const password = form.password.value.trim();

  if (!username || !password) {
    msg.style.color = "red";
    msg.innerText = "Please fill in all fields.";
    return;
  }

  axios.post("/register", { username, password })
    .then(res => {
      msg.style.color = "green";
      msg.innerText = res.data.message || "Registration successful!";

      setTimeout(() => {
        window.location.href = "/login";
      }, 1500);

      form.reset();
    })
    .catch(err => {
      msg.style.color = "red";
      msg.innerText =
        err.response?.data?.message ||
        "Registration failed";
    });
});
