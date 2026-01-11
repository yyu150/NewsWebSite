// ========================================
// CAROUSEL DATA
// ========================================
const slides = [
    {
        img: "https://images.unsplash.com/photo-1521791136064-7986c2920216?auto=format&fit=crop&w=1400&q=60",
        title: "How to Stand Out to C-Suite Recruiters",
        desc: "C-suite recruiters screen for clarity, measurable impact, and signals of trust. Here's how to make your profile and story instantly legible — and worth a call.",
        date: "Dec 13, 2025",
        link: "#latest"
    },
    {
        img: "https://plus.unsplash.com/premium_photo-1731796930392-9dfbd19bfc78?w=1200&auto=format&fit=crop&q=80",
        title: "Wendy's Marks National Bacon Day With 1¢ Burger Deal",
        desc: "Wendy's celebrated National Bacon Day with a one-day promotion offering a Junior Bacon Cheeseburger for one cent through its mobile app, aiming to boost customer traffic and digital engagement.",
        date: "Dec 13, 2025",
        link: "#latest"
    },
    {
        img: "https://plus.unsplash.com/premium_photo-1757316211168-97ac9a7dafd5?w=1200&auto=format&fit=crop&q=80",
        title: "Chinese Robotaxis Could Launch UK Trials in 2026",
        desc: "Chinese autonomous taxi technology may begin trials in the UK as early as 2026, with Uber and Lyft backing plans to test Baidu's Apollo Go vehicles in London, pending regulatory approval and safety reviews.",
        date: "Dec 13, 2025",
        link: "#latest"
    }
];

// ========================================
// DOM ELEMENTS
// ========================================
const slideImg = document.getElementById("slideImg");
const slideTitle = document.getElementById("slideTitle");
const slideDesc = document.getElementById("slideDesc");
const slideDate = document.getElementById("slideDate");
const slideLink = document.getElementById("slideLink");
const pauseBtn = document.getElementById("pauseBtn");
const dots = document.querySelectorAll(".dot");
const previews = document.querySelectorAll(".preview");

// ========================================
// STATE MANAGEMENT
// ========================================
let currentIndex = 0;
let autoplayInterval;
const AUTOPLAY_DELAY = 3000; // 3 seconds

// ========================================
// CAROUSEL FUNCTIONS
// ========================================

// Update main slide content
function updateSlide(index) {
    const slide = slides[index];

    // Update background image
    slideImg.style.backgroundImage = `url('${slide.img}')`;

    // Update text content
    slideTitle.textContent = slide.title;
    slideDesc.textContent = slide.desc;
    slideDate.textContent = slide.date;
    slideLink.href = slide.link;

    // Update active states
    dots.forEach((dot, i) => {
        dot.classList.toggle("is-active", i === index);
        dot.setAttribute("aria-current", i === index ? "true" : "false");
    });

    previews.forEach((preview, i) => {
        preview.classList.toggle("is-active", i === index);
        preview.setAttribute("aria-current", i === index ? "true" : "false");
    });

    currentIndex = index;
}

// Next slide
function nextSlide() {
    const next = (currentIndex + 1) % slides.length;
    updateSlide(next);
}

// Start autoplay
function startAutoplay() {
    autoplayInterval = setInterval(nextSlide, AUTOPLAY_DELAY);
    pauseBtn.textContent = "Pause";
    pauseBtn.setAttribute("aria-pressed", "false");
}

// Stop autoplay
function stopAutoplay() {
    clearInterval(autoplayInterval);
    pauseBtn.textContent = "Play";
    pauseBtn.setAttribute("aria-pressed", "true");
}

// ========================================
// EVENT LISTENERS
// ========================================

// Dot navigation
dots.forEach((dot, index) => {
    dot.addEventListener("click", () => {
        updateSlide(index);
        stopAutoplay();
        startAutoplay(); // Restart autoplay after manual navigation
    });
});

// Preview card navigation
previews.forEach((preview, index) => {
    preview.addEventListener("click", () => {
        updateSlide(index);
        stopAutoplay();
        startAutoplay(); // Restart autoplay after manual navigation
    });
});

// Pause/Play button
pauseBtn.addEventListener("click", () => {
    if (pauseBtn.getAttribute("aria-pressed") === "false") {
        stopAutoplay();
    } else {
        startAutoplay();
    }
});

// ========================================
// INITIALIZATION
// ========================================

// Set initial slide
updateSlide(0);

// Start autoplay
startAutoplay();

// ========================================
// UTILITY: Smooth scroll for anchor links
// ========================================
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener("click", function (e) {
        const href = this.getAttribute("href");

        // Don't prevent default for just "#"
        if (href === "#") return;

        e.preventDefault();
        const target = document.querySelector(href);

        if (target) {
            target.scrollIntoView({
                behavior: "smooth",
                block: "start"
            });
        }
    });
});

// Hamburger button click function
const navToggle = document.querySelector('.hamburger-menu');
const nav = document.querySelector('#nav-list');

if (navToggle && nav) {
  // Toggle menu
  navToggle.addEventListener('click', (e) => {
    e.stopPropagation(); // Prevent this click from reaching the document
    const isOpen = nav.classList.toggle('is-open');
    navToggle.setAttribute('aria-expanded', String(isOpen));
  });

  // Prevent clicks inside the nav menu from closing it
  nav.addEventListener('click', (e) => {
    e.stopPropagation();
  });

  // Click anywhere outside the menu closes it
  document.addEventListener('click', () => {
    nav.classList.remove('is-open');
    navToggle.setAttribute('aria-expanded', 'false');
  });
}

//Search Button Function
const searchBtn = document.getElementById('searchBarBtn')
const searchContent = document.getElementById('searchSection')

if(searchBtn && searchContent){

    searchBtn.addEventListener('click',(e)=>{
        e.stopPropagation();
        const openSearchBar = searchContent.classList.toggle('openSearchBar');
        searchBtn.setAttribute('aria-expanded', String(openSearchBar));
    })

    searchContent.addEventListener('click', (e) => {
        e.stopPropagation();
    });

    document.addEventListener('click',()=>{
        searchContent.classList.remove('openSearchBar');
        searchBtn.setAttribute('aria-expanded','false');
    })
}
    
