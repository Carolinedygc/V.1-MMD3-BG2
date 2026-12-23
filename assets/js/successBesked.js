const sendButton = document.querySelector("#sendBooking, #sendBesked");
const successPopup = document.querySelector("#successPopup");
const successClose = document.querySelector("#successClose");

sendButton.addEventListener("click", () => successPopup.classList.add("open"));
successClose.addEventListener("click", () => successPopup.classList.remove("open"));