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



// Form Validation for contact form

// declare variables for form validation
let fullName = document.getElementById("fullName");
let email = document.getElementById("email");
let subject = document.getElementById("subject");
let message = document.getElementById("message");
let contactForm = document.getElementById("contactForm");

// error message
let name_error = document.getElementById("name-error");
let email_error = document.getElementById("email-error");
let subject_error = document.getElementById("subject-error");
let message_error = document.getElementById("message-error");


// add submit event listener
contactForm.addEventListener("submit", (e)=>{
    // Regex pattern for validating email
    var email_check = /^[a-zA-Z0-9._-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,4}$/;

    // condition if name is empty or null and someone click on submit button
    if (fullName.value === "" || fullName.value == null){
        e.preventDefault();
        name_error.innerHTML = 'Name is required <i class="fa-solid fa-circle-exclamation" style ="margin-left:6px; font-size:18px; color: #A3433E;"></i>';
        // Error state: red border when validation fails
        fullName.style.borderColor = "#A3433E";
    }

    else{
        name_error.innerHTML = "";
        fullName.style.borderColor = "#000000"
    }

    // condition if email fails to match with the email check
    if (!email.value.match(email_check)){
        e.preventDefault();
        email_error.innerHTML = 'Valid Email is required <i class="fa-solid fa-circle-exclamation" style ="margin-left:6px; font-size:18px; color: #A3433E;"></i>';
        // Error state: red border when validation fails
        email.style.borderColor = "#A3433E";
    }

    else{
        email_error.innerHTML = "";
        email.style.borderColor = "#000000";
    }




    // validate subject: cannot leave the default "select a subject" option chosen
    if (subject.value === ""){
        e.preventDefault();
        subject_error.innerHTML = 'Please select a subject <i class="fa-solid fa-circle-exclamation" style ="margin-left:6px; font-size:18px; color: #A3433E;"></i>';
        subject.style.borderColor = "#A3433E";
        }

    else{
        subject_error.innerHTML = "";
    }


    // validate message field
    if (message.value === ""){
        e.preventDefault();
        message_error.innerHTML = 'Please write down your message <i class="fa-solid fa-circle-exclamation" style ="margin-left:6px; font-size:18px; color: #A3433E;"></i>';
        message.style.borderColor = "#A3433E";
        }

    else{
        message_error.innerHTML = "";
    }


    // If all validations pass, show the success confirmation
    if (fullName.value !== "" && email.value.match(email_check) && subject.value !== "" && message.value !== ""){
        alert("Thank you! We have received your message.");
    }


})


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