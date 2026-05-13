const slider = document.querySelector(".modern-slider");

const slides = document.querySelectorAll(".modern-slider img");

const dots = document.querySelectorAll(".dot");

let current = 0;

function showSlide(index){

	slides.forEach((slide) => {
		slide.classList.remove("active");
	});

	dots.forEach((dot) => {
		dot.classList.remove("active");
	});

	slides[index].classList.add("active");
	dots[index].classList.add("active");
}

function nextSlide(){

	current++;

	if(current >= slides.length){
		current = 0;
	}

	showSlide(current);
}

/* KLIK GAMBAR */

slides.forEach((slide) => {

	slide.addEventListener("click", () => {

		nextSlide();

	});

});

/* DOT CLICK */

dots.forEach((dot, index) => {

	dot.addEventListener("click", () => {

		current = index;

		showSlide(current);

	});

});

/* AUTO SLIDE */

setInterval(() => {

	nextSlide();

}, 4000);