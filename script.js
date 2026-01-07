/*function login() {
   
    window.location.replace("clubs.html");
  
}*/
// 1. THIS IS WHERE YOU INSERT YOUR DATA
const clubData = [
    { 
        name: "TEDx GPREC", 
        images: [
            "https://tse4.mm.bing.net/th/id/OIP.9GRzq8CPDMu1_Gn0uCYnawHaEK?pid=Api&P=0&h=180", 
            "https://tse3.mm.bing.net/th/id/OIP.u_KVV4l2Br9Kl38YconM6AHaEK?pid=Api&P=0&h=180", 
            "https://your-link-here.com/ted3.jpg"
        ] 
    },
    { 
        name: "Code Club", 
        images: [
            "https://tse1.mm.bing.net/th/id/OIP.yhM-MSoI39LhX1G9RDjSyQHaEo?pid=Api&P=0&h=180", 
            "https://tse1.mm.bing.net/th/id/OIP.18XhFsyZMfSkIz59FZhleAHaFj?pid=Api&P=0&h=180", 
            "https://your-link-here.com/code3.jpg"
        ] 
    },
    { 
        name: "Innovation Cell", 
        images: ["https://tse1.mm.bing.net/th/id/OIP.ZsmLXodqjcMUEcaEbc1jWAHaEK?pid=Api&P=0&h=180", "https://tse2.mm.bing.net/th/id/OIP.L6kfo-oapvH1I9TMvPa1pwHaEK?pid=Api&P=0&h=180", "link3"] 
    },
    { name: "Club 4 Name", images: ["https://tse3.mm.bing.net/th/id/OIP.c7owKklnwWhoiYLMpE1YEQHaEK?pid=Api&P=0&h=180", "https://tse2.mm.bing.net/th/id/OIP.SCBaGMwedyU_-zgdFTT83gHaEK?pid=Api&P=0&h=180", "link3"] },
    { name: "Club 5 Name", images: ["https://tse3.mm.bing.net/th/id/OIP._WxCg3jWsBKgE4XQWS3DBgHaEK?pid=Api&P=0&h=180", "https://tse1.mm.bing.net/th/id/OIP.4Gi0OrQRAa0GTlY5otVXLwHaEK?pid=Api&P=0&h=180", "link3"] },
    { name: "Club 6 Name", images: ["https://tse2.mm.bing.net/th/id/OIP.3Ft5cVVwFK4N3X17hSHQsgHaEK?pid=Api&P=0&h=180", "https://tse3.mm.bing.net/th/id/OIP.3ybll6iE9QR9bh3E7HU1PAHaEK?pid=Api&P=0&h=180", "link3"] },
    { name: "Club 7 Name", images: ["https://tse3.mm.bing.net/th/id/OIP.Jxzs4pPs4hWhWwBO4Jm7vQHaE7?pid=Api&P=0&h=180", "https://tse2.mm.bing.net/th/id/OIP.QPwKcdTRCVtFkaHb8rZ3cgHaE7?pid=Api&P=0&h=180", "link3"] },
    { name: "Club 8 Name", images: ["https://tse2.mm.bing.net/th/id/OIP.hWcNfKJIUFPcv4jnpLAFfQHaE7?pid=Api&P=0&h=180", "https://tse2.mm.bing.net/th/id/OIP.V0cI-Bo5sVDGQWSc61xfQQHaEo?pid=Api&P=0&h=180", "link3"] },
    { name: "Club 9 Name", images: ["https://tse3.mm.bing.net/th/id/OIP.h934iBBS6UF6jwyIVysxVgHaEK?pid=Api&P=0&h=180", "https://tse3.mm.bing.net/th/id/OIP.CFz4wFxX1ZvQi1W2gFE9CAHaFU?pid=Api&P=0&h=180", "link3"] },
    { name: "Club 10 Name", images: ["https://tse3.mm.bing.net/th/id/OIP._WxCg3jWsBKgE4XQWS3DBgHaEK?pid=Api&P=0&h=180", "https://tse2.mm.bing.net/th/id/OIP.L6kfo-oapvH1I9TMvPa1pwHaEK?pid=Api&P=0&h=180", "link3"] }
];

// 2. THE NAVIGATION FUNCTION
function clubpage(clubId) {
    const clubUrls = {
        1: "ted.html",
        2: "ted2.html",
        3: "ted3.html",
        4: "ted4.html",
        5: "ted5.html",
        6: "ted6.html",
        7: "ted7.html",
        8: "ted8.html",
        9: "ted9.html",
        10: "ted10.html"
    };
    window.location.href = clubUrls[clubId] || `details.html?id=${clubId}`;
}

// 3. THE LOOP (Put this inside your window.onload or at the bottom of the body)
window.addEventListener('DOMContentLoaded', () => {
    const grid = document.querySelector('.club-grid');
    const cardTemplate = grid.innerHTML;
    grid.innerHTML = ""; 

    clubData.forEach((club, index) => {
        let i = index + 1; // This gives us 1, 2, 3...
        let newCard = cardTemplate;

        // Replace Name
        newCard = newCard.replace("Club 1: The Innovators", club.name);
        
        // Replace Click Function
        newCard = newCard.replace("clubpage()", `clubpage(${i})`);

        // Replace Images (Using the exact strings from your HTML)
        newCard = newCard.replace("https://via.placeholder.com/300x150/800000/D4AF37?text=Event+1", club.images[0]);
        newCard = newCard.replace("https://via.placeholder.com/300x150/D4AF37/800000?text=Event+2", club.images[1]);
        newCard = newCard.replace("https://via.placeholder.com/300x150/444/fff?text=Event+3", club.images[2]);

        grid.innerHTML += newCard;
    });
    initCarousels();
});
// Add this at the very bottom of your script.js

// 1. Search Logic
function filterClubs() {
    const input = document.getElementById('clubSearch').value.toLowerCase();
    const cards = document.querySelectorAll('.club-card');

    cards.forEach(card => {
        const clubName = card.querySelector('h3').innerText.toLowerCase();
        card.style.display = clubName.includes(input) ? "block" : "none";
    });
}

// 2. Carousel Indicator & Slide Sync
window.addEventListener('DOMContentLoaded', () => {
    const grid = document.querySelector('.club-grid');
    const cardTemplate = grid.querySelector('.club-card').outerHTML;
    grid.innerHTML = ""; 

    clubData.forEach((club, index) => {
        let i = index + 1;
        let newCardElem = document.createElement('div');
        newCardElem.innerHTML = cardTemplate.trim();
        let card = newCardElem.firstChild;

        // Update Text & Links
        card.querySelector('h3').innerText = club.name;
        card.querySelector('.club-link').setAttribute('onclick', `clubpage(${i})`);

        // Update Images
        const imgs = card.querySelectorAll('.carousel img');
        imgs[0].src = club.images[0];
        imgs[1].src = club.images[1];
        imgs[2].src = club.images[2];

        grid.appendChild(card);
        setupAdvancedCarousel(card); // Initialize logic for this specific card
    });
});

function setupAdvancedCarousel(card) {
    const track = card.querySelector(".carousel");
    const slides = Array.from(track.querySelectorAll("img"));
    const indicatorContainer = card.querySelector(".indicators");
    
    let currentIndex = 0;
    let isPaused = false;
    let startX = 0;
    let currentTranslate = 0;
    let prevTranslate = 0;
    let isDragging = false;

    // 1. Create Dots
    slides.forEach((_, i) => {
        const dot = document.createElement("span");
        dot.classList.add("dot");
        if (i === 0) dot.classList.add("active");
        dot.addEventListener("click", () => goToSlide(i));
        indicatorContainer.appendChild(dot);
    });

    const dots = indicatorContainer.querySelectorAll(".dot");

    function updateDots() {
        dots.forEach((dot, i) => {
            dot.classList.toggle("active", i === currentIndex);
        });
    }

    function goToSlide(index) {
        currentIndex = index;
        currentTranslate = -currentIndex * 100;
        prevTranslate = currentTranslate;
        track.style.transition = "transform 0.5s ease-out";
        track.style.transform = `translateX(${currentTranslate}%)`;
        updateDots();
    }

    // 2. Auto Slide Logic
    let autoSlideInterval = setInterval(() => {
        if (!isPaused) {
            currentIndex = (currentIndex + 1) % slides.length;
            goToSlide(currentIndex);
        }
    }, 3000 + Math.random() * 1000);

    // 3. Pause on Hover
    card.addEventListener("mouseenter", () => isPaused = true);
    card.addEventListener("mouseleave", () => isPaused = false);

    // 4. Drag & Swipe Logic
    track.addEventListener("mousedown", dragStart);
    track.addEventListener("touchstart", dragStart);
    track.addEventListener("mousemove", dragAction);
    track.addEventListener("touchmove", dragAction);
    track.addEventListener("mouseup", dragEnd);
    track.addEventListener("mouseleave", dragEnd);
    track.addEventListener("touchend", dragEnd);

    function dragStart(e) {
        isPaused = true;
        isDragging = true;
        startX = e.type.includes('mouse') ? e.pageX : e.touches[0].clientX;
        track.style.transition = "none";
    }

    function dragAction(e) {
        if (!isDragging) return;
        const currentX = e.type.includes('mouse') ? e.pageX : e.touches[0].clientX;
        const diff = ((currentX - startX) / card.offsetWidth) * 100;
        track.style.transform = `translateX(${prevTranslate + diff}%)`;
    }

    function dragEnd(e) {
        if (!isDragging) return;
        isDragging = false;
        const endX = e.type.includes('mouse') ? e.pageX : e.changedTouches[0].clientX;
        const diff = endX - startX;

        if (diff < -50 && currentIndex < slides.length - 1) currentIndex++;
        else if (diff > 50 && currentIndex > 0) currentIndex--;

        goToSlide(currentIndex);
    }
}



