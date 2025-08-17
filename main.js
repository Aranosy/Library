const MAX_ANNOTATION = 320;

// Book status switch
const readButton = document.querySelector(".read");
const progress = document.querySelector(".progress");
readButton.addEventListener("click", () => {
    if (readButton.textContent === "Not Read")
    {
        readButton.style.background = "#88a997";
        readButton.textContent = "Read";
        progress.textContent = "Completed";
    }    
    else
    {
            readButton.textContent = "Not Read";
            readButton.style.background = "#fb566c";
            progress.textContent = "On progress";
    }
});

// Adding book
const addButton = document.querySelector(".add-book");
const windowBackground = document.querySelector(".new-book");
const inputWindow = document.querySelector(".input-window");
addButton.addEventListener("click", () => {
    windowBackground.style = "width: 100vw; height: 100vh; position: fixed; background: rgba(15, 15, 15, 0.8);";
    inputWindow.style = "display: flex; animation: popout 0.2s linear;"
});