const addBtn = document.querySelector(".marker");
const dialog = document.querySelector(".addDialog");
const confirmBtn = document.getElementById("confirmBtn");
const title = document.getElementById("title");
const author = document.getElementById("author");
const pages = document.getElementById("pages");
const bookShelf = document.querySelector(".book-shelf");
const cancelBtn = document.querySelector("#cancelBtn");
const form = document.querySelector("form");

document.addEventListener("DOMContentLoaded", () => {
    displayBooks();
});

const myLibrary = [];

function Book(titleValue, authorValue, pagesValue, readStatus) {
    this.titleValue = titleValue;
    this.authorValue = authorValue;
    this.pagesValue = pagesValue;
    this.readStatus = readStatus;
    this.bookId = crypto.randomUUID();
}

function addBookToLibrary(titleValue, authorValue, pagesValue, readStatus) {
    const book = new Book(titleValue, authorValue, pagesValue, readStatus);
    myLibrary.push(book);
    displayBooks();
}

addBtn.addEventListener("click", () => {
    dialog.showModal();
});

cancelBtn.addEventListener("click", (event) => {
    event.preventDefault();
    dialog.close();
});

form.addEventListener("submit", (event) => {
    event.preventDefault();
    var readStatusBool = document.querySelector('input[name="readStatus"]:checked').value === "true";
    addBookToLibrary(title.value, author.value, pages.value, readStatusBool ? "Already read" : "Not read yet");
    dialog.close();
});

function displayBooks() {
    if (myLibrary.length === 0) {
        bookShelf.innerHTML = "<p>There are no books in your library!</p>";
    } else {
        bookShelf.innerHTML = "";
        for (const b of myLibrary) {
            const bookCard = document.createElement("div");
            bookCard.setAttribute("class", "book");
            const bookCover = document.createElement("div");
            bookCover.setAttribute("class", "book-cover");
            const showTitle = document.createElement("div");
            showTitle.setAttribute("class", "showTitle");
            const showAuthor = document.createElement("div");
            showAuthor.setAttribute("class", "showAuthor");
            const showPages = document.createElement("div");
            showPages.setAttribute("class", "showPages");
            const showRead = document.createElement("div");
            showRead.setAttribute("class", "showRead");
            const bookShadow = document.createElement("div");
            bookShadow.setAttribute("class", "book-shadow");
            showTitle.innerHTML = `<p>${b.titleValue}</p>`;
            showAuthor.innerHTML = `<p>${b.authorValue}</p>`;
            showPages.innerHTML = `<p>${b.pagesValue}</p>`;
            showRead.innerHTML = `<p>${b.readStatus}</p>`;
            bookCover.appendChild(showTitle);
            bookCover.appendChild(showAuthor);
            bookCover.appendChild(showPages);
            bookCover.appendChild(showRead);
            bookCard.appendChild(bookCover);
            bookCard.appendChild(bookShadow);
            bookShelf.appendChild(bookCard);
        }
    }
}