// Wait until the entire HTML document has finished parsing before querying DOM elements
document.addEventListener('DOMContentLoaded', () => {
    /* ---------------------------------------------------------
       1. SLIDING HAMBURGER MENU TOGGLE (Runs on every page)
       --------------------------------------------------------- */
    const hamMenu = document.querySelector('.ham-menu');
    const offScreenMenu = document.querySelector('.off-screen-menu');

    if (hamMenu && offScreenMenu) {
        hamMenu.addEventListener('click', () => {
            hamMenu.classList.toggle('active');
            offScreenMenu.classList.toggle('active');
        });
    }

    /* ---------------------------------------------------------
       2. HOMEPAGE TYPEWRITER ROTATOR (Only runs if #typed-role exists)
       --------------------------------------------------------- */
    const typedElement = document.getElementById('typed-role');

    if (typedElement) {
        const topics = [
            'Autonomous Robotics',
            'Embedded Systems & Arduino',
            'AWS Cloud Infrastructure',
            'Hardware-Software Integration'
        ];

        let topicIndex = 0;
        let charIndex = topics[0].length;
        let isDeleting = true;

        function typeLoop() {
            const currentPhrase = topics[topicIndex];

            if (isDeleting) {
                charIndex--;
                typedElement.textContent = currentPhrase.substring(0, charIndex);

                if (charIndex === 0) {
                    isDeleting = false;
                    topicIndex = (topicIndex + 1) % topics.length;
                }
            } else {
                charIndex++;
                typedElement.textContent = currentPhrase.substring(0, charIndex);

                if (charIndex === currentPhrase.length) {
                    isDeleting = true;
                    setTimeout(typeLoop, 1600);
                    return;
                }
            }

            const speed = isDeleting ? 45 : 95;
            setTimeout(typeLoop, speed);
        }

        setTimeout(typeLoop, 1500);
    }

    /* ---------------------------------------------------------
       3. PROJECTS PAGE CATEGORY FILTER (Only runs if .filter-btn exists)
       --------------------------------------------------------- */
    const filterButtons = document.querySelectorAll('.filter-btn');
    const projectCards = document.querySelectorAll('.project-card');

    if (filterButtons.length > 0 && projectCards.length > 0) {
        filterButtons.forEach((button) => {
            button.addEventListener('click', () => {
                filterButtons.forEach((btn) => btn.classList.remove('active'));
                button.classList.add('active');

                const selectedCategory = button.getAttribute('data-filter');

                projectCards.forEach((card) => {
                    const cardCategory = card.getAttribute('data-category');

                    if (selectedCategory === 'all' || cardCategory === selectedCategory) {
                        card.classList.remove('hidden');
                    } else {
                        card.classList.add('hidden');
                    }
                });
            });
        });
    }

    /* ---------------------------------------------------------
       4. TOP SCROLL PROGRESS BAR (Automatically injected on every page)
       --------------------------------------------------------- */
    // Dynamically create the <div class="scroll-progress"> element and attach it to <body>
    const progressBar = document.createElement('div');
    progressBar.className = 'scroll-progress';
    document.body.appendChild(progressBar);

    // Recalculate scroll percentage every time the user scrolls
    window.addEventListener('scroll', () => {
        // Total scrollable distance = full document height minus visible browser window height
        const scrollTop = window.scrollY;
        const docHeight = document.documentElement.scrollHeight - window.innerHeight;

        // Avoid division by zero on short pages that don't need scrolling
        const scrollPercent = docHeight > 0 ? (scrollTop / docHeight) * 100 : 0;
        progressBar.style.width = `${scrollPercent}%`;
    });

    /* ---------------------------------------------------------
       5. SCROLL-REVEAL ENTRANCE ANIMATION (IntersectionObserver)
       --------------------------------------------------------- */
    // Select all major content blocks across any page automatically
    const revealTargets = document.querySelectorAll(
        'main section, .project-card, .image-container, .WhoamI, .contact, .pdf'
    );

    // Create an observer that watches when elements cross 12% into the visible viewport
    const revealObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach((entry) => {
            // entry.isIntersecting is true as soon as the element scrolls into view
            if (entry.isIntersecting) {
                entry.target.classList.add('visible'); // Triggers CSS fade-in + slide-up
                observer.unobserve(entry.target);      // Stop watching once revealed so it stays visible
            }
        });
    }, {
        threshold: 0.12 // Triggers when 12% of the element is visible on screen
    });

    // Attach '.reveal' starting state and a subtle stagger delay to each target
    revealTargets.forEach((el, index) => {
        el.classList.add('reveal');
        // Staggers consecutive cards/sections slightly (0ms, 80ms, 160ms, 240ms...)
        el.style.transitionDelay = `${(index % 4) * 80}ms`;
        revealObserver.observe(el);
    });
});