import React from "react";

const buttons = document.querySelectorAll(".info-btn");

// Add click event for each button
buttons.forEach(button => {
    button.addEventListener("click", function () {

        let university= this.parentElement.querySelector("h2").textContent;

        alert("You selected " + university);
    });
});