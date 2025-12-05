/**
 * Handles all GSAP animations for the application.
 */
export const Motion = {
    /**
     * Initial page load animation sequence
     */
    enterHero: () => {
        const tl = gsap.timeline({ defaults: { ease: "power3.out" } });
        
        tl.to("#hero-title", {
            y: 0,
            opacity: 1,
            duration: 1.5,
            delay: 0.2
        })
        .to("#hero-btn-container", {
            y: 0,
            opacity: 1,
            duration: 1.2
        }, "-=1.0");
    },

    /**
     * Transition from Hero to Biography
     */
    transitionToBio: () => {
        const tl = gsap.timeline({ defaults: { ease: "power4.inOut" } });


        document.getElementById('bio-section').classList.remove('hidden');
        document.getElementById('bio-section').classList.remove('pointer-events-none');
        document.getElementById('hero-section').classList.add('pointer-events-none');


        tl.to(["#hero-title", "#hero-btn-container"], {
            y: -50,
            opacity: 0,
            duration: 0.8,
            stagger: 0.1
        })

        .fromTo("#bio-section", 
            { opacity: 0, display: 'flex' },
            { opacity: 1, duration: 0.1 }, 
            "-=0.4"
        )
        .fromTo("#bio-card",
            { y: 50, scale: 0.9, opacity: 0 },
            { y: 0, scale: 1, opacity: 1, duration: 1 },
            "<"
        );
    },

    /**
     * Transition from Biography back to Hero
     */
    transitionToHero: () => {
        const tl = gsap.timeline({ defaults: { ease: "power4.inOut" } });


        document.getElementById('hero-section').classList.remove('pointer-events-none');
        document.getElementById('bio-section').classList.add('pointer-events-none');

        tl.to("#bio-card", {
            y: 50,
            scale: 0.95,
            opacity: 0,
            duration: 0.6
        })
        .to("#bio-section", {
            opacity: 0,
            duration: 0.2,
            onComplete: () => {
                document.getElementById('bio-section').classList.add('hidden');
            }
        })
        .to(["#hero-title", "#hero-btn-container"], {
            y: 0,
            opacity: 1,
            duration: 1,
            stagger: 0.1
        }, "-=0.2");
    }
};
