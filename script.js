const form = document.getElementById("contactForm");

form.addEventListener("submit", function(e){

e.preventDefault();

const name = document.getElementById("name").value.trim();

const email = document.getElementById("email").value.trim();

const message = document.getElementById("message").value.trim();

if(name===""){

alert("Please enter your name.");

return;

}

if(!email.includes("@")){

alert("Please enter a valid email.");

return;

}

if(message.length<20){

alert("Message should contain at least 20 characters.");

return;

}

alert("Thank you! Your inquiry has been submitted.");

form.reset();

});