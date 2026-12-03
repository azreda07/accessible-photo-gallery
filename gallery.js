function upDate(previewPic) {
    console.log("Image selected:", previewPic.alt, previewPic.src);
    const image = document.getElementById("image");
    document.getElementById("description").textContent = previewPic.alt;
    image.style.backgroundImage = `url("${previewPic.src}")`;
    image.classList.add("active");
}

function unDo() {
    const image = document.getElementById("image");
    image.style.backgroundImage = "url('')";
    document.getElementById("description").textContent =
        "Hover over an image below to display here";
    image.classList.remove("active");
}

function addTabIndex() {
    console.log("Page loaded: adding keyboard access to the gallery.");
    const images = document.querySelectorAll(".preview");
    for (let i = 0; i < images.length; i++) {
        images[i].setAttribute("tabindex", "0");
    }
}
