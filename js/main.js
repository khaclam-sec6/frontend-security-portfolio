// Typing Effect
const text = "Lâm Đỗ Khắc | Cybersecurity Developer";
let index = 0;

function typeEffect(){
    if(index < text.length){
        document.getElementById("typing").innerHTML += text.charAt(index);
        index++;
        setTimeout(typeEffect, 70);
    }
}
window.onload = typeEffect;


// Fake Login
function fakeLogin(){
    const user = document.getElementById("username").value;
    const pass = document.getElementById("loginPassword").value;
    const message = document.getElementById("loginMessage");

    if(user === "admin" && pass === "123456"){
        message.style.color = "lime";
        message.innerText = "Login Successful ✅";
    }else{
        message.style.color = "red";
        message.innerText = "Access Denied ❌";
    }
}


// Scroll Animation
const sections = document.querySelectorAll(".section");

window.addEventListener("scroll", ()=>{
    sections.forEach(sec=>{
        const top = sec.getBoundingClientRect().top;
        if(top < window.innerHeight - 100){
            sec.style.opacity = 1;
            sec.style.transform = "translateY(0)";
        }
    });
});