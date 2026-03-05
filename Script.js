const password = document.getElementById("password");
const strengthBar = document.getElementById("strength-bar");
const strengthText = document.getElementById("strength-text");
const suggestions = document.getElementById("suggestions");

password.addEventListener("input", analyzePassword);

function analyzePassword(){

let value = password.value;
let score = 0;

let tips = [];

if(value.length >= 8) score++;
else tips.push("Use at least 8 characters");

if(value.length >= 12) score++;

if(/[A-Z]/.test(value)) score++;
else tips.push("Add uppercase letters");

if(/[a-z]/.test(value)) score++;
else tips.push("Add lowercase letters");

if(/[0-9]/.test(value)) score++;
else tips.push("Include numbers");

if(/[!@#$%^&*]/.test(value)) score++;
else tips.push("Add special characters");

updateUI(score,tips);
}

function updateUI(score,tips){

let width = score*16;
strengthBar.style.width = width+"%";

if(score<=2){
strengthBar.style.background="red";
strengthText.innerText="Weak Password";
}

else if(score<=4){
strengthBar.style.background="orange";
strengthText.innerText="Medium Password";
}

else{
strengthBar.style.background="green";
strengthText.innerText="Strong Password";
}

suggestions.innerHTML="";
tips.forEach(t=>{
let li=document.createElement("li");
li.innerText=t;
suggestions.appendChild(li);
});
}

function togglePassword(){

if(password.type==="password")
password.type="text";
else
password.type="password";

}