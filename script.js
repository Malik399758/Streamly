/* =====================================================
   ELEMENTS
===================================================== */

const body = document.body;

const menuBtn = document.getElementById("menuBtn");
const sidebar = document.getElementById("sidebar");

const themeBtn = document.getElementById("themeBtn");

const searchInput = document.getElementById("searchInput");
const searchBtn = document.getElementById("searchBtn");

const mobileSearchBtn =
    document.getElementById("mobileSearchBtn");

const mobileSearchContainer =
    document.getElementById("mobileSearchContainer");

const mobileSearchInput =
    document.getElementById("mobileSearchInput");

const mobileSearchSubmit =
    document.getElementById("mobileSearchSubmit");

const categories =
    document.querySelectorAll(".category");

const videoCards =
    document.querySelectorAll(".video-card");

const videoGrid =
    document.getElementById("videoGrid");

const noResults =
    document.getElementById("noResults");

const sectionTitle =
    document.getElementById("sectionTitle");

const exploreBtn =
    document.getElementById("exploreBtn");

const videoModal =
    document.getElementById("videoModal");

const closeVideoModal =
    document.getElementById("closeVideoModal");

const videoFrame =
    document.getElementById("videoFrame");

const profileBtn =
    document.getElementById("profileBtn");

const loginModal =
    document.getElementById("loginModal");

const closeLoginModal =
    document.getElementById("closeLoginModal");

const loginForm =
    document.getElementById("loginForm");

const toast =
    document.getElementById("toast");

const toastMessage =
    document.getElementById("toastMessage");


/* =====================================================
   SIDEBAR
===================================================== */

menuBtn.addEventListener("click", () => {

    sidebar.classList.toggle("open");

});


/* =====================================================
   NAVIGATION ACTIVE STATE
===================================================== */

const navItems =
    document.querySelectorAll(".nav-item");

navItems.forEach(item => {

    item.addEventListener("click", event => {

        event.preventDefault();

        navItems.forEach(nav => {
            nav.classList.remove("active");
        });

        item.classList.add("active");

        showToast(
            `${item.querySelector("span").textContent} selected`
        );

    });

});


/* =====================================================
   DARK / LIGHT MODE
===================================================== */

function updateThemeIcon() {

    const icon =
        themeBtn.querySelector("i");

    if (body.classList.contains("dark")) {

        icon.classList.remove("fa-moon");

        icon.classList.add("fa-sun");

    } else {

        icon.classList.remove("fa-sun");

        icon.classList.add("fa-moon");

    }

}


themeBtn.addEventListener("click", () => {

    body.classList.toggle("dark");

    const isDark =
        body.classList.contains("dark");

    localStorage.setItem(
        "streamlyTheme",
        isDark ? "dark" : "light"
    );

    updateThemeIcon();

    showToast(
        isDark
            ? "Dark mode enabled"
            : "Light mode enabled"
    );

});


/* Load saved theme */

const savedTheme =
    localStorage.getItem("streamlyTheme");

if (savedTheme === "dark") {

    body.classList.add("dark");

}

updateThemeIcon();


/* =====================================================
   SEARCH
===================================================== */

function searchVideos(query) {

    query = query
        .toLowerCase()
        .trim();

    let visibleCount = 0;

    videoCards.forEach(card => {

        const title =
            card.dataset.title.toLowerCase();

        const category =
            card.dataset.category.toLowerCase();

        if (
            title.includes(query) ||
            category.includes(query)
        ) {

            card.style.display = "";

            visibleCount++;

        } else {

            card.style.display = "none";

        }

    });


    if (visibleCount === 0) {

        noResults.classList.add("show");

    } else {

        noResults.classList.remove("show");

    }


    sectionTitle.textContent =
        query
            ? `Search results for "${query}"`
            : "Recommended for you";


    if (query) {

        categories.forEach(category => {
            category.classList.remove("active");
        });

    }

}


searchBtn.addEventListener("click", () => {

    searchVideos(searchInput.value);

});


searchInput.addEventListener("keydown", event => {

    if (event.key === "Enter") {

        searchVideos(searchInput.value);

    }

});


/* =====================================================
   MOBILE SEARCH
===================================================== */

mobileSearchBtn.addEventListener("click", () => {

    mobileSearchContainer.classList.toggle("show");

    if (
        mobileSearchContainer.classList.contains("show")
    ) {

        mobileSearchInput.focus();

    }

});


mobileSearchSubmit.addEventListener("click", () => {

    searchVideos(
        mobileSearchInput.value
    );

    mobileSearchContainer.classList.remove("show");

});


mobileSearchInput.addEventListener("keydown", event => {

    if (event.key === "Enter") {

        searchVideos(
            mobileSearchInput.value
        );

        mobileSearchContainer.classList.remove("show");

    }

});


/* =====================================================
   CATEGORY FILTER
===================================================== */

categories.forEach(category => {

    category.addEventListener("click", () => {

        categories.forEach(item => {
            item.classList.remove("active");
        });

        category.classList.add("active");

        const selected =
            category.dataset.category;

        let visibleCount = 0;

        videoCards.forEach(card => {

            const cardCategory =
                card.dataset.category;

            if (
                selected === "All" ||
                cardCategory === selected
            ) {

                card.style.display = "";

                visibleCount++;

            } else {

                card.style.display = "none";

            }

        });


        if (visibleCount === 0) {

            noResults.classList.add("show");

        } else {

            noResults.classList.remove("show");

        }


        sectionTitle.textContent =
            selected === "All"
                ? "Recommended for you"
                : `${selected} Videos`;

    });

});


/* =====================================================
   VIDEO PLAYER
===================================================== */

const thumbnails =
    document.querySelectorAll(".thumbnail");

thumbnails.forEach(thumbnail => {

    thumbnail.addEventListener("click", () => {

        const videoUrl =
            thumbnail.dataset.video;

        if (!videoUrl) {

            showToast("Video unavailable");

            return;

        }

        videoFrame.src =
            `${videoUrl}?autoplay=1`;

        videoModal.classList.add("show");

        body.style.overflow = "hidden";

    });

});


/* Close video */

function closeVideo() {

    videoModal.classList.remove("show");

    videoFrame.src = "";

    body.style.overflow = "";

}


closeVideoModal.addEventListener(
    "click",
    closeVideo
);


/* Click outside video */

videoModal.addEventListener("click", event => {

    if (event.target === videoModal) {

        closeVideo();

    }

});


/* =====================================================
   LIKE BUTTONS
===================================================== */

const likeButtons =
    document.querySelectorAll(".like-btn");

likeButtons.forEach(button => {

    button.addEventListener("click", () => {

        button.classList.toggle("liked");

        const icon =
            button.querySelector("i");

        if (
            button.classList.contains("liked")
        ) {

            icon.classList.remove(
                "fa-regular"
            );

            icon.classList.add(
                "fa-solid"
            );

            showToast("Added to liked videos");

        } else {

            icon.classList.remove(
                "fa-solid"
            );

            icon.classList.add(
                "fa-regular"
            );

            showToast("Removed from liked videos");

        }

    });

});


/* =====================================================
   SUBSCRIBE
===================================================== */

const subscribeButtons =
    document.querySelectorAll(".subscribe-btn");

subscribeButtons.forEach(button => {

    button.addEventListener("click", () => {

        const subscribed =
            button.classList.toggle(
                "subscribed"
            );

        if (subscribed) {

            button.textContent =
                "Subscribed";

            showToast(
                "Successfully subscribed!"
            );

        } else {

            button.textContent =
                "Subscribe";

            showToast(
                "Unsubscribed"
            );

        }

    });

});


/* =====================================================
   PROFILE / LOGIN
===================================================== */

profileBtn.addEventListener("click", () => {

    loginModal.classList.add("show");

    body.style.overflow = "hidden";

});


closeLoginModal.addEventListener(
    "click",
    () => {

        loginModal.classList.remove("show");

        body.style.overflow = "";

    }
);


loginModal.addEventListener("click", event => {

    if (event.target === loginModal) {

        loginModal.classList.remove("show");

        body.style.overflow = "";

    }

});


/* =====================================================
   LOGIN FORM
===================================================== */

loginForm.addEventListener("submit", event => {

    event.preventDefault();

    const email =
        loginForm.querySelector(
            'input[type="email"]'
        ).value;

    if (!email) {

        showToast("Please enter your email");

        return;

    }

    loginModal.classList.remove("show");

    body.style.overflow = "";

    showToast(
        "Login successful!"
    );

    loginForm.reset();

});


/* =====================================================
   GOOGLE LOGIN
===================================================== */

const googleBtn =
    document.querySelector(".google-btn");

googleBtn.addEventListener("click", () => {

    showToast(
        "Google authentication coming soon"
    );

});


/* =====================================================
   CREATE BUTTON
===================================================== */

const createBtn =
    document.querySelector(".create-btn");

createBtn.addEventListener("click", () => {

    showToast(
        "Create Studio coming soon"
    );

});


/* =====================================================
   MICROPHONE
===================================================== */

const micBtn =
    document.querySelector(".mic-btn");

micBtn.addEventListener("click", () => {

    if (
        !("webkitSpeechRecognition" in window)
    ) {

        showToast(
            "Voice search is not supported"
        );

        return;

    }


    const recognition =
        new webkitSpeechRecognition();

    recognition.lang = "en-US";

    recognition.start();

    showToast(
        "Listening..."
    );


    recognition.onresult = event => {

        const text =
            event.results[0][0].transcript;

        searchInput.value = text;

        searchVideos(text);

    };

});


/* =====================================================
   EXPLORE BUTTON
===================================================== */

exploreBtn.addEventListener("click", () => {

    document.querySelector(
        ".content-header"
    ).scrollIntoView({
        behavior: "smooth"
    });

});


/* =====================================================
   LOAD MORE
===================================================== */

const loadMoreBtn =
    document.getElementById("loadMoreBtn");

loadMoreBtn.addEventListener("click", () => {

    showToast(
        "More videos will be loaded here"
    );

});


/* =====================================================
   MORE BUTTONS
===================================================== */

const moreButtons =
    document.querySelectorAll(".more-btn");

moreButtons.forEach(button => {

    button.addEventListener("click", event => {

        event.stopPropagation();

        showToast(
            "More options coming soon"
        );

    });

});


/* =====================================================
   TOAST
===================================================== */

let toastTimer;


function showToast(message) {

    toastMessage.textContent = message;

    toast.classList.add("show");

    clearTimeout(toastTimer);

    toastTimer =
        setTimeout(() => {

            toast.classList.remove("show");

        }, 2500);

}


/* =====================================================
   KEYBOARD SHORTCUTS
===================================================== */

document.addEventListener("keydown", event => {

    /* ESC */

    if (event.key === "Escape") {

        closeVideo();

        loginModal.classList.remove("show");

        mobileSearchContainer.classList.remove(
            "show"
        );

        body.style.overflow = "";

    }


    /* "/" = Search */

    if (
        event.key === "/" &&
        document.activeElement.tagName !== "INPUT"
    ) {

        event.preventDefault();

        if (window.innerWidth > 700) {

            searchInput.focus();

        } else {

            mobileSearchContainer.classList.add(
                "show"
            );

            mobileSearchInput.focus();

        }

    }

});


/* =====================================================
   PAGE LOAD ANIMATION
===================================================== */

window.addEventListener("load", () => {

    videoCards.forEach((card, index) => {

        card.style.animationDelay =
            `${index * 0.05}s`;

    });

});