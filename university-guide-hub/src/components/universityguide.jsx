import React from "react";

document.getElementById("exploreBtn").addEventListener("click", function () {
    alert("Welcome to the University Guide!");
});

document.getElementById("studentForm").addEventListener("submit", function (event) {
    event.preventDefault();

    let name = document.getElementById("name").value;
    let email = document.getElementById("email").value;
    let program = document.getElementById("program").value;

    let message = document.getElementById("message");

    if (name === "" || email === "" || program === "") {
        message.style.color = "red";
        message.textContent = "Please fill in all fields.";
    } else {
        message.style.color = "green";
        message.textContent =
            "Registration successful! Welcome, " + name + ".";

        document.getElementById("studentForm").reset();
    }
});