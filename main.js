const MAX_ANNOTATION = 320;

// Theme switch 
let darkmode = localStorage.getItem('dark-mode');
const themeSwitch = document.querySelector('.theme-switch');

const enableDarkmode = () => {
    document.body.classList.add('dark-mode')
    localStorage.setItem('dark-mode', 'active')
};
const disableDarkmode = () => {
    document.body.classList.remove('dark-mode')
    localStorage.setItem('dark-mode', null)
};

if(darkmode === "active") enableDarkmode();

themeSwitch.addEventListener("click", () => {
    darkmode = localStorage.getItem('dark-mode')
    darkmode !== "active" ? enableDarkmode(): disableDarkmode()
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
let readButtons = document.querySelectorAll('.read');
let anyError = false;

const saveButton = document.querySelector(".save");
saveButton.addEventListener("click", () => {
    anyError = false;
    const titleInput = document.querySelector("#book-title");
    let bookId = (titleInput.value === "") ? showErrorVields(titleInput) : titleInput.value;
    const authorInput = document.querySelector("#author");
    const bookAuthor = (authorInput.value === "") ? showErrorVields(authorInput) : authorInput.value;
    const pagesInput = document.querySelector("#pages");
    const bookPages = (pagesInput.value === "") ? showErrorVields(pagesInput) : pagesInput.value;
    const annotationInput = document.querySelector("#annotation");
    const imageInput = document.querySelector("#image");

    if (!anyError)
    {
        // Remove error outline if any
        titleInput.style = "border: 1px solid var(--input-border);";
        authorInput.style = "border: 1px solid var(--input-border);";
        pagesInput.style = "border: 1px solid var(--input-border);";
        
        let book = { 
            title: titleInput.value,
            author: authorInput.value,
            pages: pagesInput.value,
            annotation: annotationInput.value,
            image: imageInput.value 
        };
        
        addBook(book);
        
        inputWindow.style = "animation: popin 0.3s linear;"
        inputWindow.addEventListener("animationend", function handler() {
            inputWindow.style = "display: none;"
            windowBackground.style = "";
            inputWindow.removeEventListener("animationend", handler);
        });
        
        // Remove any value for future input
        titleInput.value = "";
        authorInput.value = "";
        pagesInput.value = "";
        annotationInput.value = "";
    }
    
    
});

let showErrorVields = (inputField) =>
{
    anyError = true;
    inputField.style = "border: 1px solid #e1002d";
}

let addBook = (book) => {

    const documentMain = document.querySelector("main");

    const parent = document.createElement('div'); // Parent book element
    parent.classList.add("book");
    documentMain.appendChild(parent);

    if (!(book.image === ""))
    {
        const image = document.createElement('img'); 
        image.src = book.image;
        parent.appendChild(image);
    }
    
    const data = document.createElement('div');
    data.classList.add("data");
    parent.appendChild(data);
    
    const main = document.createElement('div');
    main.classList.add("main");
    data.appendChild(main);

    const title = document.createElement('div');
    title.classList.add("title");
    title.textContent = book.title;
    main.appendChild(title);
    
    const author = document.createElement('div');
    author.classList.add("author");
    author.innerHTML = 'by ' + '<i>' + book.author + '</i>';
    main.appendChild(author);
    
    const pages = document.createElement('div');
    pages.classList.add("pages");
    pages.innerHTML = 'Pages: ' + '<strong>' + book.pages + '</strong>';
    main.appendChild(pages);
    
    if (!(book.annotation === "")) {
        const annotation = document.createElement('div');
        annotation.classList.add("annotation");
        annotation.innerHTML = '<strong>Annotation: </strong>' + book.annotation;
        main.appendChild(annotation);
    }

    const footer = document.createElement('div');
    footer.classList.add("footer");
    footer.innerHTML = '<div class="divider"></div>';
    const buttons = document.createElement('div');
    buttons.classList.add('buttons');

    const readButton = document.createElement('button');
    readButton.classList.add('read');
    readButton.textContent = "Not Read";
    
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

    buttons.appendChild(readButton);
    
    const deleteButton = document.createElement('button');
    deleteButton.classList.add('delete');
    deleteButton.textContent = "Delete";

    deleteButton.addEventListener("click", () => {
        parent.style = "animation: vanish 0.3s forwards; animation-property: opacity;";
        parent.addEventListener("animationend", function handler() {
            parent.remove();
        });
    });

    buttons.appendChild(deleteButton);

    
    const progress = document.createElement('div');
    progress.textContent = "On progress";
    progress.classList.add('progress');
    footer.appendChild(buttons);
    const divider = document.createElement('div');
    divider.classList.add('divider');
    footer.appendChild(divider);
    footer.appendChild(progress);

    data.appendChild(footer);
};