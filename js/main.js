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

const colors = ["green", "orange", "red", "blue"];
// const colors = new Map(
//     ["Delivered", "green"],
//     ["Pending", "orange"],
//     ["Return", "red"],
//     ["In Progress", "blue"]
// )

const wegets = document.querySelectorAll('.weget');
wegets.forEach(weget => {
    const text = weget.innerHTML;
    console.log(weget, weget.style)
    switch (text) {
        case 'Delivered':
            weget.style = `background-color: ${colors[0]}`;
            break;
        case 'Pending':
            weget.style = `background-color: ${colors[1]}`;
            break;
        case 'Return':
            weget.style = `background-color: ${colors[2]}`;
            break;
        case 'In Progress':
            weget.style = `background-color: ${colors[3]}`;
            break;
        default:
            break;
    }
});

// const myValues = document.querySelectorAll('.color').innerText;
//  document.querySelector(".color").innerHTML = colors.map((item) =>{
//     if(myValues == "Delivered"){
//         document.querySelector(".color").style = "background-color:" + colors[0];
//     }else if(myValues == "Pending"){
//         document.querySelector(".color").style = "background-color:" + colors[1];
//     }else if(myValues == "Return"){
//         document.querySelector(".color").style = "background-color:" + colors[2];
//     }else{
//         document.querySelector(".color").style = "background-color:" + colors[3];
//     }
//  }) 
//  "background-color:red; color: white;";


// document.getElementById("color").style = "red";
// colors.map((item) =>{
//     if(myValues == "Delivered"){
//         document.querySelectorAll(".color").style = `color:${item}`
//     }
// })

// document.querySelectorAll(".color").style = ;
const icon = document.getElementById("switcher");
function darkmod() {
    document.body.classList.toggle("dark-theme");
    if (document.body.classList.contains("dark-theme")) {
        icon.name = "moon-outline";
    }else{
        icon.name = "sunny-outline";
    }
}
