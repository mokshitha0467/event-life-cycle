// ================= AUTH SYSTEM =================

// Signup function
async function signup() {
    const email = document.getElementById("email").value.trim();
    const password = document.getElementById("password").value.trim();
    const role = document.getElementById("role").value;

    if (!email || !password) {
        alert("Please enter email and password");
        return;
    }

    try {
        const response = await fetch("http://localhost:8080/api/users/signup", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ email, password, role })
        });

        if (response.ok) {
            alert("Signup successful! You can now login.");
        } else {
            alert("Signup failed!");
        }
    } catch (err) {
        console.error(err);
        alert("Error connecting to server");
    }
}

// Login function
async function login() {
    const email = document.getElementById("email").value.trim();
    const password = document.getElementById("password").value.trim();
    const role = document.getElementById("role").value;

    if (!email || !password) {
        alert("Enter valid credentials");
        return;
    }

    try {
        const response = await fetch("http://localhost:8080/api/users/login", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ email, password, role })
        });

        if (response.ok) {
            const user = await response.json();
            localStorage.setItem("currentUser", JSON.stringify(user));

            if (role === "admin") {
                window.location.href = "admin.html";
            } else {
                window.location.href = "dashboard.html";
            }
        } else {
            alert("Invalid credentials");
        }
    } catch (err) {
        console.error(err);
        alert("Error connecting to server");
    }
}

// Logout
function logout() {
    localStorage.removeItem("currentUser");
    window.location.href = "index.html";
}

// ================= EVENT SYSTEM =================

// Load events for users
async function loadEvents() {
    const container = document.getElementById("eventsContainer");
    if (!container) return;

    container.innerHTML = "";

    try {
        const response = await fetch("http://localhost:8080/api/events");
        const events = await response.json();

        if (events.length === 0) {
            container.innerHTML = "<h3 style='text-align:center;'>No events available</h3>";
            return;
        }

        events.forEach(event => {
            container.innerHTML += `
                <div class="event-card">
                    <h3>${event.title}</h3>
                    <p><b>Location:</b> ${event.location}</p>
                    <p><b>Date:</b> ${event.date}</p>
                    <p><b>Available Seats:</b> ${event.seats}</p>
                    <p><b>Price:</b> ₹${event.price}</p>
                    <button onclick="bookTicket(${event.id})">Book Ticket</button>
                </div>
            `;
        });
    } catch (err) {
        console.error(err);
        container.innerHTML = "<p>Error loading events</p>";
    }
}

// Admin create event
async function createEvent() {
    const title = document.getElementById("title").value.trim();
    const location = document.getElementById("location").value.trim();
    const date = document.getElementById("date").value;
    const seats = document.getElementById("seats").value;
    const price = document.getElementById("price").value;

    if (!title || !location || !date || !seats || !price) {
        alert("Please fill all fields");
        return;
    }

    try {
        const response = await fetch("http://localhost:8080/api/events", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({
                title,
                location,
                date,
                seats: parseInt(seats),
                price: parseFloat(price)
            })
        });

        if (response.ok) {
            alert("Event Created Successfully!");
            loadEventsAdmin();
        } else {
            alert("Failed to create event");
        }
    } catch (err) {
        console.error(err);
        alert("Error connecting to server");
    }
}

// Load events in admin panel
async function loadEventsAdmin() {
    const container = document.getElementById("adminEvents");
    if (!container) return;

    container.innerHTML = "<h3 style='text-align:center;'>Created Events</h3>";

    try {
        const response = await fetch("http://localhost:8080/api/events");
        const events = await response.json();

        if (events.length === 0) {
            container.innerHTML += "<p style='text-align:center;'>No events created</p>";
            return;
        }

        events.forEach(event => {
            container.innerHTML += `
                <div class="event-card">
                    <h3>${event.title}</h3>
                    <p><b>Location:</b> ${event.location}</p>
                    <p><b>Date:</b> ${event.date}</p>
                    <p><b>Seats:</b> ${event.seats}</p>
                    <p><b>Price:</b> ₹${event.price}</p>
                    <button onclick="deleteEvent(${event.id})">Delete Event</button>
                </div>
            `;
        });
    } catch (err) {
        console.error(err);
        container.innerHTML += "<p>Error loading events</p>";
    }
}

// Book ticket
async function bookTicket(eventId) {
    const currentUser = JSON.parse(localStorage.getItem("currentUser"));

    if (!currentUser) {
        alert("Please login first!");
        window.location.href = "index.html";
        return;
    }

    try {
        const response = await fetch("http://localhost:8080/api/bookings", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({
                userId: currentUser.id,
                eventId: eventId,
                tickets: 1
            })
        });

        if (response.ok) {
            alert("🎉 Ticket Booked Successfully!");
            loadEvents();
        } else {
            alert("❌ Booking failed!");
        }
    } catch (err) {
        console.error(err);
        alert("Error connecting to server");
    }
}

// Delete event (Admin)
async function deleteEvent(eventId) {
    if (!confirm("Are you sure you want to delete this event?")) return;

    try {
        const response = await fetch(`http://localhost:8080/api/events/${eventId}`, {
            method: "DELETE"
        });

        if (response.ok) {
            alert("Event deleted!");
            loadEventsAdmin();
        } else {
            alert("Failed to delete event");
        }
    } catch (err) {
        console.error(err);
        alert("Error connecting to server");
    }
}
