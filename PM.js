// let form = document.querySelector("form")
// let username = document.querySelector("#username");
// let bio = document.querySelector("#bio");
// let photo = document.querySelector("#photo");
// let role = document.querySelector("#role");
// let profileContainer = document.querySelector(".profile-container");
// let card = document.querySelector(".card");
// const userManager = {
//     user: [],
//     init: function (details) {
//         form.addEventListener("submit", this.submitform.bind(this));
//     },
//     submitform: function (details) {
//         details.preventDefault();
//         this.adduser();
//         this.renderUI();
//     },
//     adduser: function (details) {
//         this.user.push({
//             username: username.value,
//             role: role.value,
//             bio: bio.value,
//             photo: photo.value,
//         })
//         form.reset();
//     },
//     renderUI: function () {
//         profileContainer.innerHTML=" ";
//         this.user.forEach((users, index)=>{
//             // card div
//             let card = document.createElement("div");
//             card.className = "card";

//             // image
//             let img = document.createElement("img");
//             img.src = users.photo;
//             img.alt = "retry";

//             // name
//             let name = document.createElement("h3");
//             name.textContent = users.username;

//             // role paragraph
//             let role = document.createElement("p");
//             let bold = document.createElement("b");
//             bold.textContent = users.role;
//             role.appendChild(bold);

//             // bio paragraph
//             let bio = document.createElement("p");
//             bio.textContent = users.bio;

//             // remove button
//             let removeBtn = document.createElement("button");
//             removeBtn.className = "remove-btn";
//             removeBtn.textContent = "Remove";

//             removeBtn.addEventListener("click",()=>{
//                 this.user.splice(index,1);
//                 this.renderUI();
//             });

//             //append elements inside card
//             card.appendChild(img);
//             card.appendChild(name);
//             card.appendChild(role);
//             card.appendChild(bio);
//             card.appendChild(removeBtn);


//             // add card to webpage
//             profileContainer.appendChild(card);
//         })
//     },
// };
// userManager.init();










let form = document.querySelector("form");

let username = document.querySelector("#username");
let bio = document.querySelector("#bio");
let photo = document.querySelector("#photo");
let role = document.querySelector("#role");

let profileContainer = document.querySelector(".profile-container");

let submitBtn = document.querySelector("#submit-btn");


const userManager = {

    user: [],

    // Edit karne wale user ka index
    editIndex: null,

    init: function () {

        form.addEventListener("submit", this.submitform.bind(this));

    },

    submitform: function (details) {

        details.preventDefault();

        // Check karenge ki user edit kar raha hai ya new profile bana raha hai

        if (this.editIndex === null) {

            this.adduser();

        } else {

            this.updateUser();

        }

        this.renderUI();

    },

    // Add new user

    adduser: function () {

        this.user.push({

            username: username.value,
            role: role.value,
            bio: bio.value,
            photo: photo.value,

        });

        form.reset();

    },

    // Update existing user

    updateUser: function () {

        this.user[this.editIndex] = {

            username: username.value,
            role: role.value,
            bio: bio.value,
            photo: photo.value,

        };

        // Edit mode ko reset kar denge

        this.editIndex = null;

        // Button ka text wapas Submit kar denge

        submitBtn.textContent = "Submit";

        form.reset();

    },

    // Display users on webpage

    renderUI: function () {

        profileContainer.innerHTML = "";

        this.user.forEach((users, index) => {

            // Card div

            let card = document.createElement("div");

            card.className = "card";


            // Image

            let img = document.createElement("img");

            img.src = users.photo;

            img.alt = "Profile";


            // Name

            let name = document.createElement("h3");

            name.textContent = users.username;


            // Role

            let role = document.createElement("p");

            let bold = document.createElement("b");

            bold.textContent = users.role;

            role.appendChild(bold);


            // Bio

            let bio = document.createElement("p");

            bio.textContent = users.bio;


            // Remove Button

            let removeBtn = document.createElement("button");

            removeBtn.className = "remove-btn";

            removeBtn.textContent = "Remove";


            removeBtn.addEventListener("click", () => {

                this.user.splice(index, 1);

                // Agar edit ho raha user delete ho gaya

                if (this.editIndex === index) {

                    this.editIndex = null;

                    form.reset();

                    submitBtn.textContent = "Submit";

                }

                this.renderUI();

            });


            // Edit Button

            let editBtn = document.createElement("button");

            editBtn.className = "edit-btn";

            editBtn.textContent = "Edit";


            editBtn.addEventListener("click", () => {

                this.editUser(index);

            });


            // Append elements inside card

            card.appendChild(img);

            card.appendChild(name);

            card.appendChild(role);

            card.appendChild(bio);

            card.appendChild(removeBtn);

            card.appendChild(editBtn);


            // Add card to webpage

            profileContainer.appendChild(card);

        });

    },


    // Edit user function

    editUser: function (index) {

        // Selected user ki details form mein fill karenge

        username.value = this.user[index].username;

        role.value = this.user[index].role;

        bio.value = this.user[index].bio;

        photo.value = this.user[index].photo;


        // Selected user ka index store karenge

        this.editIndex = index;


        // Submit button ka text change karenge

        submitBtn.textContent = "Update";


        // Form tak scroll karenge

        form.scrollIntoView({

            behavior: "smooth"

        });

    }

};


// Initialize userManager

userManager.init();
