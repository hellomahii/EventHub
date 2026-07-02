

const eventForm = document.getElementById("eventForm");
const eventContainer = document.getElementById("eventContainer");

const searchInput = document.getElementById("searchInput");

const categoryFilter = document.getElementById("categoryFilter");
const priorityFilter = document.getElementById("priorityFilter");
const statusFilter = document.getElementById("statusFilter");

const totalEventsEl = document.getElementById("totalEvents");
const upcomingEventsEl = document.getElementById("upcomingEvents");
const completedEventsEl = document.getElementById("completedEvents");
const cancelledEventsEl = document.getElementById("cancelledEvents");

const toast = document.getElementById("toast");

const themeBtn = document.getElementById("themeBtn");
const heroBtn = document.getElementById("heroBtn");
const floatingBtn = document.getElementById("floatingBtn");
const scrollTopBtn = document.getElementById("scrollTop");

const charCount = document.getElementById("charCount");


const calendar = document.getElementById("calendar");
const monthYear = document.getElementById("monthYear");
const prevMonth = document.getElementById("prevMonth");
const nextMonth = document.getElementById("nextMonth");


const activityLog = document.getElementById("activityLog");


const inputs = {
    title: document.getElementById("title"),
    organizer: document.getElementById("organizer"),
    date: document.getElementById("date"),
    time: document.getElementById("time"),
    location: document.getElementById("location"),
    banner: document.getElementById("banner"),
    category: document.getElementById("category"),
    priority: document.getElementById("priority"),
    description: document.getElementById("description")
};


let events = [];
let editId = null;

let currentDate = new Date();


let isDark = true;


const sampleEvents = [
    {
        id: 1,
        title: "Tech Conference 2026",
        organizer: "EventHub Team",
        date: "2026-07-10",
        time: "10:00",
        location: "Delhi Convention Center",
        banner: "https://images.unsplash.com/photo-1505373877841-8d25f7d46678",
        category: "Conference",
        priority: "High",
        description: "A large scale technology conference featuring AI, Web Dev, and startups.",
        status: "Upcoming"
    },
    {
        id: 2,
        title: "UI/UX Workshop",
        organizer: "Design Club",
        date: "2026-07-05",
        time: "14:00",
        location: "Bennett University",
        banner: "https://images.unsplash.com/photo-1559028012-481c04fa702d",
        category: "Workshop",
        priority: "Medium",
        description: "Hands-on workshop on modern UI/UX principles.",
        status: "Upcoming"
    },
    {
        id: 3,
        title: "Startup Meetup",
        organizer: "Entrepreneurs Hub",
        date: "2026-06-28",
        time: "18:00",
        location: "Noida Sector 62",
        banner: "https://images.unsplash.com/photo-1556761175-b413da4baf72",
        category: "Meeting",
        priority: "Low",
        description: "Networking event for startups and founders.",
        status: "Completed"
    }
];



const STORAGE_KEY = "eventhub_events";

function saveToStorage() {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(events));
}

function loadFromStorage() {
    const data = localStorage.getItem(STORAGE_KEY);
    if (data) {
        events = JSON.parse(data);
    } else {
        events = sampleEvents;
        saveToStorage();
    }
}


function loginUser(username, password) {

    const users = getUsers();

    const user = users.find(
        u => u.username === username && u.password === password
    );

    if (!user) {
        showToast("Invalid credentials ❌", "error");
        return false;
    }

    currentUser = user;

    saveSession(user);

    showToast("Login successful 🔐");

    return true;
}

function logoutUser() {
    localStorage.removeItem("loggedIn");
    window.location.href = "login.html";
}




function generateId() {
    return Date.now();
}

function formatDate(dateStr) {
    const options = { year: "numeric", month: "short", day: "numeric" };
    return new Date(dateStr).toLocaleDateString("en-US", options);
}

function showToast(message, type = "success") {
    toast.textContent = message;
    toast.className = "";
    toast.classList.add("show", type);

    setTimeout(() => {
        toast.classList.remove("show");
    }, 2500);
}

function getEventById(id) {
    return events.find(e => e.id === id);
}



function initApp() {
    loadFromStorage();
    console.log("EventHub Initialized 🚀");
}



initApp();


function toggleTheme() {
    document.body.classList.toggle("light");

    isDark = !isDark;

    const icon = themeBtn.querySelector("i");

    if (isDark) {
        icon.classList.remove("fa-sun");
        icon.classList.add("fa-moon");
        showToast("Dark mode enabled 🌙");
    } else {
        icon.classList.remove("fa-moon");
        icon.classList.add("fa-sun");
        showToast("Light mode enabled ☀️");
    }
}


function notify(message, type = "success") {
    showToast(message, type);
}



function updateCharCount() {
    const len = inputs.description.value.length;
    charCount.textContent = `${len} / 300`;

    if (len > 250) {
        charCount.style.color = "#ef4444";
    } else {
        charCount.style.color = "#94A3B8";
    }
}



function handleScroll() {
    if (window.scrollY > 300) {
        scrollTopBtn.classList.add("show");
    } else {
        scrollTopBtn.classList.remove("show");
    }
}

function scrollToTop() {
    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });
}


function handleFloatingButton() {
    eventForm.scrollIntoView({
        behavior: "smooth"
    });

    inputs.title.focus();

    showToast("Create your event ✨");
}


function handleHeroButton() {
    eventForm.scrollIntoView({
        behavior: "smooth"
    });

    inputs.title.focus();
}


function validateFormUI() {
    const title = inputs.title.value.trim();

    if (title.length > 0 && title.length < 3) {
        inputs.title.style.borderColor = "#ef4444";
    } else {
        inputs.title.style.borderColor = "rgba(255,255,255,.12)";
    }
}




themeBtn.addEventListener("click", toggleTheme);

heroBtn.addEventListener("click", handleHeroButton);
floatingBtn.addEventListener("click", handleFloatingButton);

window.addEventListener("scroll", handleScroll);
scrollTopBtn.addEventListener("click", scrollToTop);

inputs.description.addEventListener("input", updateCharCount);

inputs.title.addEventListener("input", validateFormUI);

categoryFilter.addEventListener("change", () => {});
priorityFilter.addEventListener("change", () => {});
statusFilter.addEventListener("change", () => {});


document.addEventListener("keydown", (e) => {


    if (e.ctrlKey && e.key === "k") {
        e.preventDefault();
        searchInput.focus();
    }

    if (e.ctrlKey && e.key === "n") {
        e.preventDefault();
        eventForm.scrollIntoView({ behavior: "smooth" });
        inputs.title.focus();
    }
});



function initUI() {

    updateCharCount();

    window.addEventListener("scroll", handleScroll);

    console.log("UI Interactions Ready ⚡");
}

initUI();



function saveEvent(event) {
    event.preventDefault();

    const newEvent = {
        id: editId ? editId : generateId(),

        title: inputs.title.value.trim(),
        organizer: inputs.organizer.value.trim(),
        date: inputs.date.value,
        time: inputs.time.value,
        location: inputs.location.value.trim(),
        banner: inputs.banner.value.trim() ||
                "https://images.unsplash.com/photo-1505373877841-8d25f7d46678",

        category: inputs.category.value,
        priority: inputs.priority.value,

        description: inputs.description.value.trim(),

        status: "Upcoming"
    };

    if (!newEvent.title || !newEvent.date || !newEvent.time) {
        showToast("Please fill required fields ⚠️", "error");
        return;
    }

    if (editId) {
        const index = events.findIndex(e => e.id === editId);
        events[index] = { ...events[index], ...newEvent };
        editId = null;
        showToast("Event updated successfully ✏️");
    } else {
        events.push(newEvent);
        showToast("Event created successfully 🎉");
    }

    saveToStorage();
    renderEvents();
    updateStats();
    addActivity(editId ? "updated" : "created", newEvent.title);

    eventForm.reset();
    updateCharCount();
}


function renderEvents(list = events) {

    eventContainer.innerHTML = "";

    if (list.length === 0) {
        eventContainer.innerHTML = `
            <div class="empty-state">
                <i class="fa-solid fa-calendar-xmark"></i>
                <h2>No Events Found</h2>
                <p>Create your first event and start organizing your schedule like a pro.</p>
            </div>
        `;
        return;
    }

    list.forEach(event => {

        const card = document.createElement("div");
        card.className = "event-card";

        card.innerHTML = `
            <img class="event-banner" src="${event.banner}" />

            <div class="event-content">

                <div class="event-header">
                    <h3 class="event-title">${event.title}</h3>
                    <span class="event-date">${formatDate(event.date)}</span>
                </div>

                <p class="event-description">
                    ${event.description || "No description provided."}
                </p>

                <div class="event-meta">
                    <div class="meta-item"><i class="fa fa-clock"></i> ${event.time}</div>
                    <div class="meta-item"><i class="fa fa-map-marker"></i> ${event.location || "Not set"}</div>
                </div>

                <div class="badge-row">
                    <span class="badge category">${event.category}</span>
                    <span class="badge priority-${event.priority.toLowerCase()}">${event.priority}</span>
                </div>

                <div class="card-footer">

                    <span class="status status-${event.status.toLowerCase()}">
                        ${event.status}
                    </span>

                    <div class="action-buttons">

                        <button class="action-btn edit-btn" onclick="editEvent(${event.id})">
                            <i class="fa fa-edit"></i>
                        </button>

                        <button class="action-btn complete-btn" onclick="completeEvent(${event.id})">
                            <i class="fa fa-check"></i>
                        </button>

                        <button class="action-btn delete-btn" onclick="deleteEvent(${event.id})">
                            <i class="fa fa-trash"></i>
                        </button>

                    </div>

                </div>

            </div>
        `;

        eventContainer.appendChild(card);
    });
}


function updateStats() {

    totalEventsEl.textContent = events.length;

    upcomingEventsEl.textContent =
        events.filter(e => e.status === "Upcoming").length;

    completedEventsEl.textContent =
        events.filter(e => e.status === "Completed").length;

    cancelledEventsEl.textContent =
        events.filter(e => e.status === "Cancelled").length;
}



function addActivity(type, title) {

    const item = document.createElement("div");
    item.className = "activity-item";

    item.innerHTML = `
        <div class="activity-icon">
            <i class="fa-solid fa-bolt"></i>
        </div>

        <div class="activity-content">
            <h4>Event ${type}</h4>
            <p>${title}</p>
            <div class="activity-time">${new Date().toLocaleString()}</div>
        </div>
    `;

    activityLog.prepend(item);
}


eventForm.addEventListener("submit", saveEvent);


function initRender() {
    renderEvents();
    updateStats();
    console.log("Events Rendered 🎯");
}

initRender();




function editEvent(id) {

    const event = getEventById(id);

    if (!event) return;

    inputs.title.value = event.title;
    inputs.organizer.value = event.organizer;
    inputs.date.value = event.date;
    inputs.time.value = event.time;
    inputs.location.value = event.location;
    inputs.banner.value = event.banner;
    inputs.category.value = event.category;
    inputs.priority.value = event.priority;
    inputs.description.value = event.description;

    editId = id;

    eventForm.scrollIntoView({ behavior: "smooth" });

    showToast("Editing event ✏️");
}



function deleteEvent(id) {

    const event = getEventById(id);

    if (!event) return;

    events = events.filter(e => e.id !== id);

    saveToStorage();
    renderEvents();
    updateStats();

    addActivity("deleted", event.title);

    showToast("Event deleted ❌", "error");
}



function completeEvent(id) {

    const event = getEventById(id);

    if (!event) return;

    event.status = "Completed";

    saveToStorage();
    renderEvents();
    updateStats();

    addActivity("completed", event.title);

    showToast("Marked as completed ✅");
}


function cancelEvent(id) {

    const event = getEventById(id);

    if (!event) return;

    event.status = "Cancelled";

    saveToStorage();
    renderEvents();
    updateStats();

    addActivity("cancelled", event.title);

    showToast("Event cancelled ⚠️", "warning");
}


function duplicateEvent(id) {

    const event = getEventById(id);

    if (!event) return;

    const copy = {
        ...event,
        id: generateId(),
        title: event.title + " (Copy)",
        status: "Upcoming"
    };

    events.push(copy);

    saveToStorage();
    renderEvents();
    updateStats();

    addActivity("duplicated", copy.title);

    showToast("Event duplicated 📋");
}

window.editEvent = editEvent;
window.deleteEvent = deleteEvent;
window.completeEvent = completeEvent;
window.cancelEvent = cancelEvent;
window.duplicateEvent = duplicateEvent;



function searchEvents(query) {

    query = query.toLowerCase().trim();

    const filtered = events.filter(event => {

        return (
            (event.title || "").toLowerCase().includes(query) ||
            (event.organizer || "").toLowerCase().includes(query) ||
            (event.location || "").toLowerCase().includes(query) ||
            (event.category || "").toLowerCase().includes(query)
        );

    });

    console.log(filtered);

    renderEvents(filtered);

}


function filterEvents() {

    let filtered = [...events];

    const category = categoryFilter.value;
    const priority = priorityFilter.value;
    const status = statusFilter.value;

    if (category !== "all") {
        filtered = filtered.filter(e => e.category === category);
    }

    if (priority !== "all") {
        filtered = filtered.filter(e => e.priority === priority);
    }

    if (status !== "all") {
        filtered = filtered.filter(e => e.status === status);
    }

    renderEvents(filtered);
}


let sortAsc = true;

function sortEvents() {

    const sorted = [...events].sort((a, b) => {

        const dateA = new Date(a.date);
        const dateB = new Date(b.date);

        return sortAsc ? dateA - dateB : dateB - dateA;
    });

    sortAsc = !sortAsc;

    renderEvents(sorted);

    showToast(
        sortAsc
            ? "Sorted: Newest first 📅"
            : "Sorted: Oldest first 📅"
    );
}


categoryFilter.addEventListener("change", filterEvents);
priorityFilter.addEventListener("change", filterEvents);
statusFilter.addEventListener("change", filterEvents);


searchInput.addEventListener("input", (e) => {
    console.log("Searching:", e.target.value);
    searchEvents(e.target.value);
});;


const sortBtn = document.getElementById("sortBtn");

if (sortBtn) {
    sortBtn.addEventListener("click", sortEvents);
}


function resetView() {
    renderEvents(events);
}




function renderCalendar() {

    const year = currentDate.getFullYear();
    const month = currentDate.getMonth();

    const firstDay = new Date(year, month, 1);
    const lastDay = new Date(year, month + 1, 0);

    const startDay = firstDay.getDay();
    const totalDays = lastDay.getDate();

    const monthNames = [
        "January","February","March","April","May","June",
        "July","August","September","October","November","December"
    ];

    monthYear.textContent = `${monthNames[month]} ${year}`;

    calendar.innerHTML = "";


    for (let i = 0; i < startDay; i++) {
        const empty = document.createElement("div");
        empty.classList.add("day", "inactive");
        calendar.appendChild(empty);
    }



    for (let day = 1; day <= totalDays; day++) {

        const dateStr = `${year}-${String(month + 1).padStart(2, "0")}-${String(day).padStart(2, "0")}`;

        const dayEl = document.createElement("div");
        dayEl.classList.add("day");

        dayEl.textContent = day;

        const today = new Date();
        if (
            day === today.getDate() &&
            month === today.getMonth() &&
            year === today.getFullYear()
        ) {
            dayEl.classList.add("today");
        }

        const hasEvent = events.some(e => e.date === dateStr);

        if (hasEvent) {
            dayEl.classList.add("has-event");
        }

        dayEl.addEventListener("click", () => {

            const dayEvents = events.filter(e => e.date === dateStr);

            if (dayEvents.length > 0) {
                renderEvents(dayEvents);
                showToast(`Showing ${dayEvents.length} event(s) 📅`);
            } else {
                showToast("No events on this day");
            }
        });

        calendar.appendChild(dayEl);
    }
}


function changeMonth(direction) {

    currentDate.setMonth(currentDate.getMonth() + direction);

    renderCalendar();
}


prevMonth.addEventListener("click", () => changeMonth(-1));
nextMonth.addEventListener("click", () => changeMonth(1));


renderCalendar();


function syncCalendar() {
    renderCalendar();
}

const originalRenderEvents = renderEvents;

renderEvents = function(list = events) {

    originalRenderEvents(list);
    syncCalendar();
};




function safeSave() {
    try {
        saveToStorage();
    } catch (err) {
        console.error("Storage error:", err);
        showToast("Storage error ❌", "error");
    }
}



function safeRender() {
    try {
        renderEvents();
        updateStats();
    } catch (err) {
        console.error("Render error:", err);
        showToast("Render error ❌", "error");
    }
}


let toastQueue = [];
let toastActive = false;

function queueToast(message, type = "success") {
    toastQueue.push({ message, type });

    if (!toastActive) {
        processToastQueue();
    }
}

function processToastQueue() {

    if (toastQueue.length === 0) {
        toastActive = false;
        return;
    }

    toastActive = true;

    const { message, type } = toastQueue.shift();

    toast.textContent = message;
    toast.className = "";
    toast.classList.add("show", type);

    setTimeout(() => {
        toast.classList.remove("show");
        setTimeout(processToastQueue, 300);
    }, 2200);
}


function improveEmptyState() {

    if (events.length === 0) {

        eventContainer.innerHTML = `
            <div class="empty-state float">
                <i class="fa-solid fa-calendar-plus"></i>
                <h2>No Events Yet</h2>
                <p>Create your first event using the form above and start organizing your schedule like a pro 🚀</p>
            </div>
        `;
    }
}


function smartNotify(action, title) {

    const messages = {
        created: `Event "${title}" created 🎉`,
        updated: `Event "${title}" updated ✏️`,
        deleted: `Event "${title}" deleted ❌`,
        completed: `Event "${title}" completed ✅`,
        cancelled: `Event "${title}" cancelled ⚠️`,
        duplicated: `Event "${title}" duplicated 📋`
    };

    queueToast(messages[action] || "Action completed");
}


function enhancedActivity(type, title) {

    const icons = {
        created: "fa-plus",
        updated: "fa-pen",
        deleted: "fa-trash",
        completed: "fa-check",
        cancelled: "fa-ban",
        duplicated: "fa-copy"
    };

    const item = document.createElement("div");
    item.className = "activity-item fade-in";

    item.innerHTML = `
        <div class="activity-icon">
            <i class="fa-solid ${icons[type] || "fa-bolt"}"></i>
        </div>

        <div class="activity-content">
            <h4>${type.toUpperCase()} Event</h4>
            <p>${title}</p>
            <div class="activity-time">${new Date().toLocaleString()}</div>
        </div>
    `;

    activityLog.prepend(item);
}


function smoothScrollFix() {

    document.documentElement.style.scrollBehavior = "smooth";
}


function cleanupUI() {

    improveEmptyState();
    smoothScrollFix();
}

addActivity = enhancedActivity;


function safeCreateEvent(callback) {

    try {
        callback();
        safeSave();
        safeRender();
    } catch (err) {
        console.error(err);
        showToast("Something went wrong ⚠️", "error");
    }
}


function exportEvents() {

    const data = JSON.stringify(events, null, 2);

    const blob = new Blob([data], { type: "application/json" });

    const url = URL.createObjectURL(blob);

    const a = document.createElement("a");

    a.href = url;
    a.download = "eventhub_backup.json";

    a.click();

    URL.revokeObjectURL(url);

    showToast("Events exported 📦");
}


function initPolish() {

    cleanupUI();

    console.log("UI Polish Layer Loaded ✨");
}

initPolish();



if (!Array.isArray(events)) {
    events = [];
}

function safe(val, fallback = "") {
    return val ? val : fallback;
}


function mobileFixes() {

    const isMobile = window.innerWidth < 768;

    if (isMobile) {

        document.body.classList.add("mobile");

        document.querySelectorAll(".event-card").forEach(card => {
            card.style.transition = "none";
        });
    }
}


function optimizePerformance() {

    let scrollTimeout;

    window.addEventListener("scroll", () => {

        clearTimeout(scrollTimeout);

        scrollTimeout = setTimeout(() => {
            handleScroll();
        }, 50);
    });

    if (activityLog && activityLog.children.length > 30) {
        while (activityLog.children.length > 30) {
            activityLog.removeChild(activityLog.lastChild);
        }
    }
}


function handleEdgeCases() {

    inputs.title.addEventListener("blur", () => {
        if (!inputs.title.value.trim()) {
            inputs.title.style.borderColor = "#ef4444";
        }
    });

    inputs.date.addEventListener("change", () => {
        const selected = new Date(inputs.date.value);
        const now = new Date();

        if (selected < now.setHours(0,0,0,0)) {
            showToast("Past dates may not be valid ⚠️", "warning");
        }
    });
}


function finalRender() {

    try {
        renderEvents();
        updateStats();
        renderCalendar();
    } catch (err) {
        console.error("Final render error:", err);
    }
}


function bootEventHub() {

    console.log("Booting EventHub 🚀");

    loadFromStorage();

    finalRender();

    cleanupUI();

    optimizePerformance();

    mobileFixes();

    handleEdgeCases();

    renderCalendar();

    setTimeout(() => {
        showToast("Welcome to EventHub 🎉");
    }, 800);

    console.log("EventHub Ready ✅");
}


window.addEventListener("load", bootEventHub);


window.EventHub = {
    events,
    renderEvents,
    updateStats,
    exportEvents
};
