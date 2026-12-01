import { defaultUsers } from "./data.js";
const usersList = document.getElementById("usersList");

const addUserBtn = document.getElementById("addUserBtn");
const userModal = document.getElementById("userModal");
const userForm = document.getElementById("userForm");

const cancelBtn = document.getElementById("cancelBtn");
const themeToggle = document.getElementById("themeToggle");

const nameInput = document.getElementById("name");
const emailInput = document.getElementById("email");
const roleInput = document.getElementById("role");
const statusInput = document.getElementById("status");
const userIdInput = document.getElementById("userId");

const modalTitle = document.getElementById("modalTitle");

const defaultUsers = [
    {
        id: 1,
        name: "Ali Valiyev",
        email: "ali@example.com",
        role: "Admin",
        status: "Active"
    },
    {
        id: 2,
        name: "Malika Karimova",
        email: "malika@example.com",
        role: "User",
        status: "Active"
    },
    {
        id: 3,
        name: "Jasur Toshmatov",
        email: "jasur@example.com",
        role: "User",
        status: "Inactive"
    },
    {
        id: 4,
        name: "Zarina Umarova",
        email: "zarina@example.com",
        role: "Moderator",
        status: "Active"
    },
    {
        id: 5,
        name: "Otabek Xolmatov",
        email: "otabek@example.com",
        role: "User",
        status: "Active"
    },
    {
        id: 6,
        name: "Madina Rustamova",
        email: "madina@example.com",
        role: "User",
        status: "Inactive"
    },
    {
        id: 7,
        name: "Bobur Rahimov",
        email: "bobur@example.com",
        role: "Admin",
        status: "Active"
    },
    {
        id: 8,
        name: "Shahnoza Tursunova",
        email: "shahnoza@example.com",
        role: "User",
        status: "Active"
    },
    {
        id: 9,
        name: "Doston Ergashev",
        email: "doston@example.com",
        role: "Moderator",
        status: "Inactive"
    },
    {
        id: 10,
        name: "Nigora Sobirova",
        email: "nigora@example.com",
        role: "User",
        status: "Active"
    }
];


let users = JSON.parse(localStorage.getItem("users")) || defaultUsers;

function saveUsers() {
    localStorage.setItem("users", JSON.stringify(users));
}


function renderUsers() {

    usersList.innerHTML = "";

    if (users.length === 0) {
        usersList.innerHTML = `
            <div class="empty">
                No users found
            </div>
        `;
        return;
    }

    users.forEach(user => {

        const initials = user.name
            .trim()
            .split(/\s+/)
            .map(word => word[0])
            .join("")
            .substring(0, 2)
            .toUpperCase();

        usersList.innerHTML += `
            <div class="user-card">

                <div class="user-info">

                    <div class="avatar">
                        ${initials}
                    </div>

                    <div class="user-details">
                        <h3 title="${user.name}">
                            ${user.name}
                        </h3>

                        <p title="${user.email}">
                            ${user.email}
                        </p>
                    </div>

                    <div class="actions">

                        <button class="edit-btn"
                            onclick="editUser(${user.id})"
                            title="Edit">
                            ✎
                        </button>

                        <button class="delete-btn"
                            onclick="deleteUser(${user.id})"
                            title="Delete">
                            ♜
                        </button>

                    </div>

                </div>

                <hr class="card-line">

                <div class="card-footer">

                    <span class="role">
                        ${user.role}
                    </span>

                    <span class="status ${
                        user.status === "Active"
                        ? "active"
                        : "inactive"
                    }">
                        ● ${user.status}
                    </span>

                </div>

            </div>
        `;

    });

}


addUserBtn.addEventListener("click", () => {

    userForm.reset();

    userIdInput.value = "";

    modalTitle.textContent = "Add User";

    userModal.classList.add("show");

});


cancelBtn.addEventListener("click", () => {

    userModal.classList.remove("show");

});

userModal.addEventListener("click", (e) => {

    if (e.target === userModal) {
        userModal.classList.remove("show");
    }

});


userForm.addEventListener("submit", (e) => {

    e.preventDefault();

    const id = userIdInput.value;

    const newUser = {

        id: id ? Number(id) : Date.now(),

        name: nameInput.value.trim(),

        email: emailInput.value.trim(),

        role: roleInput.value,

        status: statusInput.value

    };

    if (!newUser.name || !newUser.email) {
        return;
    }

    if (id) {

        users = users.map(user => {

            return user.id === Number(id)
                ? newUser
                : user;

        });

    } else {

        users.push(newUser);

    }

    saveUsers();

    renderUsers();

    userModal.classList.remove("show");

    userForm.reset();

});


function editUser(id) {

    const user = users.find(user => user.id === id);

    if (!user) return;

    userIdInput.value = user.id;

    nameInput.value = user.name;

    emailInput.value = user.email;

    roleInput.value = user.role;

    statusInput.value = user.status;

    modalTitle.textContent = "Edit User";

    userModal.classList.add("show");

}


function deleteUser(id) {

    const confirmDelete = confirm(
        "Are you sure you want to delete this user?"
    );

    if (!confirmDelete) return;

    users = users.filter(user => user.id !== id);

    saveUsers();

    renderUsers();

}


let savedTheme = localStorage.getItem("theme") || "light";

function applyTheme() {

    if (savedTheme === "dark") {

        document.body.classList.add("dark");

        themeToggle.textContent = "☀️";

    } else {

        document.body.classList.remove("dark");

        themeToggle.textContent = "🌙";

    }

}

themeToggle.addEventListener("click", () => {

    savedTheme = savedTheme === "light"
        ? "dark"
        : "light";

    localStorage.setItem("theme", savedTheme);

    applyTheme();

});


applyTheme();

renderUsers();
