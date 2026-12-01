// MOBILE NAVIGATION MENU

function toggleMenu() {

    document.getElementById("navbar")
    .classList.toggle("active");

}

// DEMONSTRATION FORM SUBMISSION

function demoSubmit(event) {

    event.preventDefault();

    alert("Thank you! Your information has been submitted successfully in this demo.");

    event.target.reset();

}

// BACK TO TOP FUNCTION

window.addEventListener("scroll", function() {

    let button = document.getElementById("topBtn");

    if (button) {

        if (window.scrollY > 300) {
            button.style.display = "block";
        } else {
            button.style.display = "none";
        }

    }

});