// Function Hero Section
const text = "Halo, Saya Nanda Hijrah Saputra";
const typingText = document.getElementById("typing-text");

let index = 0;

function typeWritter() {
    if(index < text.length) {
        typingText.innerHTML += text.charAt(index);
        index++;
        setTimeout(typeWritter, 80);
    }
}

typeWritter();

// Function Motivasi Saya
function showMessage() {

    const isDarkMode = document.body.classList.contains("dark-mode");

    Swal.fire({
        title: "🌱 Motivasi Saya",
        html: `
            <p>
                Saya percaya bahwa teknologi dapat membantu
                menciptakan pertanian yang lebih modern,
                efisien, dan berkelanjutan.
            </p>
        `,

        icon: "success",
        confirmButtonColor: "#2e7d32",
        background: isDarkMode
            ? "#121212"
            : "#ffffff",

        color: isDarkMode
            ? "#ffffff"
            : "#333333",

        customClass:{
            popup:isDarkMode
                ? "dark-popup"
                : "light-popup"
        }

    });

}

// Dark Mode
const darkModeBtn = document.getElementById("darkModeBtn");
darkModeBtn.addEventListener("click", () => {
    document.body.classList.toggle("dark-mode");
    if(document.body.classList.contains("dark-mode")) {
        darkModeBtn.innerHTML = "☀️ Light Mode";
    } else {
        darkModeBtn.innerHTML = "🌙 Dark Mode";
    }
});

const progressBars = document.querySelectorAll('.progress');
const observer = new IntersectionObserver((entries)=> {
    entries.forEach(entry => {
        if(entry.isIntersecting){
            const progress = entry.target;

            progress.style.width =
                progress.dataset.width;
        }

    });

},{
    threshold:0.5
});

progressBars.forEach(progress => {
    observer.observe(progress);
});

// Sidebar
const hamburger = document.getElementById("hamburger");
const navMenu = document.getElementById("navMenu");
const navActions = document.querySelector(".nav-actions");

hamburger.addEventListener("click", () => {

    navMenu.classList.toggle("active");

    navActions.classList.toggle("menu-open");

    if(navMenu.classList.contains("active")){
        hamburger.innerHTML = "✕";
    }else{
        hamburger.innerHTML = "☰";
    }

});