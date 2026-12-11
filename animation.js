
/* ==========================================
   CODEVERSE - FUTURISTIC PORTFOLIO ANIMATION
========================================== */

document.addEventListener("DOMContentLoaded", () => {

    const style = document.createElement("style");

    style.textContent = `

    /* MAIN BACKGROUND */

    body {
        overflow-x: hidden;
        background-color: #020617;
    }

    .cv-background {
        position: fixed;
        inset: 0;
        z-index: -2;
        pointer-events: none;
        overflow: hidden;
        background-image:
            linear-gradient(rgba(96,165,250,.035) 1px, transparent 1px),
            linear-gradient(90deg, rgba(96,165,250,.035) 1px, transparent 1px);
        background-size: 55px 55px;
        mask-image: linear-gradient(to bottom, black, transparent 90%);
    }

    /* GLOWING ORBS */

    .cv-orb {
        position: absolute;
        border-radius: 50%;
        filter: blur(85px);
        opacity: .23;
        animation: orbFloat 12s ease-in-out infinite alternate;
    }

    .cv-orb.one {
        width: 300px;
        height: 300px;
        background: #2563eb;
        top: 10%;
        left: -100px;
    }

    .cv-orb.two {
        width: 350px;
        height: 350px;
        background: #9333ea;
        right: -120px;
        top: 40%;
        animation-delay: -5s;
    }

    .cv-orb.three {
        width: 220px;
        height: 220px;
        background: #0891b2;
        bottom: -100px;
        left: 40%;
        animation-delay: -3s;
    }

    @keyframes orbFloat {
        from {
            transform: translate(0, 0) scale(1);
        }
        to {
            transform: translate(70px, -60px) scale(1.2);
        }
    }

    /* MOUSE FOLLOWING LIGHT */

    .cv-mouse-light {
        position: fixed;
        width: 450px;
        height: 450px;
        border-radius: 50%;
        pointer-events: none;
        z-index: -1;
        background: radial-gradient(
            circle,
            rgba(59,130,246,.12),
            transparent 70%
        );
        transform: translate(-50%, -50%);
        transition: opacity .3s ease;
    }

    /* PAGE INTRO */

    header {
        animation: headerIntro 1s ease both;
    }

    @keyframes headerIntro {
        from {
            opacity: 0;
            transform: translateY(-30px);
        }
        to {
            opacity: 1;
            transform: translateY(0);
        }
    }

    .hero-content h5 {
        animation: revealUp .8s .2s both;
    }

    .hero-content h1 {
        animation: revealUp 1s .4s both;
    }

    .hero-content p {
        animation: revealUp 1s .6s both;
    }

    .buttons {
        animation: revealUp 1s .8s both;
    }

    @keyframes revealUp {
        from {
            opacity: 0;
            transform: translateY(45px);
            filter: blur(8px);
        }
        to {
            opacity: 1;
            transform: translateY(0);
            filter: blur(0);
        }
    }

    /* GRADIENT TEXT */

    .hero-content h1 {
        background: linear-gradient(
            90deg,
            #ffffff,
            #60a5fa,
            #a78bfa,
            #ffffff
        );
        background-size: 250% auto;
        -webkit-background-clip: text;
        background-clip: text;
        -webkit-text-fill-color: transparent;
        animation:
            revealUp 1s .4s both,
            gradientMove 6s linear infinite;
    }

    @keyframes gradientMove {
        to {
            background-position: 250% center;
        }
    }

    /* BUTTON EFFECT */

    .btn {
        position: relative;
        overflow: hidden;
        transition: transform .35s ease,
                    box-shadow .35s ease;
    }

    .btn::before {
        content: "";
        position: absolute;
        top: 0;
        left: -120%;
        width: 100%;
        height: 100%;
        background: linear-gradient(
            110deg,
            transparent,
            rgba(255,255,255,.25),
            transparent
        );
        transition: .6s;
    }

    .btn:hover::before {
        left: 120%;
    }

    .btn:hover {
        transform: translateY(-6px) scale(1.04);
        box-shadow: 0 0 25px rgba(96,165,250,.3);
    }

    /* NAVIGATION */

    nav a {
        position: relative;
        transition: color .3s ease;
    }

    nav a::after {
        content: "";
        position: absolute;
        bottom: -7px;
        left: 0;
        width: 0;
        height: 2px;
        background: linear-gradient(90deg, #60a5fa, #a78bfa);
        transition: width .3s ease;
    }

    nav a:hover::after {
        width: 100%;
    }

    nav a:hover {
        color: #60a5fa;
    }

    /* SCROLL REVEAL */

    .cv-reveal {
        opacity: 0;
        transform: translateY(45px);
        filter: blur(5px);
        transition:
            opacity .8s ease,
            transform .8s ease,
            filter .8s ease;
    }

    .cv-reveal.cv-visible {
        opacity: 1;
        transform: translateY(0);
        filter: blur(0);
    }

    /* PARTICLES */

    .cv-particle {
        position: fixed;
        width: 3px;
        height: 3px;
        border-radius: 50%;
        background: #60a5fa;
        box-shadow: 0 0 10px #60a5fa;
        pointer-events: none;
        z-index: -1;
        animation: particleRise linear infinite;
    }

    @keyframes particleRise {
        from {
            transform: translateY(105vh);
            opacity: 0;
        }
        15% { opacity: .8; }
        85% { opacity: .5; }
        to {
            transform: translateY(-10vh);
            opacity: 0;
        }
    }

    /* FOOTER */

    .footer {
        animation: revealUp 1s ease both;
    }

    /* MOBILE */

    @media(max-width: 768px) {
        .cv-orb {
            filter: blur(65px);
            opacity: .16;
        }

        .cv-mouse-light {
            display: none;
        }
    }

    /* ACCESSIBILITY */

    @media(prefers-reduced-motion: reduce) {
        *,
        *::before,
        *::after {
            animation-duration: .01ms !important;
            transition-duration: .01ms !important;
        }

        .cv-reveal {
            opacity: 1;
            transform: none;
            filter: none;
        }
    }

    `;

    document.head.appendChild(style);


    // BACKGROUND ELEMENTS

    const background = document.createElement("div");
    background.className = "cv-background";

    background.innerHTML = `
        <div class="cv-orb one"></div>
        <div class="cv-orb two"></div>
        <div class="cv-orb three"></div>
    `;

    document.body.prepend(background);


    // MOUSE LIGHT

    const mouseLight = document.createElement("div");
    mouseLight.className = "cv-mouse-light";
    document.body.appendChild(mouseLight);

    document.addEventListener("mousemove", (e) => {
        mouseLight.style.left = e.clientX + "px";
        mouseLight.style.top = e.clientY + "px";
    });


    // FLOATING PARTICLES

    if (!window.matchMedia(
        "(prefers-reduced-motion: reduce)"
    ).matches) {

        for (let i = 0; i < 25; i++) {
            const particle = document.createElement("div");

            particle.className = "cv-particle";
            particle.style.left = Math.random() * 100 + "vw";
            particle.style.animationDuration =
                (8 + Math.random() * 12) + "s";
            particle.style.animationDelay =
                (-Math.random() * 15) + "s";

            document.body.appendChild(particle);
        }
    }


    // SCROLL REVEAL

    const revealElements = document.querySelectorAll(
        ".hero, .footer, .intro-section, .skills-section, " +
        ".featured-section, .contact-banner, .skill-tile, " +
        ".featured-card, section"
    );

    revealElements.forEach(element => {
        if (!element.classList.contains("hero-content")) {
            element.classList.add("cv-reveal");
        }
    });

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add("cv-visible");
                observer.unobserve(entry.target);
            }
        });
    }, {
        threshold: 0.12
    });

    document.querySelectorAll(".cv-reveal").forEach(element => {
        observer.observe(element);
    });

});
