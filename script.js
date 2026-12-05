
/* =====================================
   STARK SYSTEM - INTERACTIVE ENGINE
===================================== */

const $ = (selector) => document.querySelector(selector);
const $$ = (selector) => document.querySelectorAll(selector);


// 1. SYSTEM INITIALIZATION

console.log("%c STARK TECHNOLOGY SYSTEM ",
    "background:#ffb52e;color:#000;font-size:20px;font-weight:bold");

console.log("ENGINEER: RK");
console.log("SYSTEM STATUS: ONLINE");
console.log("INTERFACE: INITIALIZED");


// 2. TYPING ANIMATION

const typed = $("#typed");

const words = [
    "VLSI DESIGN",
    "ARDUINO",
    "EMBEDDED SYSTEMS",
    "ROBOTICS",
    "ELECTRONICS",
    "PCB DESIGN",
    "WEB DEVELOPMENT"
];

let wordIndex = 0;
let charIndex = 0;
let deleting = false;

function typingEffect() {

    if (!typed) return;

    const currentWord = words[wordIndex];

    typed.textContent = currentWord.substring(
        0,
        charIndex
    );

    if (!deleting) {

        charIndex++;

        if (charIndex > currentWord.length) {
            deleting = true;
            setTimeout(typingEffect, 1200);
            return;
        }

    } else {

        charIndex--;

        if (charIndex < 0) {
            charIndex = 0;
            deleting = false;
            wordIndex = (wordIndex + 1) % words.length;
        }

    }

    setTimeout(
        typingEffect,
        deleting ? 45 : 100
    );
}

typingEffect();


// 3. MOBILE NAVIGATION

const menuToggle = $("#menu-toggle");
const navMenu = $("#nav-menu");

menuToggle?.addEventListener("click", () => {

    const isOpen = navMenu.classList.toggle("open");

    menuToggle.textContent = isOpen ? "✕" : "☰";

    menuToggle.setAttribute(
        "aria-expanded",
        String(isOpen)
    );

});

$$(".navbar nav a").forEach(link => {

    link.addEventListener("click", () => {

        navMenu.classList.remove("open");

        menuToggle.textContent = "☰";

        menuToggle.setAttribute("aria-expanded", "false");

    });

});


// 4. 3D MOUSE REACTOR CONTROL

const reactor = $("#reactor");
const reactorCore = $(".reactor");

if (reactor && reactorCore) {

    reactor.addEventListener("mousemove", (event) => {

        if (window.innerWidth < 760) return;

        const rect = reactor.getBoundingClientRect();

        const x = (event.clientX - rect.left) / rect.width;
        const y = (event.clientY - rect.top) / rect.height;

        const rotateY = (x - 0.5) * 35;
        const rotateX = (0.5 - y) * 35;

        reactorCore.style.transform =
            `rotateX(${16 + rotateX}deg) rotateY(${-15 + rotateY}deg)`;

    });

    reactor.addEventListener("mouseleave", () => {

        reactorCore.style.transform =
            "rotateX(16deg) rotateY(-15deg)";

    });

}


// 5. 3D PROJECT CARD TILT

const cards = $$(".tilt-card");

cards.forEach(card => {

    card.addEventListener("mousemove", event => {

        if (window.innerWidth < 760) return;

        const rect = card.getBoundingClientRect();

        const x = event.clientX - rect.left;
        const y = event.clientY - rect.top;

        const centerX = rect.width / 2;
        const centerY = rect.height / 2;

        const rotateX = (centerY - y) / 18;
        const rotateY = (x - centerX) / 18;

        card.style.transform =
            `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) translateY(-5px)`;

    });

    card.addEventListener("mouseleave", () => {

        card.style.transform =
            "perspective(1000px) rotateX(0) rotateY(0)";

    });

});


// 6. PARTICLE BACKGROUND

const canvas = $("#particles");
const ctx = canvas.getContext("2d");

let particles = [];

function resizeCanvas() {

    const dpr = Math.min(window.devicePixelRatio || 1, 2);

    canvas.width = window.innerWidth * dpr;
    canvas.height = window.innerHeight * dpr;

    canvas.style.width = window.innerWidth + "px";
    canvas.style.height = window.innerHeight + "px";

    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

    const count = Math.min(
        65,
        Math.floor(window.innerWidth / 18)
    );

    particles = Array.from({ length: count }, () => ({
        x: Math.random() * window.innerWidth,
        y: Math.random() * window.innerHeight,
        size: Math.random() * 2 + 0.5,
        speed: Math.random() * 0.45 + 0.15,
        alpha: Math.random() * 0.65 + 0.2
    }));

}

function animateParticles() {

    ctx.clearRect(
        0,
        0,
        window.innerWidth,
        window.innerHeight
    );

    particles.forEach(particle => {

        particle.y -= particle.speed;

        if (particle.y < -5) {
            particle.y = window.innerHeight + 5;
            particle.x = Math.random() * window.innerWidth;
        }

        ctx.beginPath();

        ctx.arc(
            particle.x,
            particle.y,
            particle.size,
            0,
            Math.PI * 2
        );

        ctx.fillStyle =
            `rgba(255, 174, 50, ${particle.alpha})`;

        ctx.shadowBlur = 12;
        ctx.shadowColor = "#ff9b24";

        ctx.fill();

    });

    ctx.shadowBlur = 0;

    requestAnimationFrame(animateParticles);

}

resizeCanvas();
animateParticles();

window.addEventListener("resize", resizeCanvas);


// 7. SCROLL REVEAL

const revealItems = $$(
    ".section-heading, .about-visual, .about-info, .project-card, .skill-card, .interest-item, .contact-panel"
);

const revealObserver = new IntersectionObserver(entries => {

    entries.forEach(entry => {

        if (entry.isIntersecting) {

            entry.target.classList.add("revealed");

            revealObserver.unobserve(entry.target);

        }

    });

}, {
    threshold: 0.12
});

revealItems.forEach(element => {

    element.style.opacity = "0";

    element.style.transform = "translateY(30px)";

    element.style.transition =
        "opacity 0.7s ease, transform 0.7s ease";

    revealObserver.observe(element);

});

const revealStyle = document.createElement("style");

revealStyle.textContent = `
    .revealed {
        opacity: 1 !important;
        transform: translateY(0) !important;
    }
`;

document.head.appendChild(revealStyle);


// 8. ACTIVE NAVIGATION

const sectionObserver = new IntersectionObserver(entries => {

    entries.forEach(entry => {

        if (!entry.isIntersecting) return;

        $$(".navbar nav a").forEach(link => {

            link.classList.toggle(
                "active",
                link.getAttribute("href") ===
                "#" + entry.target.id
            );

        });

    });

}, {
    threshold: 0.35
});

$$("main section[id]").forEach(section => {
    sectionObserver.observe(section);
});


// 9. LIGHT / DARK THEME

const themeButton = $("#theme-toggle");
const root = document.documentElement;

themeButton.addEventListener("click", () => {

    const isLight =
        root.getAttribute("data-theme") === "light";

    root.setAttribute(
        "data-theme",
        isLight ? "dark" : "light"
    );

    themeButton.textContent = isLight ? "◐" : "☀";

});


// 10. COPY EMAIL

$$(".copy-btn").forEach(button => {

    button.addEventListener("click", async () => {

        const email = button.dataset.copy;

        try {

            await navigator.clipboard.writeText(email);

            button.textContent = "COPIED ✓";

            setTimeout(() => {
                button.textContent = "COPY";
            }, 2000);

        } catch (error) {

            button.textContent = "COPY FAILED";

        }

    });

});


// 11. BACK TO TOP

const backTop = $("#back-top");

window.addEventListener("scroll", () => {

    backTop.classList.toggle(
        "visible",
        window.scrollY > 450
    );

});

backTop.addEventListener("click", () => {

    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });

});


// 12. DYNAMIC YEAR

$("#year").textContent = new Date().getFullYear();


// 13. SYSTEM STATUS

window.addEventListener("load", () => {

    console.log("%c ALL SYSTEMS READY ",
        "background:#37ff99;color:#000;font-weight:bold");

    console.log("ARC REACTOR: ONLINE");
    console.log("HOLOGRAPHIC UI: ACTIVE");
    console.log("PARTICLE ENGINE: ACTIVE");
    console.log("ENGINEER: RK");

});
