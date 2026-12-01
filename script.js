
/* =========================================
   THEME SWITCHER
========================================= */

const themeToggle = document.getElementById('themeToggle');
const themeIcon = themeToggle.querySelector('.theme-icon');
const themeColor = document.querySelector('meta[name="theme-color"]');

function updateThemeControl(theme) {
    const isLight = theme === 'light';

    themeIcon.textContent = isLight ? '☾' : '☀';
    themeToggle.setAttribute(
        'aria-label',
        isLight ? 'Switch to dark mode' : 'Switch to light mode'
    );
    themeToggle.title =
        isLight ? 'Switch to dark mode' : 'Switch to light mode';
    themeColor.setAttribute(
        'content',
        isLight ? '#f7f3fc' : '#090611'
    );
}

updateThemeControl(document.documentElement.dataset.theme);

themeToggle.addEventListener('click', () => {
    const nextTheme =
        document.documentElement.dataset.theme === 'light'
            ? 'dark'
            : 'light';

    document.documentElement.dataset.theme = nextTheme;
    localStorage.setItem('portfolio-theme', nextTheme);
    updateThemeControl(nextTheme);
});


/* =========================================
   1. MOBILE NAVIGATION
========================================= */

const menuToggle = document.getElementById('menuToggle');
const nav = document.getElementById('nav');

// Toggle mobile navigation
menuToggle.addEventListener('click', () => {
    const opened = nav.classList.toggle('open');

    menuToggle.setAttribute('aria-expanded', String(opened));
    menuToggle.setAttribute(
        'aria-label',
        opened ? 'Close navigation' : 'Open navigation'
    );
});

// Close navigation when a link is clicked
nav.querySelectorAll('a').forEach(link => {
    link.addEventListener('click', () => {
        nav.classList.remove('open');

        menuToggle.setAttribute('aria-expanded', 'false');
        menuToggle.setAttribute('aria-label', 'Open navigation');
    });
});


/* =========================================
   2. ACTIVE NAVIGATION LINK
========================================= */

const sections = [
    ...document.querySelectorAll('main section[id]')
];

const navLinks = [
    ...document.querySelectorAll('.nav-link')
];

// Detect which section is currently visible
const observer = new IntersectionObserver(
    entries => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                navLinks.forEach(link => {
                    link.classList.toggle(
                        'active',
                        link.getAttribute('href') ===
                        '#' + entry.target.id
                    );
                });
            }
        });
    },
    {
        rootMargin: '-35% 0px -55% 0px'
    }
);

// Observe all sections
sections.forEach(section => {
    observer.observe(section);
});


/* =========================================
   3. LEARNING LIST TOGGLE
========================================= */

const skillsToggle = document.getElementById('skillsToggle');
const skillsPanel = document.getElementById('skillsPanel');

// Show or hide the learning list
skillsToggle.addEventListener('click', () => {
    const expanded =
        skillsToggle.getAttribute('aria-expanded') === 'true';

    skillsToggle.setAttribute(
        'aria-expanded',
        String(!expanded)
    );

    skillsPanel.hidden = expanded;

    // Update button text and symbol
    skillsToggle.innerHTML = expanded
        ? 'Open my learning list <span>＋</span>'
        : 'Close learning list <span>−</span>';
});


/* =========================================
   4. PHOTO GALLERY MODAL
========================================= */

const modal = document.getElementById('imageModal');
const modalImage = document.getElementById('modalImage');
const modalCaption = document.getElementById('modalCaption');

// Open the modal when a photo is clicked
document
    .querySelectorAll('.gallery-card, .hero-photo-frame')
    .forEach(card => {

        card.addEventListener('click', () => {
            modalImage.src = card.dataset.image;

            modalImage.alt =
                card.querySelector('img').alt;

            modalCaption.textContent =
                card.dataset.caption;

            modal.classList.add('open');
            modal.setAttribute('aria-hidden', 'false');

            // Prevent background scrolling
            document.body.style.overflow = 'hidden';
        });
    });


// Close the photo modal
function closeModal() {
    modal.classList.remove('open');

    modal.setAttribute('aria-hidden', 'true');

    // Restore background scrolling
    document.body.style.overflow = '';

    // Clear the displayed image
    modalImage.src = '';
}


// Close using the close button
document
    .getElementById('modalClose')
    .addEventListener('click', closeModal);


// Close when clicking outside the image
modal.addEventListener('click', event => {
    if (event.target === modal) {
        closeModal();
    }
});


// Close when pressing Escape
document.addEventListener('keydown', event => {
    if (event.key === 'Escape') {
        closeModal();
    }
});


/* =========================================
   5. BACK TO TOP BUTTON
========================================= */

const topButton = document.getElementById('topButton');

// Show the button after scrolling
const updateTopButton = () => {
    topButton.classList.toggle(
        'visible',
        window.scrollY > 250
    );
};

// Listen for scrolling
window.addEventListener(
    'scroll',
    updateTopButton,
    { passive: true }
);

// Check initial scroll position
updateTopButton();

// Scroll smoothly to the top
topButton.addEventListener('click', () => {
    window.scrollTo({
        top: 0,
        behavior: 'smooth'
    });
});
