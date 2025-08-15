const MAX_ANNOTATION = 320;

// Book status switch
const readButton = document.querySelector(".read");
const progress = document.querySelector(".progress");
readButton.addEventListener("click",() => {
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