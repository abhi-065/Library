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

class Book {

    constructor(titleValue, authorValue, pagesValue, readStatusBool) {
        this.titleValue = titleValue;
        this.authorValue = authorValue;
        this.pagesValue = pagesValue;
        this.readStatusBool = readStatusBool;
        this.bookId = crypto.randomUUID();
    }


}

function addBookToLibrary(titleValue, authorValue, pagesValue, readStatusBool) {
    const book = new Book(titleValue, authorValue, pagesValue, readStatusBool);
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
    addBookToLibrary(title.value, author.value, pages.value, readStatusBool);
    dialog.close();
});

bookShelf.addEventListener("click", (event) => {
    if (event.target.classList.contains("book-marker")) {
        const id = event.target.dataset.id;
        const index = myLibrary.findIndex(book => book.bookId === id);
        myLibrary[index].readStatusBool = !myLibrary[index].readStatusBool;
        displayBooks();
    }
    else if (event.target.classList.contains("remove-book")) {
        const id = event.target.dataset.id;
        const index = myLibrary.findIndex(book => book.bookId === id);
        myLibrary.splice(index, 1);
        displayBooks();
    }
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
            const removeBook = document.createElement("button");
            removeBook.setAttribute("class", "remove-book");
            removeBook.dataset.id = b.bookId;
            const bookShadow = document.createElement("div");
            bookShadow.setAttribute("class", "book-shadow");
            const bookMarker = document.createElement("button");
            bookMarker.setAttribute("class", "book-marker");
            bookMarker.dataset.id = b.bookId;
            const bookStatus = document.createElement("div");
            bookStatus.setAttribute("class", "book-status");
            showTitle.innerHTML = `<p>${b.titleValue}</p>`;
            showAuthor.innerHTML = `<p>${b.authorValue}</p>`;
            showPages.innerHTML = `<p>${b.pagesValue}</p>`;
            showRead.innerHTML = `<p>${b.readStatusBool ? "Already read" : "Not read yet"}</p>`;
            bookStatus.innerHTML = b.readStatusBool 
                                    ? `<svg xmlns="http://www.w3.org/2000/svg" height="24px" viewBox="0 -960 960 960" width="24px" fill="#545454"><path d="m644-428-58-58q9-47-27-88t-93-32l-58-58q17-8 34.5-12t37.5-4q75 0 127.5 52.5T660-500q0 20-4 37.5T644-428Zm128 126-58-56q38-29 67.5-63.5T832-500q-50-101-143.5-160.5T480-720q-29 0-57 4t-55 12l-62-62q41-17 84-25.5t90-8.5q151 0 269 83.5T920-500q-23 59-60.5 109.5T772-302Zm20 246L624-222q-35 11-70.5 16.5T480-200q-151 0-269-83.5T40-500q21-53 53-98.5t73-81.5L56-792l56-56 736 736-56 56ZM222-624q-29 26-53 57t-41 67q50 101 143.5 160.5T480-280q20 0 39-2.5t39-5.5l-36-38q-11 3-21 4.5t-21 1.5q-75 0-127.5-52.5T300-500q0-11 1.5-21t4.5-21l-84-82Zm319 93Zm-151 75Z"/></svg>`
                                    : `<svg xmlns="http://www.w3.org/2000/svg" height="24px" viewBox="0 -960 960 960" width="24px" fill="#545454"><path d="M607.5-372.5Q660-425 660-500t-52.5-127.5Q555-680 480-680t-127.5 52.5Q300-575 300-500t52.5 127.5Q405-320 480-320t127.5-52.5Zm-204-51Q372-455 372-500t31.5-76.5Q435-608 480-608t76.5 31.5Q588-545 588-500t-31.5 76.5Q525-392 480-392t-76.5-31.5ZM214-281.5Q94-363 40-500q54-137 174-218.5T480-800q146 0 266 81.5T920-500q-54 137-174 218.5T480-200q-146 0-266-81.5ZM480-500Zm207.5 160.5Q782-399 832-500q-50-101-144.5-160.5T480-720q-113 0-207.5 59.5T128-500q50 101 144.5 160.5T480-280q113 0 207.5-59.5Z"/></svg>`;
            removeBook.innerHTML = `<svg xmlns="http://www.w3.org/2000/svg" height="24px" viewBox="0 -960 960 960" width="24px" fill="#545454"><path d="M280-120q-33 0-56.5-23.5T200-200v-520h-40v-80h200v-40h240v40h200v80h-40v520q0 33-23.5 56.5T680-120H280Zm400-600H280v520h400v-520ZM360-280h80v-360h-80v360Zm160 0h80v-360h-80v360ZM280-720v520-520Z"/></svg>`;
            bookCover.appendChild(showTitle);
            bookCover.appendChild(showAuthor);
            bookCover.appendChild(showPages);
            bookCover.appendChild(showRead);
            bookCover.appendChild(removeBook);
            bookCard.appendChild(bookCover);
            bookCard.appendChild(bookShadow);
            bookMarker.appendChild(bookStatus);
            bookCard.appendChild(bookMarker);
            bookShelf.appendChild(bookCard);
        }
    }
}