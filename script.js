// let myForm=document.querySelector("#userForm")
// let isValidated=false
// myForm.addEventListener("submit",(e)=>{
// e.preventDefault()
// let validations=[validateName(),validateAge(),validateGender(),validateEmail(),validateAddress(),validatePassword(),validateconfirmpassword()]
// isValidated=validations.every((e)=>e==true)
// if(isValidated==true){
//     createacrd()
// }
// })

// function validateName(e){
// let name=document.querySelector("#name").value
// let nameErr=document.querySelector("#nameError")
// if(name.length<3){
    
//     nameErr.textContent="Must contain at least 3 characters"
// }else{
//     nameErr.textContent=""
//     return true
// }
// return false
// }
// function validateAge(e){
//     let age=Number(document.querySelector("#age").value)

//     let ageErr=document.querySelector("#ageError")
//     if(age < 18 || age >100 ||!Number.isInteger(age)){
//         ageErr.textContent="Must be a whole number between 18 and 100"
//     }else{
//         ageErr.textContent=""
//         return  true
//     }
//     return false;
// }
// function validateGender(e){
//     let gender=document.querySelector("#gender").value
//     let genderErr=document.querySelector("#genderError")
//     if(gender == ""){
//         genderErr.textContent="The user must select a gender."
//     }else{
//         genderErr.textContent=""
//         return true
//     }
//     return false;
// }

// function validateEmail(e){
//     let Email=document.querySelector("#email").value
//     // splitting email into array
//     let result=Email.split('')
//     let EmailErr=document.querySelector("#emailError")
//     if(!result.includes("@") || ! result.includes(".")){
//         EmailErr.textContent="Must contain both @ and ."
//     }else{
//         EmailErr.textContent=""
//         return true
//     }   
//     return false
//  }

// function validateAddress(e){
//     let address=document.querySelector("#address").value
//     let addressErr=document.querySelector("#addressError")
//     if(address.length < 10){
//         addressErr.textContent="Must contain at least 10 characters"
//     }else{
//         addressErr.textContent=""
//         return true
//     }
//     return false
// }

// function validatePassword(e){
//     let password=document.querySelector("#password").value
//     let passwordErr = document.querySelector("#passwordError")
//     if(password.length < 8){
//         passwordErr.textContent="Must contain at least 8 characters"

//     }else if(!capitalLetterExist(password)){
//         passwordErr.textContent="Must contain at least one uppercase letter (A-Z)"

//     }else if(!lowerCaseLetterExist(password)){
//         passwordErr.textContent="Must contain at least one lowercase letter (a-z)"
//     }else if(!numberExist(password)){
//         passwordErr.textContent="Must contain at least one number (0-9)"
//     }else{
//         passwordErr.textContent=""
//         return true
//     }
//     return false
// }

// function capitalLetterExist(str){
//     for(let i=0;i<str.length;i++){
//         let code=str.charCodeAt(i)
//         if(code >= 65 && code <= 90){
//             return true
//         }
//     }
//     return false
// }
// function lowerCaseLetterExist(str){
//        for(let i=0;i<str.length;i++){
//         let code=str.charCodeAt(i)
//         if(code >= 97 && code <= 122){
//             return true
//         }
//     }
//     return false
// }

// function numberExist(str){
//        for(let i=0;i<str.length;i++){
//         let code=str.charCodeAt(i)
//         if(code >= 48 && code <= 57){
//             return true
//         }
//     }
//     return false
// }

// function compareConfirmPassword(e){
//     let password=document.querySelector("#password").value
//     let confirmpassword=document.querySelector("#confirmPassword").value
//     if(password.length!=confirmpassword.length){
//         return false
//     }
//     for(let i=0;i<confirmpassword.length;i++){
//         if(password[i]!=confirmpassword[i]){
//              return false
//         }

//     }
//     return true
     

// }
// function validateconfirmpassword(e){
//     let confirmPassErr=document.querySelector("#confirmPasswordError")
//     if(!compareConfirmPassword(e)){
//         confirmPassErr.textContent="Must match the password entered above"
//     }else{
//         confirmPassErr.textContent=""
//         return true
//     }

//     return false
// }

// function createacrd(){
// let name =document.querySelector("#name").value
// let age=document.querySelector("#age").value
// let gender=document.querySelector("#gender").value
// let email=document.querySelector("#email").value
// let address=document.querySelector("#address").value
// let card=document.querySelector(".user-cards")
// let emptymsg =document.querySelector(".empty-message")
// emptymsg.innerHTML=""
// // card.textContent=""
// let obj={
//     name:name,
//     age:age,
//     gender:gender,
//     email:email,
//     address:address
// }
// console.log(obj)
// for(let x in obj){
//     let p=document.createElement("div")
//     let br=document.createElement("br")
//      p=`${obj[x]}`
//     card.append(p)
// }

// }


let myForm = document.querySelector("#userForm");
let userCards = document.querySelector("#userCards");

let users = [];

myForm.addEventListener("submit", (e) => {
    e.preventDefault();

    let validations = [
        validateName(),
        validateAge(),
        validateGender(),
        validateEmail(),
        validateAddress(),
        validatePassword(),
        validateConfirmPassword()
    ];

    let isValidated = validations.every((result) => result === true);

    if (isValidated) {
        registerUser();
    }
});

// ---------------- VALIDATION ----------------

function validateName() {
    let name = document.querySelector("#name").value.trim();
    let nameErr = document.querySelector("#nameError");

    if (name.length < 3) {
        nameErr.textContent = "Must contain at least 3 characters";
        return false;
    }

    nameErr.textContent = "";
    return true;
}

function validateAge() {
    let ageValue = document.querySelector("#age").value;
    let age = Number(ageValue);
    let ageErr = document.querySelector("#ageError");

    if (ageValue === "" || age < 18 || age > 100 || !Number.isInteger(age)) {
        ageErr.textContent = "Must be a whole number between 18 and 100";
        return false;
    }

    ageErr.textContent = "";
    return true;
}

function validateGender() {
    let gender = document.querySelector("#gender").value;
    let genderErr = document.querySelector("#genderError");

    if (gender === "") {
        genderErr.textContent = "The user must select a gender.";
        return false;
    }

    genderErr.textContent = "";
    return true;
}

function validateEmail() {
    let email = document.querySelector("#email").value.trim();
    let emailErr = document.querySelector("#emailError");

    let result = email.split("");

    if (!result.includes("@") || !result.includes(".")) {
        emailErr.textContent = "Must contain both @ and .";
        return false;
    }

    emailErr.textContent = "";
    return true;
}

function validateAddress() {
    let address = document.querySelector("#address").value.trim();
    let addressErr = document.querySelector("#addressError");

    if (address.length < 10) {
        addressErr.textContent = "Must contain at least 10 characters";
        return false;
    }

    addressErr.textContent = "";
    return true;
}

function validatePassword() {
    let password = document.querySelector("#password").value;
    let passwordErr = document.querySelector("#passwordError");

    if (password.length < 8) {
        passwordErr.textContent = "Must contain at least 8 characters";
        return false;
    } 
    else if (!capitalLetterExist(password)) {
        passwordErr.textContent = "Must contain at least one uppercase letter (A-Z)";
        return false;
    } 
    else if (!lowerCaseLetterExist(password)) {
        passwordErr.textContent = "Must contain at least one lowercase letter (a-z)";
        return false;
    } 
    else if (!numberExist(password)) {
        passwordErr.textContent = "Must contain at least one number (0-9)";
        return false;
    }

    passwordErr.textContent = "";
    return true;
}

function validateConfirmPassword() {
    let confirmPassErr = document.querySelector("#confirmPasswordError");

    if (!compareConfirmPassword()) {
        confirmPassErr.textContent = "Must match the password entered above";
        return false;
    }

    confirmPassErr.textContent = "";
    return true;
}

// ---------------- PASSWORD HELPERS ----------------

function capitalLetterExist(str) {
    for (let i = 0; i < str.length; i++) {
        let code = str.charCodeAt(i);

        if (code >= 65 && code <= 90) {
            return true;
        }
    }

    return false;
}

function lowerCaseLetterExist(str) {
    for (let i = 0; i < str.length; i++) {
        let code = str.charCodeAt(i);

        if (code >= 97 && code <= 122) {
            return true;
        }
    }

    return false;
}

function numberExist(str) {
    for (let i = 0; i < str.length; i++) {
        let code = str.charCodeAt(i);

        if (code >= 48 && code <= 57) {
            return true;
        }
    }

    return false;
}

function compareConfirmPassword() {
    let password = document.querySelector("#password").value;
    let confirmPassword = document.querySelector("#confirmPassword").value;

    if (password.length !== confirmPassword.length) {
        return false;
    }

    for (let i = 0; i < confirmPassword.length; i++) {
        if (password[i] !== confirmPassword[i]) {
            return false;
        }
    }

    return true;
}

// ---------------- REGISTRATION ----------------

function registerUser() {
    let email = document.querySelector("#email").value.trim().toLowerCase();
    let emailErr = document.querySelector("#emailError");

    let duplicateEmail = users.some((user) => user.email.toLowerCase() === email);

    if (duplicateEmail) {
        emailErr.textContent = "This email is already registered";
        return;
    }

    let obj = {
        name: document.querySelector("#name").value.trim(),
        age: document.querySelector("#age").value,
        gender: document.querySelector("#gender").value,
        email: email,
        address: document.querySelector("#address").value.trim()
    };

    users.push(obj);

    renderUsers();

    myForm.reset();

    clearErrors();
}

// ---------------- RENDER USERS ----------------

function renderUsers() {
    userCards.innerHTML = "";

    if (users.length === 0) {
        let emptyMessage = document.createElement("p");

        emptyMessage.classList.add("empty-message");
        emptyMessage.textContent = "No users registered yet.";

        userCards.append(emptyMessage);
        return;
    }

    users.forEach((user, index) => {
        let card = document.createElement("div");
        card.classList.add("user-card");

        let heading = document.createElement("h3");
        heading.textContent = `${index + 1}. ${user.name}`;

        let age = document.createElement("p");
        age.textContent = `Age: ${user.age}`;

        let gender = document.createElement("p");
        gender.textContent = `Gender: ${user.gender}`;

        let email = document.createElement("p");
        email.textContent = `Email: ${user.email}`;

        let address = document.createElement("p");
        address.textContent = `Address: ${user.address}`;

        let deleteBtn = document.createElement("button");
        deleteBtn.textContent = "Delete User";

        deleteBtn.addEventListener("click", () => {
            deleteUser(index);
        });

        card.append(heading, age, gender, email, address, deleteBtn);

        userCards.append(card);
    });
}

// ---------------- DELETE USER ----------------

function deleteUser(index) {
    users.splice(index, 1);

    renderUsers();
}

// ---------------- CLEAR ERRORS ----------------

function clearErrors() {
    let errors = document.querySelectorAll(".error");

    errors.forEach((error) => {
        error.textContent = "";
    });
}
