const shareButton = document.querySelector(".share__button");
const shareMenu = document.querySelector(".share__menu");

shareButton.addEventListener("click", function () {
  shareMenu.classList.toggle("is-open");
  shareButton.classList.toggle("is-active");

  const isOpen = shareMenu.classList.contains("is-open");
  shareButton.setAttribute("aria-expanded", isOpen);
});

document.addEventListener("click", function (event) {
  const isClickInsideShare = event.target.closest(".share");

  if (!isClickInsideShare) {
    shareMenu.classList.remove("is-open");
    shareButton.classList.remove("is-active");
    shareButton.setAttribute("aria-expanded", "false");
  }
});