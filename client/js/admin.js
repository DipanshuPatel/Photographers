// ==========================================
// LensLuck Admin Dashboard
// ==========================================

async function loadDashboard() {

    try {

        // ----------------------------
        // Load Bookings
        // ----------------------------

        const bookingResponse = await fetch("/api/bookings");
        const bookings = await bookingResponse.json();

        document.getElementById("bookingCount").innerHTML = bookings.length;

        let pending = 0;

        bookings.forEach((booking) => {

            if (booking.status === "Pending") {
                pending++;
            }

        });

        document.getElementById("pendingCount").innerHTML = pending;

        // ----------------------------
        // Load Photographers
        // ----------------------------

        const photographerResponse = await fetch("/api/photographers");
        const photographers = await photographerResponse.json();

        document.getElementById("photographerCount").innerHTML =
            photographers.length;

        // ----------------------------
        // Load Users
        // ----------------------------

        const userResponse = await fetch("/api/auth/users");

        if (userResponse.ok) {

            const users = await userResponse.json();

            document.getElementById("userCount").innerHTML =
                users.length;

        } else {

            document.getElementById("userCount").innerHTML = "0";

        }

        // ----------------------------
        // Booking Table
        // ----------------------------

        const table = document.getElementById("bookingTable");

        table.innerHTML = "";

        bookings.forEach((booking) => {

            const photographerName = booking.photographer
                ? booking.photographer.name
                : "Deleted Photographer";

            const bookingDate = booking.eventDate
                ? booking.eventDate.substring(0, 10)
                : "-";

            let badge = "bg-warning";

            if (booking.status === "Approved") {

                badge = "bg-success";

            }

            if (booking.status === "Rejected") {

                badge = "bg-danger";

            }

            table.innerHTML += `

            <tr>

                <td>${booking.customerName}</td>

                <td>${photographerName}</td>

                <td>${bookingDate}</td>

                <td>${booking.phone}</td>

                <td>

                    <span class="badge ${badge}">

                        ${booking.status}

                    </span>

                </td>

                <td>

                    <button
                        class="btn btn-success btn-sm me-1"
                        onclick="approveBooking('${booking._id}')">

                        Approve

                    </button>

                    <button
                        class="btn btn-warning btn-sm me-1"
                        onclick="rejectBooking('${booking._id}')">

                        Reject

                    </button>

                    <button
                        class="btn btn-danger btn-sm"
                        onclick="deleteBooking('${booking._id}')">

                        Delete

                    </button>

                </td>

            </tr>

            `;

        });

    }

    catch (error) {

        console.error(error);

        alert("Unable to load dashboard.");

    }

}

// ==========================================
// APPROVE BOOKING
// ==========================================

async function approveBooking(id) {

    try {

        await fetch(`/api/bookings/${id}/approve`, {

            method: "PUT"

        });

        loadDashboard();

    }

    catch (error) {

        console.log(error);

    }

}

// ==========================================
// REJECT BOOKING
// ==========================================

async function rejectBooking(id) {

    try {

        await fetch(`/api/bookings/${id}/reject`, {

            method: "PUT"

        });

        loadDashboard();

    }

    catch (error) {

        console.log(error);

    }

}

// ==========================================
// DELETE BOOKING
// ==========================================

async function deleteBooking(id) {

    const confirmDelete = confirm(
        "Are you sure you want to delete this booking?"
    );

    if (!confirmDelete) return;

    try {

        await fetch(`/api/bookings/${id}`, {

            method: "DELETE"

        });

        loadDashboard();

    }

    catch (error) {

        console.log(error);

    }

}

// ==========================================
// LOAD DASHBOARD
// ==========================================

loadDashboard();