let images = document.getElementById("pics");
let favorites = document.getElementById("favorites");
let actions = document.getElementById("actions");
let counter = document.getElementById("counter");

let selectedCount = 0;
let totalImages = images.getElementsByTagName('img').length;

function updateCounter() {
    counter.textContent = "Remaining images: " + (totalImages - selectedCount);
}

images.addEventListener('click', function (event) {
    if (event.target.tagName === 'IMG') {
        // No to moving the same image twice
        if (event.target.getAttribute("data-selected") === "true") {
            return;
        }

        event.target.setAttribute("data-selected", "true");
        favorites.appendChild(event.target);
        selectedCount++;

        alert("Image selected as favorite number " + selectedCount);

        if (selectedCount === totalImages) {
            alert("All images have been selected!");
        }

        updateCounter();
    }
});

//revert image back
favorites.addEventListener('dblclick', function (event) {
    if (event.target.tagName === 'IMG') {
        event.target.removeAttribute("data-selected");
        event.target.style.border = "none";
        images.appendChild(event.target);
        selectedCount--;
        updateCounter();
    }
});

updateCounter();