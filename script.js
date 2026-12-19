
const loginForm = document.getElementById("loginForm");
const loginPage = document.getElementById("loginPage");
const homePage = document.getElementById("homePage");
const logoutBtn = document.getElementById("logoutBtn");

loginForm.addEventListener("submit", function(event) {
  event.preventDefault();

  const email = document.getElementById("email").value.trim();
  const password = document.getElementById("password").value;

  if (email !== "" && password !== "") {
    loginPage.hidden = true;
    homePage.hidden = false;
    showSection("home");
  }
});

function showSection(sectionId) {
  const pages = document.querySelectorAll(".page");

  pages.forEach(function(page) {
    page.hidden = true;
  });

  document.getElementById(sectionId).hidden = false;
}

logoutBtn.addEventListener("click", function() {
  homePage.hidden = true;
  loginPage.hidden = false;
  loginForm.reset();
});
