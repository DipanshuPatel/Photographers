// ==========================================
// Contact Form
// ==========================================

async function sendMessage() {

    const status = document.getElementById("status");

    const contact = {

        name: document.getElementById("name").value.trim(),

        email: document.getElementById("email").value.trim(),

        subject: document.getElementById("subject").value.trim(),

        message: document.getElementById("message").value.trim()

    };

    // Validation

    if (
        !contact.name ||
        !contact.email ||
        !contact.subject ||
        !contact.message
    ) {

        status.innerHTML = "Please fill all fields.";

        status.className = "text-danger fw-bold";

        return;

    }

    try {

        const response = await fetch("/api/contact", {

            method: "POST",

            headers: {

                "Content-Type": "application/json"

            },

            body: JSON.stringify(contact)

        });

        const data = await response.json();

        if (response.ok) {

            status.innerHTML = data.message;

            status.className = "text-success fw-bold";

            document.getElementById("name").value = "";
            document.getElementById("email").value = "";
            document.getElementById("subject").value = "";
            document.getElementById("message").value = "";

        } else {

            status.innerHTML = data.message;

            status.className = "text-danger fw-bold";

        }

    }

    catch (error) {

        console.log(error);

        status.innerHTML = "Server Error";

        status.className = "text-danger fw-bold";

    }

}