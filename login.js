function getUsers() {
    return JSON.parse(localStorage.getItem("eventhub_users")) || [];
}

function saveSession(user) {
    localStorage.setItem("eventhub_session", JSON.stringify(user));
}

function register() {

    const u = document.getElementById("username").value;
    const p = document.getElementById("password").value;

    let users = getUsers();

    if (users.find(x => x.username === u)) {
        alert("User exists");
        return;
    }

    users.push({ username: u, password: p });
    localStorage.setItem("eventhub_users", JSON.stringify(users));

    alert("Registered!");
}

function login() {

    const u = document.getElementById("username").value;
    const p = document.getElementById("password").value;

    let users = getUsers();

    const user = users.find(x => x.username === u && x.password === p);

    if (!user) {
        alert("Invalid login");
        return;
    }

    saveSession(user);

    window.location.href = "index.html";
}

