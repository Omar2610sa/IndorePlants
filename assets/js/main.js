// Scroll To top
const toggleBtn = document.querySelector("#toggleBtn")
const navMenu = document.querySelector("#nav-menu")
const navLink = document.querySelectorAll(".nav-link")

toggleBtn.addEventListener("click", () => {
    navMenu.classList.toggle("left-0")
    navMenu.classList.toggle("left-[-100%]");
    toggleBtn.classList.toggle('ri-close-large-line')
})

navLink.forEach(link => {
    link.addEventListener("click", () => {
        navMenu.classList.toggle("left-0")
        navMenu.classList.toggle("left-[-100%]");
        toggleBtn.classList.toggle('ri-close-large-line')
    })
})


// Customer swipper
const swiper = new Swiper('.swiper', {
    // Optional parameters
    speed: 400,
    spaceBetween: 30,
    autoplay: {
        delay: 3000,
        disableOnInteraction: false
    },

    // If we need pagination
    pagination: {
        el: '.swiper-pagination',
        clickable: true
    },
    grabCursor: true,
    breakpoints: {
        640: {
            slidesPerView: 1,
        },
        768: {
            slidesPerView: 2,
        },
        1024: {
            slidesPerView: 3,
        }
    }

});


// Scroll to top 
const scrollTop = document.querySelector("#scrollTop")
console.log(scrollTop)
window.addEventListener("scroll", () => {
    if (window.scrollY > 300) {
        scrollTop.classList.remove("-bottom-20")
        scrollTop.classList.add("bottom-4")
    } else {
        scrollTop.classList.add("-bottom-20")
        scrollTop.classList.remove("bottom-4")
    }
})

scrollTop.addEventListener("click", () => {
    window.scrollTo({ top: 0, behavior: "smooth" })
})

// Active Nav Link on Scroll
const sections = document.querySelectorAll('section[id]');
const navLinks = document.querySelectorAll('.nav-link');

window.addEventListener('scroll', () => {
    let current = '';

    sections.forEach(section => {
        const sectionTop = section.offsetTop;

        if (window.scrollY >= (sectionTop - 200)) {
            current = section.getAttribute('id');
        }
    });

    navLinks.forEach(link => {
        link.classList.remove('active');

        if (link.getAttribute('href') === `#${current}`) {
            link.classList.add('active');
        }
    });
});


navLinks.forEach(link => {
    link.addEventListener('click', function () {
        navLinks.forEach(nav => nav.classList.remove('active'));
        this.classList.add('active');
    });
});

// ScrollReveal Animation
const sr = ScrollReveal({
    origin: 'top',
    distance: '60px',
    duration: 1500,
    delay: 300,
});

sr.reveal('.home__data , .about-data , .popular_top , .review_top , .review_Swiper , .footer_icon , .footer_content, .footer_copyright')
sr.reveal('.home__image', { delay: 500 })
sr.reveal('.services__card , .popular-card', {interval:100})
sr.reveal('.about_leaf', { delay: 1000 , origin:"right"})
sr.reveal('.review_leaf , .foral_leaf', { delay: 1000 , origin:"left"})
sr.reveal(' .about_item_1_content , .about_item_2_img', { origin:"right"})
sr.reveal(' .about_item_2_content , .about_item_1_img', { origin:"left"})