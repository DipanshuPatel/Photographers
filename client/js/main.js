// ==========================================
// LensLuck - Add Photographer
// ==========================================


async function uploadImage(file){


    const formData = new FormData();


    formData.append(
        "image",
        file
    );



    const response = await fetch("/api/upload",{

        method:"POST",

        body:formData

    });



    const data = await response.json();



    if(!response.ok){

        throw new Error(
            data.message || "Upload failed"
        );

    }



    return data.url;


}




async function addPhotographer(){



try{



let imageUrl = "";

let galleryUrls = [];



// =============================
// PROFILE IMAGE
// =============================


const profileFile =
document.getElementById("profileImageFile")
.files[0];



if(profileFile){


    imageUrl =
    await uploadImage(profileFile);


}



// =============================
// GALLERY IMAGES
// =============================


const galleryFiles =
document.getElementById("galleryFiles")
.files;



for(let i=0;i<galleryFiles.length;i++){


    const url =
    await uploadImage(
        galleryFiles[i]
    );


    galleryUrls.push(url);


}





// =============================
// PHOTOGRAPHER DATA
// =============================


const photographer = {


name:
document.getElementById("name").value,


category:
document.getElementById("category").value,


city:
document.getElementById("city").value,


experience:
document.getElementById("experience").value,


phone:
document.getElementById("phone").value,


email:
document.getElementById("email").value,


instagram:
document.getElementById("instagram").value,


website:
document.getElementById("website").value,


profileImage:
imageUrl,


gallery:
galleryUrls,


description:
document.getElementById("description").value



};





// =============================
// SAVE TO DATABASE
// =============================


const response =
await fetch("/api/photographers",{


method:"POST",


headers:{

"Content-Type":"application/json"

},


body:JSON.stringify(
    photographer
)


});




const result =
await response.json();




if(response.ok){


document.getElementById("message").innerHTML=

"✅ Photographer Added Successfully";



}

else{


document.getElementById("message").innerHTML=

"❌ " + result.message;


}



}



catch(error){


console.log(error);


document.getElementById("message").innerHTML=

"❌ " + error.message;


}



}