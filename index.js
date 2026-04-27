// ===== ЗАВАНТАЖЕННЯ З ПАМʼЯТІ =====
let books = JSON.parse(localStorage.getItem("books")) || [];
let visitors = JSON.parse(localStorage.getItem("visitors")) || [];
let id = JSON.parse(localStorage.getItem("visitorId")) || 1;


// ===== ЗБЕРЕЖЕННЯ =====
function save() {
    localStorage.setItem("books", JSON.stringify(books));
    localStorage.setItem("visitors", JSON.stringify(visitors));
    localStorage.setItem("visitorId", JSON.stringify(id));
}


// ===== КНИГИ =====
document.getElementById("addBook").onclick = function () {
    let name = document.getElementById("bookName").value.trim();
    let author = document.getElementById("bookAuthor").value.trim();
    let count = Number(document.getElementById("bookCount").value);

    if (!name || !author || count <= 0) {
        alert("Помилка");
        return;
    }

    books.push({ name, author, count });

    save();
    renderBooks();
};

function renderBooks() {
    let table = document.getElementById("bookTable");

    table.innerHTML = `
        <tr>
            <th>назва</th>
            <th>автор</th>
            <th>кількість</th>
            <th>дії</th>
        </tr>
    `;

    books.forEach((b, i) => {
        table.innerHTML += `
            <tr>
                <td>${b.name}</td>
                <td>${b.author}</td>
                <td>${b.count}</td>
                <td><button onclick="deleteBook(${i})">вилалити</button></td>
            </tr>
        `;
    });
}

function deleteBook(i) {
    books.splice(i, 1);
    save();
    renderBooks();
}


// ===== ВІДВІДУВАЧІ =====
document.getElementById("addVisitor").onclick = function () {
    let name = document.getElementById("visitorName").value.trim();
    let phone = document.getElementById("visitorPhone").value.trim();

    if (!name || !phone) {
        alert("Помилка!");
        return;
    }

    visitors.push({ id, name, phone });
    id++;

    save();
    renderVisitors();
};

function renderVisitors() {
    let table = document.getElementById("visitorTable");

    table.innerHTML = `
        <tr>
            <th>Id</th>
            <th>імя</th>
            <th>телефон</th>
            <th>дії</th>
        </tr>
    `;

    visitors.forEach((v, i) => {
        table.innerHTML += `
            <tr>
                <td>${v.id}</td>
                <td>${v.name}</td>
                <td>${v.phone}</td>
                <td><button onclick="deleteVisitor(${i})">вилалити</button></td>
            </tr>
        `;
    });
}

function deleteVisitor(i) {
    visitors.splice(i, 1);
    save();
    renderVisitors();
}


renderBooks();
renderVisitors();