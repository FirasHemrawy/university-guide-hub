import React from "react";

const contactForm = document.getElementById("contactForm");
const responseText = document.getElementById("responseText");

contactForm.addEventListener("submit", function(event) {

    event.preventDefault();

    let fullName = document.getElementById("fullName").value;
    let email = document.getElementById("email").value;
    let message = document.getElementById("message").value;

    if (fullName === "" || email === "" || message === "") {

        responseText.style.color = "red";
        responseText.textContent =
            "Please fill in all fields.";

    } else {

        responseText.style.color = "green";
        responseText.textContent =
            "Thank you, " + fullName +
            "! Your message has been sent successfully.";

        contactForm.reset();
    }

});