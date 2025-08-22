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
    inputWindow.style = "display: flex; animation: popout 0.3s linear;"
});

// Closing adding window 
windowBackground.addEventListener("click", function windowRemove() { 
    inputWindow.style = "animation: popin 0.3s linear;"
    inputWindow.addEventListener("animationend", function handler() {
        inputWindow.style = "display: none;"
        windowBackground.style = "";
        inputWindow.removeEventListener("animationend", handler);
    });
});

// Saving book info
let books = [];

const saveButton = document.querySelector(".save");
saveButton.addEventListener("click", () => {
    const titleInput = document.querySelector("#book-title");
    let bookId = (titleInput.value === undefined) ? showErrorVields() : titleInput.value;
    const authorInput = document.querySelector("#author");
    const bookAuthor = (authorInput.value === undefined) ? showErrorVields() : authorInput.value;
    const pagesInput = document.querySelector("#pages");
    const bookPages = (pagesInput.value === undefined) ? showErrorVields() : pagesInput.value;
    const annotationInput = document.querySelector("#annotation");

    let book = { 
        title: titleInput.value,
        author: authorInput.value,
        pages: pagesInput.value,
        annotation: (annotationInput.value === undefined) ? showErrorVields() : undefined
    };
    
    books.push(book);
    inputWindow.style = "animation: popin 0.3s linear;"
    inputWindow.addEventListener("animationend", function handler() {
        inputWindow.style = "display: none;"
        windowBackground.style = "";
        inputWindow.removeEventListener("animationend", handler);
    });
    console.log(book);
});