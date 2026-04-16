let button = document.getElementById("theme-button");
let body = document.body;

button.onclick = function () {
  if (body.className == "light-theme") {
    body.className = "dark-theme";
    button.innerText = "Light";
  } else {
    body.className = "light-theme";
    button.innerText = "Dark";
  }
};