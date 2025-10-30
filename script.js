// Animations
const scrollElements = document.querySelectorAll(".scroll-animation");

function checkScroll() {
  const triggerBottom = window.innerHeight * 0.5;

  scrollElements.forEach((el) => {
    const rect = el.getBoundingClientRect();
    if (rect.top < triggerBottom) {
      el.classList.add("show");
    } else {
      el.classList.remove("show");
    }
  });
}

window.addEventListener("scroll", checkScroll);
window.addEventListener("load", checkScroll);

// Button Interactions
let btn = document.querySelectorAll("button");
btn.forEach((bt) => {
  bt.addEventListener("click", function () {
    alert("Website work in progress.");
  });
});

// Navbar interaction
const header = document.querySelector("header");

function addErrorPopup() {
  if (document.querySelector(".error-popup")) return;

  // Create popup container
  const popup = document.createElement("section");
  popup.classList.add("error-popup");
  popup.innerHTML = `
    <div class="popup-content">
      <h3>Website work is in progress, kindly be patient.<br>Sorry for the inconvenience.</h3>
      <button id="close-popup">Close</button>
    </div>
  `;

  document.body.appendChild(popup);

  document.getElementById("close-popup").addEventListener("click", () => {
    popup.remove();
  });
}

let anchors = document.querySelectorAll("nav a");
anchors.forEach((anchor) => {
  anchor.addEventListener("click", (e) => {
    e.preventDefault(); // stop navigation
    addErrorPopup();
  });
});
