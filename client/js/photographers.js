// ==========================================
// LensLuck - Photographers
// ==========================================

const API_URL = "/api/photographers";

let allPhotographers = [];


// ==========================================
// LOAD PHOTOGRAPHERS
// ==========================================

async function loadPhotographers() {

    const container = document.getElementById("photographerList");

    if (!container) return;


    try {

        const response = await fetch(API_URL);

        allPhotographers = await response.json();

        displayPhotographers(allPhotographers);


    } catch (error) {


        console.log(error);


        container.innerHTML = `

        <div class="col-12">

            <div class="alert alert-danger">

                Unable to load photographers.

            </div>

        </div>

        `;

    }

}



// ==========================================
// DISPLAY PHOTOGRAPHERS
// ==========================================

function displayPhotographers(list) {


    const container =
        document.getElementById("photographerList");


    if (!container) return;


    container.innerHTML = "";


    if (list.length === 0) {


        container.innerHTML = `

        <div class="col-12">

            <div class="alert alert-warning">

                No photographers found.

            </div>

        </div>

        `;


        return;

    }



    list.forEach((p)=>{


        const image =

        p.profileImage &&
        p.profileImage.trim() !== ""

        ?

        p.profileImage

        :

        "images/default-photographer.jpg";



        container.innerHTML += `


        <div class="col-lg-4 col-md-6 mb-4">


            <div class="card shadow-lg border-0 rounded-4 h-100">


                <img

                src="${image}"

                alt="${p.name}"

                class="card-img-top rounded-top-4"

                style="

                height:320px;

                width:100%;

                object-fit:contain;

                background:#f8f9fa;

                padding:10px;

                "

                onerror="this.src='images/default-photographer.jpg'"

                >



                <div class="card-body">


                    <h4>

                    ${p.name}

                    </h4>


                    <span class="badge bg-danger">

                    ${p.category}

                    </span>



                    <p class="mt-3">

                    📍 ${p.city}

                    </p>



                    <p>

                    📷 ${p.experience} Years Experience

                    </p>



                    <p>

                    📞 ${p.phone}

                    </p>



                    <div class="d-grid gap-2">


                        <a

                        href="photographer.html?id=${p._id}"

                        class="btn btn-primary">

                        View Details

                        </a>



                        ${
                        p.website

                        ?

                        `

                        <a

                        href="${p.website}"

                        target="_blank"

                        class="btn btn-outline-dark">

                        🌐 Visit Website

                        </a>

                        `

                        :

                        ""

                        }


                    </div>


                </div>


            </div>


        </div>


        `;


    });


}




// ==========================================
// FILTERS
// ==========================================

function filterPhotographers(){


    const search =

    document.getElementById("search")

    ?.value.toLowerCase() || "";



    const category =

    document.getElementById("categoryFilter")

    ?.value || "";



    const city =

    document.getElementById("cityFilter")

    ?.value.toLowerCase() || "";




    const filtered = allPhotographers.filter((p)=>{


        return (

            p.name.toLowerCase().includes(search)

            &&

            (
                category === ""

                ||

                p.category === category
            )


            &&


            p.city.toLowerCase().includes(city)


        );


    });



    displayPhotographers(filtered);


}





// ==========================================
// PHOTOGRAPHER DETAILS
// ==========================================

async function loadPhotographerDetails(){


    const profile =

    document.getElementById("profile");


    if(!profile) return;



    const params =

    new URLSearchParams(window.location.search);



    const id = params.get("id");



    if(!id) return;



    try{


        const response =

        await fetch(`${API_URL}/${id}`);



        const p =

        await response.json();



        loadReviews(id);



        const bookButton =

        document.getElementById("bookNowButton");



        if(bookButton){

            bookButton.href =
            `booking.html?id=${p._id}`;

        }




        const silver =
        document.getElementById("silverPackage");


        const gold =
        document.getElementById("goldPackage");


        const platinum =
        document.getElementById("platinumPackage");



        if(silver)

        silver.href =
        `booking.html?id=${p._id}&package=Silver`;



        if(gold)

        gold.href =
        `booking.html?id=${p._id}&package=Gold`;



        if(platinum)

        platinum.href =
        `booking.html?id=${p._id}&package=Platinum`;





        profile.innerHTML = `



        <div class="card shadow-lg rounded-4">


            <img

            src="${p.profileImage}"

            class="card-img-top rounded-top-4"

            style="

            height:500px;

            width:100%;

            object-fit:contain;

            background:#f8f9fa;

            padding:15px;

            ">



            <div class="card-body">


            <h2>

            ${p.name}

            </h2>



            <span class="badge bg-danger">

            ${p.category}

            </span>



            <hr>



            <p>

            <strong>City:</strong>

            ${p.city}

            </p>



            <p>

            <strong>Experience:</strong>

            ${p.experience} Years

            </p>



            <p>

            <strong>Phone:</strong>

            ${p.phone}

            </p>



            <p>

            <strong>Email:</strong>

            ${p.email}

            </p>



            <p>

            ${p.description || ""}

            </p>



            <a

            href="booking.html?id=${p._id}"

            class="btn btn-success">

            📅 Book Now

            </a>



            ${
            p.website

            ?

            `

            <a

            href="${p.website}"

            target="_blank"

            class="btn btn-primary ms-2">

            Website

            </a>

            `

            :

            ""

            }



            ${
            p.instagram

            ?

            `

            <a

            href="${p.instagram}"

            target="_blank"

            class="btn btn-danger ms-2">

            Instagram

            </a>

            `

            :

            ""

            }



            <button

            class="btn btn-outline-danger ms-2"

            onclick="addToFavorites()">

            ❤️ Save

            </button>



            </div>


        </div>



        `;




        // Gallery


        const gallery =

        document.getElementById("gallery");



        if(

            gallery

            &&

            p.gallery

            &&

            p.gallery.length > 0

        ){



            gallery.innerHTML="";



            p.gallery.forEach((img)=>{


                gallery.innerHTML += `


                <div class="col-lg-4 mb-3">


                <img

                src="${img}"

                class="img-fluid rounded shadow"

                style="

                height:300px;

                width:100%;

                object-fit:contain;

                background:#f8f9fa;

                padding:8px;

                ">


                </div>


                `;


            });


        }



    }

    catch(error){


        console.log(error);


        profile.innerHTML = `

        <div class="alert alert-danger">

        Photographer not found.

        </div>

        `;


    }


}




// ==========================================
// REVIEWS
// ==========================================


async function loadReviews(photographerId){


    const reviewList =

    document.getElementById("reviewList");


    if(!reviewList) return;



    const response =

    await fetch(`/api/reviews/${photographerId}`);



    const reviews =

    await response.json();



    reviewList.innerHTML="";



    if(reviews.length===0){

        reviewList.innerHTML =

        "<div class='alert alert-info'>No reviews yet.</div>";

        return;

    }



    let total=0;



    reviews.forEach((r)=>{


        total += r.rating;



        reviewList.innerHTML += `


        <div class="card shadow mb-3">


        <div class="card-body">


        <h5>${r.customerName}</h5>


        <p class="text-warning">

        ${"⭐".repeat(r.rating)}

        </p>


        <p>${r.comment}</p>


        </div>


        </div>


        `;


    });



    reviewList.innerHTML = `

    <div class="alert alert-success">

    Rating:

    ⭐ ${(total/reviews.length).toFixed(1)}

    /5

    </div>

    ` + reviewList.innerHTML;


}




// ==========================================
// FAVORITES
// ==========================================

function addToFavorites(){


    const params =

    new URLSearchParams(window.location.search);



    const id = params.get("id");



    if(!id) return;



    let favorites =

    JSON.parse(localStorage.getItem("favorites"))

    || [];



    if(favorites.includes(id)){


        alert("Already saved.");

        return;

    }



    favorites.push(id);



    localStorage.setItem(

        "favorites",

        JSON.stringify(favorites)

    );



    alert("❤️ Added to Favorites");


}




// ==========================================
// AUTO LOAD
// ==========================================

loadPhotographers();

loadPhotographerDetails();