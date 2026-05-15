let button = document.querySelectorAll(".rating-btn");
let submitBtn = document.querySelector("#submit-btn");
let thankYouContainer = document.querySelector(".thank-you-section");
let ratingContainer = document.querySelector(".rating-section");
let rateSelectedContainer = document.querySelector(".rate-selected");
let ratingSelected;

button.forEach((btn) => {
  btn.addEventListener("click", () => {

    // if button is already selected
    if (btn.classList.contains("active")) {

      btn.classList.remove("active");

      submitBtn.classList.remove("enable");       // disable select btn
      submitBtn.setAttribute("disabled", true);  //disable select btn
      ratingSelected = null;
    }
    
    // if button is just being selected
    else {
      // remove active from all rate buttons
      button.forEach((btn) => {
        btn.classList.remove("active");
      });

    // add active style to selected rate
      btn.classList.add("active");
      ratingSelected = btn.textContent;
      console.log(ratingSelected);

      submitBtn.classList.add("enable");  // enable select btn
      submitBtn.removeAttribute("disabled");  // enable select btn
    }

  });
});






submitBtn.addEventListener("click", () => {
  thankYouContainer.style.display = "flex";
  ratingContainer.style.display = "none";
  rateSelectedContainer.textContent = ratingSelected;
});
