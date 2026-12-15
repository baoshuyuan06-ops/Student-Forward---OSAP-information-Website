


//hamburger menu
const menuToggle = document.getElementById("menu-toggle");
const navMenu = document.getElementById("nav-menu");


if (menuToggle && navMenu) {


   menuToggle.addEventListener("click", function() {


       navMenu.classList.toggle("active");


       const isOpen = navMenu.classList.contains("active");


       menuToggle.setAttribute("aria-expanded", isOpen);


   });


   /* Close Menu After Clicking a Link */


   const navLinks = navMenu.querySelectorAll("a");


   navLinks.forEach(function(link) {


       link.addEventListener("click", function() {


           navMenu.classList.remove("active");


           menuToggle.setAttribute("aria-expanded", "false");


       });


   });


}







// Find all <li> elements inside the timeline section
var items = document.querySelectorAll(".timeline li");



// Check whether an element is visible inside the browser viewport
// getBoundingClientRect() returns an object with the element's position and size relative to the viewport
// box.top: distance from the top of the browser window to the top edge of the element
// window.innerHeight: total height of the browser's visible area
// Subtract 120 to trigger the animation later
// box.bottom > 0 makes sure the element has not scrolled completely above the window
function isVisible(el) {
  const box = el.getBoundingClientRect(); 
  return box.top < window.innerHeight - 120 && box.bottom > 0;
  
}

// Loop through every timeline <li>
// If the element is visible, add the "in-view" class to activate CSS animation
// If it leaves the viewport, remove "in-view" to reset the animation for replay
function animationTimeline() {
  items.forEach((item) => {
    if (isVisible(item)) {
      item.classList.add("in-view") ;
    }else {
      item.classList.remove("in-view");
    }
  });
}


// Run the visibility check once when the page finishes loading
// Run the check every time the user scrolls the page
window.addEventListener("load", animationTimeline);
window.addEventListener("scroll", animationTimeline);



// Back to top button


// Select the single "back to top" button on the page
var backToTopButton = document.querySelector(".back-top");


// window.scrollY returns how many pixels the page has scrolled down from the top
// Show the button (display: flex keeps flex centering working) after scrolling past 300px
// Hide the button when close to the top of the page
window.addEventListener("scroll",function() {
  if (window.scrollY > 300) {
    backToTopButton.style.display = "flex";
  } else {
    backToTopButton.style.display = "none";
  }
});


// Scroll smoothly to the very top of the page when the button is clicked
// behavior: "smooth" creates gradual animated scrolling instead of an instant jump
backToTopButton.addEventListener("click", function() {
  window.scrollTo({
    top: 0,
    behavior: "smooth"
  });
}); 
