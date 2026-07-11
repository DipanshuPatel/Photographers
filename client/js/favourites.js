async function loadFavorites() {

    const container = document.getElementById("favoriteList");

    const favorites = JSON.parse(localStorage.getItem("favorites")) || [];

    if (favorites.length === 0) {

        container.innerHTML = `

        <div class="alert alert-info">

            No favorite photographers yet.

        </div>

        `;

        return;

    }

    container.innerHTML = "";

    for (const id of favorites) {

        const response = await fetch(`/api/photographers/${id}`);

        if (!response.ok) continue;

        const p = await response.json();

        container.innerHTML += `

        <div class="col-lg-4 mb-4">

            <div class="card shadow h-100">

                <img
                    src="${p.profileImage}"
                    class="card-img-top"
                    style="height:250px;object-fit:cover;">

                <div class="card-body">

                    <h4>${p.name}</h4>

                    <p>${p.city}</p>

                    <a
                        href="photographer.html?id=${p._id}"
                        class="btn btn-primary">

                        View Profile

                    </a>

                    <button
                        class="btn btn-danger"
                        onclick="removeFavorite('${p._id}')">

                        Remove

                    </button>

                </div>

            </div>

        </div>

        `;

    }

}

function removeFavorite(id) {

    let favorites = JSON.parse(localStorage.getItem("favorites")) || [];

    favorites = favorites.filter(f => f !== id);

    localStorage.setItem("favorites", JSON.stringify(favorites));

    loadFavorites();

}

loadFavorites();