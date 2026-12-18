// ==========================================
// RESULTS CORNER
// Replace these SAMPLE figures with the real KCSE mean scores.
// To add a year, copy a line and change the numbers.
// ==========================================
const results = [
  { year: 2021, mean: 5.0 },
  { year: 2022, mean: 5.5 },
  { year: 2023, mean: 6.0 },
  { year: 2024, mean: 6.5 },
  { year: 2025, mean: 7.0 }
];

// Draw one bar for each year. 12 is the highest possible mean (grade A).
const chart = document.querySelector("#chart");

results.forEach(function (item) {
  const width = (item.mean / 12) * 100;
  chart.innerHTML += `
    <div class="bar">
      <span>${item.year}</span>
      <div class="bar-track"><div class="bar-fill" style="width: ${width}%"></div></div>
      <strong>${item.mean.toFixed(2)}</strong>
    </div>`;
});


// ==========================================
// PHONE MENU: open and close
// ==========================================
const menuButton = document.querySelector(".menu-button");
const menu = document.querySelector("#menu");

function setMenu(open) {
  menu.classList.toggle("open", open);
  menuButton.setAttribute("aria-expanded", open);
  menuButton.textContent = open ? "Close" : "Menu";
}

menuButton.addEventListener("click", function () {
  setMenu(!menu.classList.contains("open"));
});

// Close the menu after a link is chosen
menu.addEventListener("click", function (event) {
  if (event.target.matches("a")) setMenu(false);
});


// ==========================================
// PATHWAYS: show one pathway at a time
// ==========================================
const tabs = document.querySelectorAll('[role="tab"]');

function showPathway(chosenTab) {
  tabs.forEach(function (tab) {
    const isChosen = tab === chosenTab;
    tab.setAttribute("aria-selected", isChosen);
    document.getElementById(tab.getAttribute("aria-controls")).hidden = !isChosen;
  });
}

tabs.forEach(function (tab) {
  tab.addEventListener("click", function () { showPathway(tab); });
});

showPathway(tabs[0]);


// ==========================================
// FACILITIES: open a larger picture
// ==========================================
const viewer = document.querySelector(".viewer");

document.querySelectorAll(".gallery button").forEach(function (button) {
  button.addEventListener("click", function () {
    const picture = button.querySelector("img");
    viewer.querySelector("img").src = picture.src;
    viewer.querySelector("img").alt = picture.alt;
    viewer.querySelector("p").textContent = picture.alt;
    viewer.showModal();
  });
});

viewer.querySelector("button").addEventListener("click", function () {
  viewer.close();
});


// ==========================================
// FOOTER: always show the current year
// ==========================================
document.querySelector("#year").textContent = new Date().getFullYear();