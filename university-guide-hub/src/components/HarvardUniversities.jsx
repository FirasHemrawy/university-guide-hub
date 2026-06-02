const detailsBtn = document.getElementById("detailsBtn");
const extraDetails = document.getElementById("extraDetails");

detailsBtn.addEventListener("click", function () {

    if (extraDetails.classList.contains("hidden")) {

        extraDetails.classList.remove("hidden");
        detailsBtn.textContent = "Hide Details";

    } else {

        extraDetails.classList.add("hidden");
        detailsBtn.textContent = "Show More Details";
    }
});