// let list = document.querySelectorAll(".navigation li");

// function activeLink(){
//     list.forEach((item) =>{
//         item.classList.remove("hovered")
//     });
//     this.classList.add("hovered");
// }

// list.forEach(item => item.addEventListener("mouseover", activeLink))


function hideSide(event) {
event.preventDefault();

const sidebar = document.querySelector('.navigation');
const main = document.getElementById('main');

sidebar.classList.toggle('active');
main.classList.toggle('active');
    }
