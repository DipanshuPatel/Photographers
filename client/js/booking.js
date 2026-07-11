async function bookPhotographer() {

    const params = new URLSearchParams(window.location.search);

    const photographer = params.get("id");

    if (!photographer) {

        document.getElementById("bookingMessage").innerHTML =
            "Invalid photographer.";

        return;

    }

    const booking = {

        photographer,

        customerName:
            document.getElementById("customerName").value,

        email:
            document.getElementById("email").value,

        phone:
            document.getElementById("phone").value,

        eventType:
            document.getElementById("eventType").value,

        eventDate:
            document.getElementById("eventDate").value,

        venue:
            document.getElementById("venue").value,

        budget:
            document.getElementById("budget").value,

        message:
            document.getElementById("message").value

    };

    try {
console.log(booking);
        const response = await fetch("/api/bookings", {

            method: "POST",

            headers: {

                "Content-Type": "application/json"

            },

            body: JSON.stringify(booking)

        });

        const data = await response.json();

        document.getElementById("bookingMessage").innerHTML =
            data.message;

        if (response.ok) {

            document.querySelectorAll("input, textarea, select")
                .forEach((element) => {

                    element.value = "";

                });

        }

    }

    catch (error) {

        console.log(error);

        document.getElementById("bookingMessage").innerHTML =
            "Server Error";

    }

}