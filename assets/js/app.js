const cl = console.log;
const brandForm = document.getElementById("brandForm");
const brandNameControl = document.getElementById("brandName");
const brandCategoryControl = document.getElementById("brandCategory");
const brandPriceControl = document.getElementById("brandPrice");
const brandImageControl = document.getElementById("brandImage");
const brandDescriptionControl = document.getElementById("brandDescription");
const addBtn = document.getElementById("addBtn");
const updateBtn = document.getElementById("updateBtn");
const brandContainer = document.getElementById("brandContainer");
const searchControl = document.getElementById("searchControl");

let brandArr = [
    {
        brandId: "101",
        brandName: "Chanel No. 5",
        category: "Perfume",
        price: 12500,
        image: "https://images.unsplash.com/photo-1541643600914-78b084683601?w=600",
        description: "An elegant fragrance for timeless luxury."
    },
    {
        brandId: "102",
        brandName: "Classic Handbag",
        category: "Handbags",
        price: 25000,
        image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSVB6tTbeBgkqhEH4lh-8iRh41K51gDJoE5ZglS74G9OEFKkctPQw4vjac&s=10",
        description: "A sophisticated handbag with classic styling."
    },
    {
        brandId: "103",
        brandName: "Luxury Fashion",
        category: "Fashion",
        price: 18000,
        image: "https://media.istockphoto.com/id/846288780/photo/beautiful-woman-walking-at-sunlight.jpg?s=612x612&w=0&k=20&c=TjnMWHikSYbsJXXE1OlEx5Ps3Bv6FeqHcDKRnITfte0=",
        description: "Elegant fashion for every special occasion."
    }
];

if (localStorage.getItem("brandArr")) {
    brandArr = JSON.parse(localStorage.getItem("brandArr"));
}
else {
    localStorage.setItem("brandArr", JSON.stringify(brandArr));
}

// Save Data
const saveData = () => {
    localStorage.setItem("brandArr", JSON.stringify(brandArr));
};


// Read Functionality

function createBrand  (arr)  {

    brandContainer.innerHTML = "";

    if (arr.length === 0) {
        brandContainer.innerHTML =
            `<p class="empty-message">No brands found!</p>`;
        return;
    }

    arr.forEach((brand) => {

        brandContainer.innerHTML += `
            <div class="brand-card">

                <img src="${brand.image}" alt="Brand Image"
                onerror="this.src='https://placehold.co/600x400?text=Brand+Image'">

                <div class="brand-info">

                   <h3>${brand.brandName}</h3>

                    <p class="category">
                        ${brand.category}
                    </p>

                    <p class="price">₹${brand.price}</p>

                    <p class="description">
                        ${brand.description}
                    </p>

                    <div class="card-buttons">

                        <button class="edit-btn"
                        onclick="onEdit('${brand.brandId}')">
                            Edit
                        </button>

                        <button class="delete-btn"
                        onclick="onRemove('${brand.brandId}')">
                            Delete
                        </button>

                    </div>

                </div>
            </div>
        `;
    });
};
createBrand(brandArr);

// Add functionality

function onbrandAdd(eve){

    eve.preventDefault();

    let brandObj = {

        brandName: brandNameControl.value,

        category: brandCategoryControl.value,

        price: Number(brandPriceControl.value),
        
        image: brandImageControl.value,

        description: brandDescriptionControl.value,

        brandId: crypto.randomUUID()
    };
    
    brandArr.push(brandObj);

    localStorage.setItem("brandArr",JSON.stringify(brandArr));

    createBrand(brandArr);

    brandForm.reset();

    Swal.fire("Brand added successfully!", "success");
}


// Edit Functionality

let editId;

function onEdit(id) {
    editId = id;

    let getObj = brandArr.find(brand => brand.brandId === id);

    brandNameControl.value = getObj.brandName;
    brandCategoryControl.value = getObj.category;
    brandPriceControl.value = getObj.price;
    brandImageControl.value = getObj.image;
    brandDescriptionControl.value = getObj.description;

    addBtn.classList.add("d-none");
    updateBtn.classList.remove("d-none");
}

// Update Functionality

function onUpdate() {

    let updateObj = {
        brandId: editId,
        brandName: brandNameControl.value,
        category: brandCategoryControl.value,
        price: brandPriceControl.value,
        image: brandImageControl.value,
        description: brandDescriptionControl.value
    };

    let getIndex = brandArr.findIndex(brand => {
        return brand.brandId === editId;
    });

    brandArr[getIndex] = updateObj;

    brandForm.reset();

    localStorage.setItem("brandArr", JSON.stringify(brandArr));

    createBrand(brandArr);

    addBtn.classList.remove("d-none");
    updateBtn.classList.add("d-none");

    Swal.fire({
        title: "Brand updated successfully!",
        icon: "success",
        timer: 3000
    });

}

// Remove functionality

function onRemove(ele){
    let getconfirm = confirm('Are you sure?')
    if(getconfirm){
        let Remove_Id=ele.getAttribute('data-id')
        let RemoveIndex=brandArr.findIndex(b=>{
            b.brandId == Remove_Id
            brandArr.splice(RemoveIndex,1)
            console.log(brandArr)
            localStorage.setItem('brandArr',JSON.stringify(brandArr))
            createBrand(brandArr)

        })
        swal.fire({
            title:`Item removed successfully`,
            icon:`success`,
            timer:2000
        })
    }

}

updateBtn.addEventListener("click", onUpdate);
brandForm.addEventListener('submit',onbrandAdd)
