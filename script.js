const themeBtn = document.getElementById("theme-btn");

if (themeBtn) {

    if (localStorage.getItem("theme") === "dark") {
        document.body.classList.add("dark-mode");
    }

    themeBtn.addEventListener("click", () => {

        document.body.classList.toggle("dark-mode");

        if (document.body.classList.contains("dark-mode")) {
            localStorage.setItem("theme", "dark");
        } else {
            localStorage.setItem("theme", "light");
        }

    });
}


const menuBtn = document.getElementById("menu-btn");
const menu = document.getElementById("menu");

if (menuBtn && menu) {

    menuBtn.addEventListener("click", () => {
        menu.classList.toggle("active");
    });

}


const bars = document.querySelectorAll(".progress-bar");

function animateSkills() {

    bars.forEach(bar => {

        const position = bar.getBoundingClientRect().top;

        if (position < window.innerHeight - 100) {

            const width = bar.dataset.width;
            bar.style.width = width;

        }

    });

}

window.addEventListener("scroll", animateSkills);
window.addEventListener("load", animateSkills);

const form = document.getElementById("contactForm");

if (form) {

    form.addEventListener("submit", function (e) {

        const nom = document.getElementById("nom").value.trim();
        const email = document.getElementById("email").value.trim();
        const message = document.getElementById("message").value.trim();

        if (nom === "" || email === "" || message === "") {

            e.preventDefault();
            alert("Veuillez remplir tous les champs.");

        }

    });

}


const topBtn = document.getElementById("topBtn");

if (topBtn) {

    topBtn.addEventListener("click", () => {

        window.scrollTo({
            top: 0,
            behavior: "smooth"
        });

    });

}