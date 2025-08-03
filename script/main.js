document.addEventListener("DOMContentLoaded", (event) => {

    // let conElem = document.getElementById("container")


});
let colorChangeElem = document.getElementsByTagName("h1")[0]
let colorBtn = document.getElementById("change-color-btn")
let colorContElem = document.getElementById("container")

function getRandomColor() {
    let letters = '0123456789ABCDEF';
    let color = '#';
    for (var i = 0; i < 6; i++) {
        color += letters[Math.floor(Math.random() * 16)];
    }
    return color;

    // colorContElem.style.backgroundColor = getRandomColor();
}

function changeBackgroundColor() {
    let newColor = getRandomColor();                // generate random color
    colorContElem.style.backgroundColor = newColor; // apply it
    colorChangeElem.textContent = newColor;         // show the color code in <h1>
}


// console.log(colorBtn)
colorBtn.addEventListener("click", changeBackgroundColor);


// document.getElementById("container").style.backgroundColor = getRandomColor();
