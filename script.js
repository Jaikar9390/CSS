document.addEventListener("DOMContentLoaded", function () {
  document.querySelector(".navbar img").addEventListener("click", function () {
    window.history.back();
  });
});
// Function to toggle dropdown visibility
function toggleDropdown(id) {
  document.getElementById(id).classList.toggle("show");
}

// Function to update the selected text
function updateSelection(textId, newText) {
  document.getElementById(textId).innerText = newText;

  // Store selection in localStorage
  localStorage.setItem(textId, newText);

  // Hide dropdown after selection
  document.querySelectorAll(".dropdown").forEach((dropdown) => {
    dropdown.classList.remove("show");
  });
}

// Function to load stored selections on page load
window.onload = function () {
  [
    "religionText",
    "locationText",
    "languageText",
    "maritalText",
    "fatherText",
    "jobText",
    "studyText",
    "collegeText",
    "job-roleText",
    "height-ftText",
    "height-inchText",
    "bodyText",
    "colorText",
  ].forEach((id) => {
    if (localStorage.getItem(id)) {
      document.getElementById(id).innerText = localStorage.getItem(id);
    }
  });
};
function togglesocial() {
  let social = document.querySelector(".social"); // Correct selector
  let img = document.getElementById("socialbtn"); // Updated ID to match the image

  social.classList.toggle("changed");

  if (social.classList.contains("changed")) {
    img.src = "./images/tick.png"; // Change to a different tick image
  } else {
    img.src = "./images/tick2.png"; // Revert to default
  }
}
function togglesmoking() {
  let smoking = document.querySelector(".smoking"); // Fixed selector
  let img = document.getElementById("smokingbtn"); // Updated ID to match the image

  smoking.classList.toggle("changed");

  if (smoking.classList.contains("changed")) {
    img.src = "./images/tick.png"; // Change to a different tick image
  } else {
    img.src = "./images/tick2.png"; // Revert to default
  }
}
function togglecoffee() {
  let coffee = document.querySelector(".coffee"); // Fixed selector
  let img = document.getElementById("coffeebtn"); // Updated ID to match the image

  coffee.classList.toggle("changed");

  if (coffee.classList.contains("changed")) {
    img.src = "./images/tick.png"; // Change to a different tick image
  } else {
    img.src = "./images/tick2.png"; // Revert to default
  }
}
