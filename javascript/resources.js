
// 1. STUDENT STORY - Read More / Show Less

// Select all student cards
const studentCards = document.querySelectorAll(".student-card");

studentCards.forEach(function(card) {

    const story = card.querySelector(".student-story");
    const button = card.querySelector(".student-expand");

    // Hide the story when the page first loads
    story.hidden = true;

    button.setAttribute("aria-expanded", "false");

    // Show or hide the story when clicking the button
    button.addEventListener("click", function() {

        story.hidden = !story.hidden;

        if (story.hidden) {
            button.textContent = "Read Story →";
            button.setAttribute("aria-expanded", "false");
        } else {
            button.textContent = "Show Less ↑";
            button.setAttribute("aria-expanded", "true");
        }

    });

});


// STUDENT EXPERIENCE FORM

// Select the student experience form:This JavaScript code adds submission interactivity to the Student Experience form. When the user submits the form, the page does not automatically refresh; instead, a thank-you message is displayed and the form fields are cleared, informing the user that the submission has been completed.
const studentForm = document.getElementById("student-form");

studentForm.addEventListener("submit", function(event) {

    // Prevent the page from refreshing
    event.preventDefault();

    // Display a success message
    alert("Thank you for sharing your OSAP experience!");//The alert() method displays an alert box with a message and an OK button.The alert() method is used when you want information to come through to the user.//

    // Clear the form after submission
    studentForm.reset();

});


//hamburger menu//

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

