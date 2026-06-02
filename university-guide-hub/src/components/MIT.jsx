import React from "react";

const form = document.getElementById("admissionForm");
const responseMessage = document.getElementById("responseMessage");

form.addEventListener("submit", function(event) {

    event.preventDefault();

    let name = document.getElementById("studentName").value;
    let email = document.getElementById("studentEmail").value;
    let age = document.getElementById("studentAge").value;
    let department = document.getElementById("department").value;

    if (name === "" || email === "" || age === "" || department === "") {

        responseMessage.style.color = "red";
        responseMessage.textContent =
            "Please complete all fields.";

    } else {

        responseMessage.style.color = "green";
        responseMessage.textContent =
            "Application submitted successfully for " + name + "!";

        form.reset();
    }

});