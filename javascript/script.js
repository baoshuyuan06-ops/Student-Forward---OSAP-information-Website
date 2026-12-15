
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

// three images for Carousel
// create an array to store all carousel image paths
const images = [
   { photo: 'images/homepage_1.jpg'},

    {photo: 'images/homepage_2.jpg'},

    {photo: 'images/homepage_3.jpg'},
];

// track which image we are showing now, start at the first one (index 0)
let currentIndex = 0;

// function to handle fade transition and switch image
function showImage(){

    // get the hero image element from HTML by its id
    const heroImage = document.getElementById('hero-image');

    // add class to make image start fading out
    heroImage.classList.add('fade-out');

    // wait 700ms = 0.7s, matches CSS fade time, until image fully transparent
    setTimeout(function(){
         // move to the next image index
        currentIndex++;
        // if we reach the end of the list, go back to the first image
        if (currentIndex >= images.length) {
        currentIndex = 0;
        }

        // change the image source to the new image path
        heroImage.src = images[currentIndex].photo;

        // wait 80ms so the new image finishes loading, then fade in
        setTimeout(function(){
        heroImage.classList.remove("fade-out");},80);
    },700);
}


// run showImage function automatically every 5000ms = 5 seconds
setInterval(showImage, 5000);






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