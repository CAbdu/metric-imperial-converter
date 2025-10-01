const inputValue = document.getElementById("input-value");
const convertBtn = document.getElementById("convert-btn");
const darkModeToggle = document.getElementById("dark-mode-toggle");

const lengthEl = document.getElementById("length-el");
const volumeEl = document.getElementById("volume-el");
const massEl = document.getElementById("mass-el");

// Conversion factors
const meterToFeet = 3.28084;
const literToGallon = 0.264172;
const kiloToPound = 2.20462;

// Function to perform conversion
function convertValue() {
  const value = parseFloat(inputValue.value);
  if (isNaN(value)) {
    alert("Please enter a number");
    return;
  }

  // Length
  const feet = (value * meterToFeet).toFixed(3);
  const meters = (value / meterToFeet).toFixed(3);
  lengthEl.textContent = `${value} meters = ${feet} feet | ${value} feet = ${meters} meters`;

  // Volume
  const gallons = (value * literToGallon).toFixed(3);
  const liters = (value / literToGallon).toFixed(3);
  volumeEl.textContent = `${value} liters = ${gallons} gallons | ${value} gallons = ${liters} liters`;

  // Mass
  const pounds = (value * kiloToPound).toFixed(3);
  const kilos = (value / kiloToPound).toFixed(3);
  massEl.textContent = `${value} kilograms = ${pounds} pounds | ${value} pounds = ${kilos} kilograms`;
}

// Convert button click event
convertBtn.addEventListener("click", convertValue);

// Enter key press event on input
inputValue.addEventListener("keypress", function(event) {
  if (event.key === "Enter") {
    convertValue();
  }
});

// Dark mode functionality
function initDarkMode() {
  // Check for saved theme preference or default to light mode
  const savedTheme = localStorage.getItem('theme');
  const prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
  
  if (savedTheme === 'dark' || (!savedTheme && prefersDark)) {
    document.documentElement.setAttribute('data-theme', 'dark');
  }
}

function toggleDarkMode() {
  const currentTheme = document.documentElement.getAttribute('data-theme');
  const newTheme = currentTheme === 'dark' ? 'light' : 'dark';
  
  document.documentElement.setAttribute('data-theme', newTheme);
  localStorage.setItem('theme', newTheme);
}

// Initialize dark mode on page load
initDarkMode();

// Add event listener for dark mode toggle
darkModeToggle.addEventListener('click', toggleDarkMode);
