const form=document.getElementById("contactForm");

form.addEventListener("submit",function(e){

e.preventDefault();

document.getElementById("msg").innerHTML="Message Sent Successfully!";

form.reset();

});
