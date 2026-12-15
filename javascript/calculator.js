// Select the calculator form using its class name
var form = document.querySelector(".estimate-form");

// Listen for the submit event when the user clicks "Calculate my estimate"
form.addEventListener("submit", function (event) {
  event.preventDefault();

  // Get expenses
  // Number() changes the input value from text into a number
  // If the input is empty, || 0 makes its value 0
  var tuition = Number(document.getElementById("tuition").value) || 0;
  var books = Number(document.getElementById("books").value) || 0;
  var housing = Number(document.getElementById("housing").value) || 0;
  var food = Number(document.getElementById("food").value) || 0;
  var other = Number(document.getElementById("other").value) || 0;

  // Get funding
  var income = Number(document.getElementById("income").value) || 0;
  var savings = Number(document.getElementById("savings").value) || 0;
  var osap = Number(document.getElementById("osap").value) || 0;

  // Calculate total costs, available funding, and the funding gap. Math.max() prevents a negative funding gap.
  var totalCosts = tuition + books + housing + food + other;
  var availableFunding = income + savings + osap;
  var fundingGap = Math.max(0, totalCosts - availableFunding);
  var coverage = 0;


  // Display the calculated results in the result section
  // toLocaleString() adds commas to large numbers for easier reading
  document.getElementById("total-costs").textContent = "$" + totalCosts.toLocaleString("en-CA");
  document.getElementById("available-funding").textContent = "$" + availableFunding.toLocaleString("en-CA");
  document.getElementById("funding-gap").textContent = "$" + fundingGap.toLocaleString("en-CA");

 // Calculate the percentage of education costs covered by funding
 // Only calculate when total costs are greater than 0 to avoid division by zero
  // Limit the percentage to 100% and update the progress bar width
  if (totalCosts > 0) {
    coverage = availableFunding / totalCosts * 100;
  }
  coverage = Math.min(100, coverage);
  document.getElementById("coverage-percent").textContent = Math.round(coverage) + "%";
  document.getElementById("coverage-bar").style.width = coverage + "%";
});



// Reset the calculated amounts to their original values
// Reset the funding coverage percentage to 0%
// Return the progress bar to its original empty state
form.addEventListener("reset", function () {
  document.getElementById("total-costs").textContent = "—";
  document.getElementById("available-funding").textContent = "—";
  document.getElementById("funding-gap").textContent = "—";
  document.getElementById("coverage-percent").textContent = "0%";
  document.getElementById("coverage-bar").style.width = "0%";
});
  






// Back to top button
// Select the single "back to top" button on the page
var backToTopButton = document.querySelector(".back-top");
// window.scrollY returns how many pixels the page has scrolled down from the top
// Show the button (display: flex keeps flex centering working) after scrolling past 300px
// Hide the button when close to the top of the page
window.addEventListener("scroll", function () {
  if (window.scrollY > 300) {
    backToTopButton.style.display = "flex";
  } else {
    backToTopButton.style.display = "none";
  }
});


// Scroll smoothly to the very top of the page when the button is clicked
// behavior: "smooth" creates gradual animated scrolling instead of an instant jump
backToTopButton.addEventListener("click", function () {
  window.scrollTo({
    top: 0,
    behavior: "smooth"
  });
});


//hamburger menu
const menuToggle = document.getElementById("menu-toggle");
const navMenu = document.getElementById("nav-menu");


if (menuToggle && navMenu) {
  menuToggle.addEventListener("click", function () {
    navMenu.classList.toggle("active");
    const isOpen = navMenu.classList.contains("active");
    menuToggle.setAttribute("aria-expanded", isOpen);
  });


  /* Close Menu After Clicking a Link */
  const navLinks = navMenu.querySelectorAll("a");
  navLinks.forEach(function (link) {
    link.addEventListener("click", function () {
      navMenu.classList.remove("active");
      menuToggle.setAttribute("aria-expanded", "false");


    });
   });
}
