const infoText = document.querySelector("#infoText");
const readMoreBtn = document.querySelector("#readMoreBtn");

readMoreBtn.addEventListener("click", () => {
    infoText.classList.toggle("expanded");

    readMoreBtn.textContent = infoText.classList.contains("expanded")
        ? "Læs mindre"
        : "Læs mere";
});