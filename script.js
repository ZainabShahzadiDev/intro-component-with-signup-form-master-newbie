let claimBtn = document.querySelector(".claim-free-trial");
let inputs = document.querySelectorAll("input")
let emailInput = document.querySelector(".email");
let errorMsg = document.querySelectorAll(".input-section p");
let hideErrorImg = document.querySelectorAll(".input-box img");
let inputBox = document.querySelectorAll(".input-box");

claimBtn.addEventListener("click", (e) => {
    e.preventDefault();
    inputs.forEach(input => {
        let box = input.closest(".input-box");
        let errorImg = input.nextElementSibling;
        let error = box.nextElementSibling;
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

        if (input.value === "" || (input.type === "email" && !emailRegex.test(emailInput.value.trim()))) {
            error.classList.remove("hidden");
            errorImg.classList.remove("hide-img");
            box.style.border = "1px solid var(--Red400)";
        }

        else {
            error.classList.add("hidden");
            errorImg.classList.add("hide-img");
            box.style.border = "1px solid hsla(249, 10%, 26%, 40%)";
        }

    });
})