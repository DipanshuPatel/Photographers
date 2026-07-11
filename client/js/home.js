// =====================================
// LensLuck Home Page
// =====================================

const API_URL = "/api/photographers";

// Load Featured Photographers
async function loadFeaturedPhotographers() {

    const container = document.getElementById("featuredPhotographers");

    if (!container) return;

    try {

        const response = await fetch(API_URL);

        const photographers = await response.json();

        container.innerHTML = "";

        if (photographers.length === 0) {

            container.innerHTML = `

                <div class="col-12">

                    <div class="alert alert-warning text-center">

                        No photographers available.

                    </div>

                </div>

            `;

            return;

        }

        // Show first 6 photographers
        photographers.slice(0, 6).forEach((p) => {

            const image = p.profileImage && p.profileImage.trim() !== ""
                ? p.profileImage
                : "images/default-photographer.jpg";

            container.innerHTML += `

                <div class="col-lg-4 col-md-6 mb-4">

                    <div class="card shadow-lg h-100">

                        <img
                            src="${image}"
                            class="card-img-top"
                            alt="${p.name}"
                            onerror="this.src='images/default-photographer.jpg'">

                        <div class="card-body">

                            <h4>${p.name}</h4>

                            <span class="badge bg-danger">
                                ${p.category}
                            </span>

                            <p class="mt-3">

                                📍 ${p.city}

                            </p>

                            <p>

                                📷 ${p.experience} Years Experience

                            </p>

                            <div class="d-grid">

                                <a
                                    href="photographer.html?id=${p._id}"
                                    class="btn btn-primary">

                                    View Profile

                                </a>

                            </div>

                        </div>

                    </div>

                </div>

            `;

        });

    }

    catch (err) {

        console.error(err);

        container.innerHTML = `

            <div class="col-12">

                <div class="alert alert-danger text-center">

                    Unable to load photographers.

                </div>

            </div>

        `;

    }

}

// Run automatically
loadFeaturedPhotographers();