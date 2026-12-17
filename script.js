
const backToTop = document.getElementById("backToTop");

window.addEventListener("scroll", function () {
    if (window.scrollY > 300) {
        backToTop.style.display = "block";
    } else {
        backToTop.style.display = "none";
    }
});

backToTop.addEventListener("click", function () {
    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });
});

// Scroll Reveal Animation
const revealSections = document.querySelectorAll(
    "section, .education, .skills, .contact, .experience-section, .cv-section"
);

const revealObserver = new IntersectionObserver(entries => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add("show");
            revealObserver.unobserve(entry.target);
        }
    });
}, {
    threshold: 0.1
});

revealSections.forEach(section => {
    revealObserver.observe(section);
});

// Typing Animation
const typingText = document.getElementById("typing-text");

if (typingText) {
    const text = "Aspiring Data Analyst";
    let index = 0;

    function typeText() {
        if (index < text.length) {
            typingText.textContent += text.charAt(index);
            index++;
            setTimeout(typeText, 100);
        }
    }

    typeText();
}
