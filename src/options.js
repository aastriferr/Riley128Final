console.log("JS Linked");

const LMBtn = document.getElementById("swapMode");
let swapper = true;
LMBtn.addEventListener("click", () => {
    if(!swapper){
        document.body.classList.toggle("lMode");
        swapper = true;
    } else {
        document.body.classList.toggle("lMode");
        swapper = false;
    }
});




const large = document.getElementById("largeSize");
let swapper2 = true;
large.addEventListener("click", () => {
    if(!swapper2){
        document.body.classList.toggle("large");
        large.textContent = "Large Size";
        swapper2 = true;
    } else {
        document.body.classList.toggle("large");
        large.textContent = "Normal Size";
        swapper2 = false;
    }
});

const donation = document.getElementById("moneyTime");
const scam = document.getElementById("scammed");
donation.addEventListener("click", () => {
    scam.textContent = "Thank you for the $2,000.";
});