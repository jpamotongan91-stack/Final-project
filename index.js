const modal = document.getElementById("imageModal");
const popupImg = document.getElementById("popupImg");
const images = document.querySelectorAll(".gallery img");
const closeBtn = document.querySelector(".close");

images.forEach(img => {
    img.addEventListener("click", () => {
        modal.style.display = "flex";
        popupImg.src = img.src;
        popupImg.alt = img.alt;
    });
});

closeBtn.addEventListener("click", () => {
    modal.style.display = "none";
});

// Close when clicking outside the image
modal.addEventListener("click", (e) => {
    if (e.target === modal) {
        modal.style.display = "none";
    }
});

document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") {
        modal.style.display = "none";
    }
});