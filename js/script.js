let toggleBtn = document.querySelector(".toggle-menu");
let tLinks = document.querySelector(".dd");

toggleBtn.onclick = function () {
  tLinks.classList.toggle("toggle-active");
}