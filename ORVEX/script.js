// ======================================================
// ORVEX — PREMIUM PORTFOLIO
// JAVASCRIPT PART 1
// ======================================================


// ======================================================
// DOM ELEMENTS
// ======================================================

const body = document.body;

const themeBtn =
    document.querySelector("#themeToggle") ||
    document.querySelector("#theme");

const menuToggle =
    document.querySelector(".menu-toggle");

const mobileMenu =
    document.querySelector(".mobile-menu");

const navLinks =
    document.querySelectorAll(".nav-links a");

const mobileLinks =
    document.querySelectorAll(".mobile-menu a");

const backToTop =
    document.querySelector(".back-to-top");

const contactForm =
    document.querySelector(".contact-form");


// ======================================================
// PAGE LOADER
// ======================================================

window.addEventListener("load", () => {

    setTimeout(() => {

        body.classList.add("loaded");

    }, 500);

});


// ======================================================
// MOBILE MENU
// ======================================================

if (menuToggle && mobileMenu) {

    menuToggle.addEventListener("click", () => {

        mobileMenu.classList.toggle("active");

        menuToggle.classList.toggle("active");

    });


    mobileLinks.forEach(link => {

        link.addEventListener("click", () => {

            mobileMenu.classList.remove("active");

            menuToggle.classList.remove("active");

        });

    });

}


// ======================================================
// THEME TOGGLE
// ======================================================

function updateThemeIcon() {

    if (!themeBtn) return;

    const isLight =
        body.classList.contains("light");

    themeBtn.innerHTML = isLight
        ? '<i class="fa-solid fa-sun"></i>'
        : '<i class="fa-solid fa-moon"></i>';

}


function setTheme(theme) {

    if (theme === "light") {

        body.classList.add("light");

        localStorage.setItem(
            "orvex-theme",
            "light"
        );

    } else {

        body.classList.remove("light");

        localStorage.setItem(
            "orvex-theme",
            "dark"
        );

    }

    updateThemeIcon();

}


const savedTheme =
    localStorage.getItem("orvex-theme");

if (savedTheme === "light") {

    setTheme("light");

} else {

    setTheme("dark");

}


if (themeBtn) {

    themeBtn.addEventListener("click", () => {

        if (body.classList.contains("light")) {

            setTheme("dark");

        } else {

            setTheme("light");

        }

    });

}


// ======================================================
// NAVBAR SCROLL EFFECT
// ======================================================

const navbar =
    document.querySelector(".navbar");


function handleNavbarScroll() {

    if (!navbar) return;

    if (window.scrollY > 40) {

        navbar.classList.add("scrolled");

    } else {

        navbar.classList.remove("scrolled");

    }

}


window.addEventListener(
    "scroll",
    handleNavbarScroll
);

handleNavbarScroll();


// ======================================================
// SMOOTH SCROLL
// ======================================================

const allNavigationLinks =
    document.querySelectorAll(
        'a[href^="#"]'
    );


allNavigationLinks.forEach(link => {

    link.addEventListener("click", event => {

        const targetId =
            link.getAttribute("href");

        if (
            !targetId ||
            targetId === "#"
        ) {
            return;
        }

        const target =
            document.querySelector(targetId);

        if (!target) return;

        event.preventDefault();

        const navbarHeight =
            navbar
                ? navbar.offsetHeight
                : 0;

        const targetPosition =
            target.getBoundingClientRect().top +
            window.scrollY -
            navbarHeight;

        window.scrollTo({

            top: targetPosition,

            behavior: "smooth"

        });

    });

});


// ======================================================
// ACTIVE NAVIGATION LINK
// ======================================================

const sections =
    document.querySelectorAll(
        "section[id]"
    );


function updateActiveNav() {

    let currentSection = "";

    const scrollPosition =
        window.scrollY + 180;


    sections.forEach(section => {

        const sectionTop =
            section.offsetTop;

        const sectionHeight =
            section.offsetHeight;

        if (
            scrollPosition >= sectionTop &&
            scrollPosition <
            sectionTop + sectionHeight
        ) {

            currentSection =
                section.getAttribute("id");

        }

    });


    navLinks.forEach(link => {

        link.classList.remove("active");

        const href =
            link.getAttribute("href");

        if (
            href ===
            `#${currentSection}`
        ) {

            link.classList.add("active");

        }

    });

}


window.addEventListener(
    "scroll",
    updateActiveNav
);

updateActiveNav();


// ======================================================
// SCROLL REVEAL
// ======================================================

const revealElements =
    document.querySelectorAll(
        ".reveal"
    );


const revealObserver =
    new IntersectionObserver(
        entries => {

            entries.forEach(entry => {

                if (
                    entry.isIntersecting
                ) {

                    entry.target.classList.add(
                        "visible"
                    );

                    revealObserver.unobserve(
                        entry.target
                    );

                }

            });

        },
        {
            threshold: 0.12
        }
    );


revealElements.forEach(element => {

    revealObserver.observe(element);

});


// ======================================================
// BACK TO TOP
// ======================================================

function handleBackToTop() {

    if (!backToTop) return;

    if (window.scrollY > 600) {

        backToTop.classList.add("show");

    } else {

        backToTop.classList.remove("show");

    }

}


window.addEventListener(
    "scroll",
    handleBackToTop
);


if (backToTop) {

    backToTop.addEventListener(
        "click",
        () => {

            window.scrollTo({

                top: 0,

                behavior: "smooth"

            });

        }
    );

}


// ======================================================
// PAGE VISIBILITY
// ======================================================

document.addEventListener(
    "visibilitychange",
    () => {

        if (
            document.visibilityState ===
            "visible"
        ) {

            document.title =
                "ORVEX — Creative Developer";

        } else {

            document.title =
                "Come back • ORVEX";

        }

    }
);


// ======================================================
// CONSOLE BRANDING
// ======================================================

console.log(
    "%c ORVEX ",
    "background:#8b5cf6;color:white;font-size:22px;font-weight:bold;padding:8px 14px;border-radius:8px;"
);

console.log(
    "%c Creative Developer Portfolio ",
    "color:#a78bfa;font-size:14px;font-weight:bold;"
);
// ======================================================
// ORVEX — JAVASCRIPT PART 2
// INTERACTION + ANIMATIONS
// ======================================================


// ======================================================
// TYPING EFFECT
// ======================================================

const typingElement =
    document.querySelector(".typing-text");


if (typingElement) {

    const words = [
        "Frontend Developer",
        "Web Developer",
        "Creative Coder",
        "Problem Solver"
    ];

    let wordIndex = 0;
    let charIndex = 0;
    let deleting = false;


    function typeEffect() {

        const currentWord =
            words[wordIndex];


        if (!deleting) {

            typingElement.textContent =
                currentWord.substring(
                    0,
                    charIndex + 1
                );

            charIndex++;


            if (
                charIndex ===
                currentWord.length
            ) {

                deleting = true;

                setTimeout(
                    typeEffect,
                    1500
                );

                return;

            }

        } else {

            typingElement.textContent =
                currentWord.substring(
                    0,
                    charIndex - 1
                );

            charIndex--;


            if (charIndex === 0) {

                deleting = false;

                wordIndex =
                    (wordIndex + 1) %
                    words.length;

            }

        }


        setTimeout(
            typeEffect,
            deleting ? 55 : 90
        );

    }


    typeEffect();

}


// ======================================================
// MOUSE PARALLAX
// ======================================================

const heroVisual =
    document.querySelector(".hero-visual");


if (heroVisual) {

    heroVisual.addEventListener(
        "mousemove",
        event => {

            const rect =
                heroVisual.getBoundingClientRect();

            const x =
                event.clientX -
                rect.left;

            const y =
                event.clientY -
                rect.top;


            const rotateX =
                ((y - rect.height / 2) /
                    rect.height) *
                -5;


            const rotateY =
                ((x - rect.width / 2) /
                    rect.width) *
                5;


            const profileCard =
                heroVisual.querySelector(
                    ".profile-card"
                );


            if (profileCard) {

                profileCard.style.transform =
                    `perspective(900px)
                     rotateX(${rotateX}deg)
                     rotateY(${rotateY}deg)
                     translateY(-5px)`;

            }

        }
    );


    heroVisual.addEventListener(
        "mouseleave",
        () => {

            const profileCard =
                heroVisual.querySelector(
                    ".profile-card"
                );


            if (profileCard) {

                profileCard.style.transform =
                    "";

            }

        }
    );

}


// ======================================================
// PROJECT CARD TILT
// ======================================================

const projectCards =
    document.querySelectorAll(
        ".project-card"
    );


projectCards.forEach(card => {

    card.addEventListener(
        "mousemove",
        event => {

            const rect =
                card.getBoundingClientRect();

            const x =
                event.clientX -
                rect.left;

            const y =
                event.clientY -
                rect.top;


            const rotateY =
                ((x - rect.width / 2) /
                    rect.width) *
                2;


            const rotateX =
                ((rect.height / 2 - y) /
                    rect.height) *
                2;


            card.style.transform =
                `translateY(-8px)
                 perspective(1000px)
                 rotateX(${rotateX}deg)
                 rotateY(${rotateY}deg)`;

        }
    );


    card.addEventListener(
        "mouseleave",
        () => {

            card.style.transform = "";

        }
    );

});


// ======================================================
// SKILL CARD HOVER
// ======================================================

const skillCards =
    document.querySelectorAll(
        ".skill-card"
    );


skillCards.forEach(card => {

    card.addEventListener(
        "mouseenter",
        () => {

            card.style.setProperty(
                "--skill-hover",
                "1"
            );

        }
    );


    card.addEventListener(
        "mouseleave",
        () => {

            card.style.setProperty(
                "--skill-hover",
                "0"
            );

        }
    );

});


// ======================================================
// COUNTER ANIMATION
// ======================================================

const counters =
    document.querySelectorAll(
        "[data-count]"
    );


function animateCounter(element) {

    const target =
        Number(
            element.dataset.count
        );

    let current = 0;

    const duration = 1200;

    const startTime =
        performance.now();


    function updateCounter(
        currentTime
    ) {

        const progress =
            Math.min(
                (currentTime - startTime) /
                duration,
                1
            );


        const eased =
            1 -
            Math.pow(
                1 - progress,
                3
            );


        current =
            Math.floor(
                target * eased
            );


        element.textContent =
            current;


        if (progress < 1) {

            requestAnimationFrame(
                updateCounter
            );

        } else {

            element.textContent =
                target;

        }

    }


    requestAnimationFrame(
        updateCounter
    );

}


const counterObserver =
    new IntersectionObserver(
        entries => {

            entries.forEach(entry => {

                if (
                    entry.isIntersecting
                ) {

                    animateCounter(
                        entry.target
                    );

                    counterObserver.unobserve(
                        entry.target
                    );

                }

            });

        },
        {
            threshold: 0.6
        }
    );


counters.forEach(counter => {

    counterObserver.observe(
        counter
    );

});


// ======================================================
// CONTACT FORM
// ======================================================

if (contactForm) {

    contactForm.addEventListener(
        "submit",
        event => {

            event.preventDefault();


            const submitBtn =
                contactForm.querySelector(
                    ".submit-btn"
                );


            const formNote =
                contactForm.querySelector(
                    ".form-note"
                );


            if (submitBtn) {

                submitBtn.innerHTML =
                    '<i class="fa-solid fa-check"></i> Message Sent';

                submitBtn.disabled = true;

            }


            if (formNote) {

                formNote.textContent =
                    "Thanks! Your message has been received.";

            }


            contactForm.reset();


            setTimeout(() => {

                if (submitBtn) {

                    submitBtn.innerHTML =
                        '<i class="fa-solid fa-paper-plane"></i> Send Message';

                    submitBtn.disabled = false;

                }

                if (formNote) {

                    formNote.textContent = "";

                }

            }, 3500);

        }
    );

}


// ======================================================
// MAGNETIC BUTTON EFFECT
// ======================================================

const magneticButtons =
    document.querySelectorAll(
        ".btn, .cta-button, .submit-btn"
    );


magneticButtons.forEach(button => {

    button.addEventListener(
        "mousemove",
        event => {

            const rect =
                button.getBoundingClientRect();

            const x =
                event.clientX -
                rect.left -
                rect.width / 2;

            const y =
                event.clientY -
                rect.top -
                rect.height / 2;


            button.style.transform =
                `translate(${x * 0.08}px,
                           ${y * 0.08}px)`;

        }
    );


    button.addEventListener(
        "mouseleave",
        () => {

            button.style.transform = "";

        }
    );

});


// ======================================================
// ESC KEY — CLOSE MOBILE MENU
// ======================================================

document.addEventListener(
    "keydown",
    event => {

        if (
            event.key === "Escape"
        ) {

            if (mobileMenu) {

                mobileMenu.classList.remove(
                    "active"
                );

            }


            if (menuToggle) {

                menuToggle.classList.remove(
                    "active"
                );

            }

        }

    }
);


// ======================================================
// PREVENT IMAGE DRAG
// ======================================================

document
    .querySelectorAll("img")
    .forEach(img => {

        img.setAttribute(
            "draggable",
            "false"
        );

    });


// ======================================================
// FINAL READY MESSAGE
// ======================================================

console.log(
    "%c ORVEX READY ✓ ",
    "color:#34d399;font-size:16px;font-weight:bold;"
);
// ======================================================
// ORVEX — JAVASCRIPT PART 3
// FINAL POLISH
// ======================================================


// ======================================================
// REMOVE LOADING STATE SAFELY
// ======================================================

document.addEventListener("DOMContentLoaded", () => {

    document.documentElement.classList.add("js-ready");

    setTimeout(() => {

        body.classList.add("page-ready");

    }, 100);

});


// ======================================================
// IMAGE FALLBACK
// ======================================================

const profileImages =
    document.querySelectorAll(
        ".profile-image, .about-image"
    );


profileImages.forEach(image => {

    image.addEventListener(
        "error",
        () => {

            image.style.display = "none";

            const parent =
                image.parentElement;

            if (parent) {

                parent.classList.add(
                    "image-missing"
                );

            }

        }
    );

});


// ======================================================
// CURSOR GLOW
// ======================================================

const cursorGlow =
    document.createElement("div");

cursorGlow.className =
    "cursor-glow";

document.body.appendChild(
    cursorGlow
);


let cursorX = 0;
let cursorY = 0;
let glowX = 0;
let glowY = 0;


document.addEventListener(
    "mousemove",
    event => {

        cursorX = event.clientX;
        cursorY = event.clientY;

    }
);


function animateCursor() {

    glowX +=
        (cursorX - glowX) * 0.12;

    glowY +=
        (cursorY - glowY) * 0.12;


    cursorGlow.style.transform =
        `translate3d(
            ${glowX}px,
            ${glowY}px,
            0
        )`;


    requestAnimationFrame(
        animateCursor
    );

}


if (
    window.matchMedia(
        "(pointer:fine)"
    ).matches
) {

    animateCursor();

}


// ======================================================
// HOVER CURSOR INTERACTION
// ======================================================

const interactiveElements =
    document.querySelectorAll(
        "a, button, .skill-card, .project-card"
    );


interactiveElements.forEach(element => {

    element.addEventListener(
        "mouseenter",
        () => {

            cursorGlow.classList.add(
                "cursor-active"
            );

        }
    );


    element.addEventListener(
        "mouseleave",
        () => {

            cursorGlow.classList.remove(
                "cursor-active"
            );

        }
    );

});


// ======================================================
// HERO PARTICLES
// ======================================================

const hero =
    document.querySelector(".hero");


if (hero) {

    const particleContainer =
        document.createElement("div");

    particleContainer.className =
        "hero-particles";


    for (let i = 0; i < 18; i++) {

        const particle =
            document.createElement("span");

        particle.style.left =
            Math.random() * 100 + "%";

        particle.style.top =
            Math.random() * 100 + "%";

        particle.style.animationDelay =
            Math.random() * 5 + "s";

        particle.style.animationDuration =
            4 + Math.random() * 5 + "s";


        particleContainer.appendChild(
            particle
        );

    }


    hero.prepend(
        particleContainer
    );

}


// ======================================================
// PROJECT LINK FEEDBACK
// ======================================================

const projectLinks =
    document.querySelectorAll(
        ".project-links a"
    );


projectLinks.forEach(link => {

    link.addEventListener(
        "click",
        () => {

            link.classList.add(
                "clicked"
            );


            setTimeout(() => {

                link.classList.remove(
                    "clicked"
                );

            }, 500);

        }
    );

});


// ======================================================
// CURRENT YEAR
// ======================================================

const yearElements =
    document.querySelectorAll(
        ".current-year"
    );


yearElements.forEach(element => {

    element.textContent =
        new Date().getFullYear();

});


// ======================================================
// SCROLL PROGRESS
// ======================================================

const progressBar =
    document.createElement("div");

progressBar.className =
    "scroll-progress";

document.body.appendChild(
    progressBar
);


function updateScrollProgress() {

    const scrollTop =
        window.scrollY;

    const documentHeight =
        document.documentElement.scrollHeight -
        window.innerHeight;


    const percentage =
        documentHeight > 0
            ? (scrollTop / documentHeight) * 100
            : 0;


    progressBar.style.width =
        percentage + "%";

}


window.addEventListener(
    "scroll",
    updateScrollProgress
);

updateScrollProgress();


// ======================================================
// SECTION REVEAL STAGGER
// ======================================================

const revealGroups =
    document.querySelectorAll(
        ".skills-grid, .projects-grid, .about-details"
    );


revealGroups.forEach(group => {

    const children =
        group.children;


    Array.from(children).forEach(
        (child, index) => {

            child.style.transitionDelay =
                `${index * 70}ms`;

        }
    );

});


// ======================================================
// MOBILE RESIZE SAFETY
// ======================================================

function handleResize() {

    if (
        window.innerWidth > 760 &&
        mobileMenu
    ) {

        mobileMenu.classList.remove(
            "active"
        );

    }


    if (
        window.innerWidth > 760 &&
        menuToggle
    ) {

        menuToggle.classList.remove(
            "active"
        );

    }

}


window.addEventListener(
    "resize",
    handleResize
);


// ======================================================
// PERFORMANCE — DISABLE HEAVY EFFECTS ON MOBILE
// ======================================================

if (window.innerWidth <= 760) {

    document
        .querySelectorAll(
            ".project-card"
        )
        .forEach(card => {

            card.style.transform =
                "";

        });

}


// ======================================================
// FINAL INITIALIZATION
// ======================================================

setTimeout(() => {

    document.body.classList.add(
        "orvex-initialized"
    );

}, 800);


console.log(
    "%c ORVEX — FINAL SYSTEM ONLINE ✓ ",
    "background:#111;color:#a78bfa;font-size:15px;font-weight:bold;padding:8px;"
);
// ======================================================
// EMERGENCY PRELOADER FIX
// ======================================================

window.addEventListener("load", () => {

    setTimeout(() => {

        // Common loader selectors
        const loaders = document.querySelectorAll(
            ".loader-screen, .loader, .preloader, #loader, #preloader, .loading-screen"
        );

        loaders.forEach(loader => {

            loader.style.opacity = "0";
            loader.style.visibility = "hidden";
            loader.style.pointerEvents = "none";

            setTimeout(() => {
                loader.style.display = "none";
            }, 500);

        });

        document.body.classList.add("loaded");
        document.body.classList.add("page-ready");

    }, 1000);

});