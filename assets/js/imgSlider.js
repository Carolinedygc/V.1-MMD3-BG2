const sliderImages = document.querySelectorAll(".sliderImages img");
const prevArrow = document.querySelector(".sliderArrow.prev");
const nextArrow = document.querySelector(".sliderArrow.next");

let currentImage = 0;

function showImage(index) {
    sliderImages[currentImage].classList.remove("active");

    currentImage = (index + sliderImages.length) % sliderImages.length;

    sliderImages[currentImage].classList.add("active");
}

nextArrow.addEventListener("click", () => {
    showImage(currentImage + 1);
});

prevArrow.addEventListener("click", () => {
    showImage(currentImage - 1);
});