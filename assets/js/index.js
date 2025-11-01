// menu_click function
const liItems = document.querySelectorAll(".desktop_menu ul li");

liItems.forEach(item => {
    item.addEventListener("click", function () {
        // all li from active class remove
        liItems.forEach(li => {
            li.classList.remove("active");
            li.querySelector("a").style.color = ""; // old color reset
        });

        // li active 
        this.classList.add("active");

        // CSS variable from color
        const rootStyles = getComputedStyle(document.documentElement);
        const mainColor = rootStyles.getPropertyValue("--main-color");

        // active a tag color 
        const a = this.querySelector("a");
        a.style.color = mainColor.trim();
    });
});



//______/ Mobile menu toggle \___________

const mobileMenu = document.querySelector(".mobile_menu");
const openIcon = document.querySelector(".open_icon");
const closeIcon = document.querySelector(".close_icon");

function mobileMenuToggole() {
    mobileMenu.classList.toggle("active");

    //Swap icon
    openIcon.style.display = mobileMenu.classList.contains("active") ? "none" : "block";
    closeIcon.style.display = mobileMenu.classList.contains("active") ? "block" : "none";
}

openIcon.addEventListener("click", mobileMenuToggole);
closeIcon.addEventListener("click", mobileMenuToggole);


//______/ Our star sec counts \___________

const counters = document.querySelectorAll(".count h2");
let counted = false;

function startCount() {
    if (counted) return;
    counted = true;

    counters.forEach(counter => {

        const upDateCount = () => {
            const targetNumber = +counter.getAttribute("input-data");  // final_number
            const currentNumber = +counter.innerText;     // current_number
            const increaseNumber = targetNumber / 100    // change_speed

            if (currentNumber < targetNumber) {
                counter.innerText = Math.ceil(currentNumber + increaseNumber);
                setTimeout(upDateCount, 30);
            } else {
                if (counter.getAttribute("coma") === "true") {
                    counter.innerText = targetNumber.toLocaleString();
                } else {
                    counter.innerText = targetNumber;
                }
            }
        }
        upDateCount()
    })
}

// scroll detection
window.addEventListener("scroll", () => {
    const countsSection = document.querySelector(".our_stars");
    const sectionTop = countsSection.getBoundingClientRect().top;
    const screenHeight = window.innerHeight;

    if (sectionTop < screenHeight - 50) { // adjust -50 for earlier trigger
        startCount();
    }
});