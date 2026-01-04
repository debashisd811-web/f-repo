/* Typing Animation */
const text = "Web Development Intern at YCSAS";
let index = 0;

function typeEffect() {
    if (index < text.length) {
        document.getElementById("typing").innerHTML += text.charAt(index);
        index++;
        setTimeout(typeEffect, 100);
    }
}
typeEffect();

/* Smooth Scroll */
function scrollToSection(id) {
    document.getElementById(id).scrollIntoView({
        behavior: "smooth"
    });
}

/* Dynamic Contact Message */
function sendMessage() {
    let email = document.getElementById("email").value;
    let msg = document.getElementById("msg");

    if (email === "") {
        msg.innerText = "Please enter your email.";
        msg.style.color = "red";
    } else {
        msg.innerText = "Thank you for contacting, Debashis!";
        msg.style.color = "green";
    }
}