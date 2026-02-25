let right = document.querySelector(".Right");
let left = document.querySelector(".Left");
let slider = document.querySelector(".slider");

let count = 0;
let totalSlides = document.querySelectorAll(".topDealsCard").length;

function slide() {
    slider.style.transform = `translateX(-${count * 320}px)`; 
    updateButtons();
}

function updateButtons() {
    left.style.display = count === 0 ? "none" : "block";
    right.style.display = count === totalSlides - 4 ? "none" : "block";
}

right.addEventListener("click", () => {
    if (count < totalSlides - 1) {
        count++;
        slide();
    }
});

left.addEventListener("click", () => {
    if (count > 0) {
        count--;
        slide();
    }
});

updateButtons();


let offerRight = document.querySelector(".offerRight");
let offerLeft = document.querySelector(".offerLeft");
let offerSlider = document.querySelector(".offerSlider");

let offerCount = 0;
let totalOfferSlides= document.querySelectorAll(".offerCard").length;

function offerSlide(){
    offerSlider.style.transform = `translateX(-${offerCount*300}px)`;
    updateOfferButton();
}
function updateOfferButton(){
    offerLeft.style.display = offerCount ===0?"none" : "block";
    offerRight.style.display = offerCount === totalOfferSlides -5 ?"none":"block";

}
offerRight.addEventListener("click",()=>{
    if(offerCount < totalOfferSlides -5){
        offerCount++;
        offerSlide();
    }
})
offerLeft.addEventListener("click",()=>{
    if(offerCount > 0){
        offerCount--;
        offerSlide();
    }
    
})
updateOfferButton();



let Tshirt = document.querySelector(".shirt");
let Jeans = document.querySelector(".Jeans");

Tshirt.addEventListener("click",()=>{
    window.location.assign("Tshirt.html");
})

Jeans.addEventListener("click",()=>{
    window.location.assign("Jeans.html");
})


