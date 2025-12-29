// Register GSAP plugins
gsap.registerPlugin(ScrollTrigger, CustomEase);

// Custom Cursor Logic
const corsorDot = document.querySelector('.cursor-dot');
const cursorOutline = document.querySelector('.cursor-outline');

window.addEventListener('mousemove', (e) => {
    const posX = e.clientX;
    const posY = e.clientY;

    // Direct follow for dot
    corsorDot.style.left = `${posX}px`;
    corsorDot.style.top = `${posY}px`;

    // Delayed follow for outline using GSAP for smoothness
    gsap.to(cursorOutline, {
        x: posX,
        y: posY,
        duration: 0.15,
        ease: "power2.out"
    });
});

// Loader & Intro Sequence
window.addEventListener('load', () => {
    const tl = gsap.timeline();

    // 1. Draw the shield logo
    tl.to('.shield-path', {
        strokeDashoffset: 0,
        duration: 1.5,
        ease: "power2.out"
    })
        // 2. Reveal Text "PRAZAMANA"
        .to('#loader-text', {
            y: 0,
            duration: 1,
            ease: "power4.out",
            stagger: 0.1
        }, "-=0.5")
        // 3. Loader Progress Bar
        .to('#loader-progress', {
            width: '100%',
            duration: 2, /* slightly longer for suspense */
            ease: "expo.inOut"
        }, "-=0.8")
        // 4. Subtext reveal
        .to('#loader-sub', {
            y: 0,
            duration: 0.8,
            ease: "power3.out"
        }, "-=1.5")
        // 5. Shield Glow
        .to('#logo-glow', {
            opacity: 0.6,
            duration: 0.5,
            yoyo: true,
            repeat: 1
        }, "-=1")

        // TRANSITION OUT
        .to('#loader-text, #loader-sub, #loader-logo, .w-64', {
            y: -50,
            opacity: 0,
            duration: 0.8,
            stagger: 0.1,
            ease: "power2.in"
        })
        .to('#loader', {
            height: 0,
            duration: 1,
            ease: "power4.inOut"
        })
        .set('body', { overflow: 'auto' }) // Unlock scroll
        .to('#main-content', {
            opacity: 1,
            duration: 0.5
        }, "-=0.5")

        // HERO ENTRANCE ANIMATIONS
        .to('.hero-tag', {
            y: 0,
            duration: 1,
            ease: "power3.out"
        }, "-=0.2")
        .to('.hero-title', {
            y: 0,
            duration: 1.2,
            stagger: 0.15,
            ease: "power4.out"
        }, "-=0.8")
        .to('.hero-desc', {
            opacity: 1,
            y: 0,
            duration: 1,
            ease: "power2.out"
        }, "-=0.6")
        .to('.hero-btn', {
            opacity: 1,
            y: 0,
            duration: 1,
            ease: "power2.out"
        }, "-=0.8");

    // SCROLL ANIMATIONS FOR SECTIONS
    gsap.utils.toArray('.section-reveal').forEach(element => {
        gsap.fromTo(element,
            {
                y: 50,
                opacity: 0
            },
            {
                scrollTrigger: {
                    trigger: element,
                    start: "top 85%",
                    toggleActions: "play none none reverse"
                },
                y: 0,
                opacity: 1,
                duration: 1,
                ease: "power3.out"
            }
        );
    });
});
