import React from "react";

const buttons = document.querySelectorAll(".program-btn");

const info = document.getElementById("programInfo");

buttons.forEach(button => {

    button.addEventListener("click", function () {

        let programName =
         this.parentElement.querySelector("h2").textContent;

        if (programName === "Computer Science") {

            info.textContent =
             "Computer Science includes AI, software development, and cybersecurity.";

        } else if (programName === "Business Administration") {

            info.textContent =
             "Business Administration focuses on finance, leadership, and management.";

        } else if (programName === "Medicine") {

            info.textContent =
             "Medicine provides advanced healthcare and clinical research education.";

        } else if (programName === "Engineering") {

            info.textContent =
             "Engineering includes mechanical, electrical, and civil engineering fields.";
        }
    });

});