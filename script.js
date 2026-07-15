/* ==========================================================================
   DYNAMIC COMPONENT DATA (READY-TO-USE)
   ========================================================================== */

// 📝 أسبابك الـ 22 باللغة الإنجليزية جاهزة بالملي!
const reasons = [
    "Because your beauty is breathtaking, both inside and out.",
    "Because you are my mirror—we are so beautifully alike in everything we do.",
    "Because you have the most charming, lovely, and capturing personality.",
    "Because your heart is pure, white, and completely free of malice.",
    "Because you are incredibly friendly, warm, and welcoming to everyone.",
    "Because you are, and will always be, my number one supporter in this life.",
    "Because even when the whole world doubts me, you still believe in my dreams.",
    "Because your gentle smile has the magical power to wash away my hardest days.",
    "Because you are the directive and the sole purpose that makes my heart beat.",
    "Because you bring the green fields back to my barren earth, just like EVE.",
    "Because you understand my silent thoughts before I even speak them aloud.",
    "Because being around you makes me want to become the best version of myself.",
    "Because you love me for exactly who I am, with all my flaws and gears.",
    "Because your laughter is my favorite symphony in the entire universe.",
    "Because holding your hand makes me feel safe, grounded, and endlessly loved.",
    "Because you have this beautiful, nurturing soul that heals my deepest worries.",
    "Because you are my peaceful sanctuary in the middle of this chaotic world.",
    "Because your kindness is a rare treasure, and I am so lucky to have found it.",
    "Because you make the simplest, ordinary moments feel like absolute magic.",
    "Because you are my true home, no matter where we are in the world.",
    "Because you are the sweetest blessing I have ever been gifted with.",
    "Because you love me with a depth that makes me look forward to forever."
];

// 📅 التايملاين الحقيقي متوثق بالتواريخ والمواقف بتاعتكم بالملي
const timelineEvents = [
    {
        time: "December 19",
        title: "The First Time My Eyes Found You",
        desc: "A random winter day that secretly changed the course of my entire life. The very first time I ever saw you."
    },
    {
        time: "December 27",
        title: "The Spark of Our First Words",
        desc: "Our first day talking. The exact moment my world started making sense, and the spark that lit up my entire universe."
    },
    {
        time: "January 18",
        title: "Our First Real Meeting",
        desc: "The beautiful day we finally met in person. Looking into your eyes and realizing that holding your hand is all I ever want."
    },
    {
        time: "Every Single Day",
        title: "All Our Moments Are Masterpieces",
        desc: "Every single day and memory we share is uniquely special. I cherish every laugh, every word, and every sweet moment we create together."
    }
];

// 💬 كروت الهمس (Mini Whisper Messages) بالإنجليزي الفخم
const miniMessages = [
    "No matter where the journey takes us, my heart will always point back to you.",
    "You are the only version of 'perfect' I have ever truly believed in.",
    "Your laugh is my absolute favorite sanctuary in this chaotic world.",
    "No matter how many days pass, you will always remain my first, last, and dearest thought."
];

/* ==========================================================================
   APP INITIALIZATION & CONTROLLERS
   ========================================================================== */

document.addEventListener("DOMContentLoaded", () => {
    initApp();
});

function initApp() {
    createFloatingHearts();
    setupUnlockLogic();
    setupAudioPlayer();
    setupLetterAnimation();
    populateDashboard();
    setupLightbox();
}

// 1. FLOATING HEARTS ANIMATION BACKGROUND
function createFloatingHearts() {
    const container = document.getElementById("hearts-container");
    if (!container) return;

    setInterval(() => {
        const heart = document.createElement("div");
        heart.classList.add("heart-particle");
        heart.innerHTML = "♥";
        heart.style.left = Math.random() * 100 + "vw";
        heart.style.animationDuration = Math.random() * 3 + 6 + "s"; // 6s to 9s
        heart.style.fontSize = Math.random() * 15 + 12 + "px"; // 12px to 27px
        container.appendChild(heart);

        setTimeout(() => {
            heart.remove();
        }, 9000);
    }, 450);
}

// 2. UNLOCK SCREEN VALIDATION
function setupUnlockLogic() {
    const submitBtn = document.getElementById("unlock-submit-btn");
    const input = document.getElementById("unlock-input");
    const errorMsg = document.getElementById("unlock-error");

    const submitAction = () => {
        const value = input.value.trim().toLowerCase();
        if (value === "matmoty") {
            errorMsg.classList.remove("visible");
            triggerUnlockSequence();
        } else {
            errorMsg.classList.add("visible");
            const card = document.querySelector(".unlock-card");
            card.style.transform = "translateX(10px)";
            setTimeout(() => card.style.transform = "translateX(-10px)", 100);
            setTimeout(() => card.style.transform = "translateX(5px)", 200);
            setTimeout(() => card.style.transform = "translateX(0)", 300);
        }
    };

    submitBtn.addEventListener("click", submitAction);
    input.addEventListener("keypress", (e) => {
        if (e.key === "Enter") submitAction();
    });
}

function triggerUnlockSequence() {
    switchScreen("screen-unlock", "screen-loading");
    document.getElementById("music-control").style.display = "block";
    setTimeout(() => {
        switchScreen("screen-loading", "screen-welcome");
    }, 2500);
}

// 3. BACKGROUND MUSIC CONTROLLER (With Double-Trigger and Promise Fixes)
let isPlayingPromise = false; // لمنع تداخل عمليات التشغيل والإيقاف المؤقت

function setupAudioPlayer() {
    const audio = document.getElementById("bg-music");
    const toggleBtn = document.getElementById("music-toggle-btn");
    const musicText = toggleBtn.querySelector(".music-text");

    if (!audio || !toggleBtn) return;

    toggleBtn.addEventListener("click", (e) => {
        e.stopPropagation(); // منع انتشار الحدث (بمنع النقرة المزدوجة التلقائية)
        
        if (isPlayingPromise) return; // تجاهل النقرات المتتالية السريعة جداً

        if (audio.paused) {
            isPlayingPromise = true;
            audio.play()
                .then(() => {
                    isPlayingPromise = false;
                    toggleBtn.classList.add("playing");
                    musicText.innerText = "Playing";
                    console.log("Audio started successfully.");
                })
                .catch(error => {
                    isPlayingPromise = false;
                    console.error("Audio playback failed:", error);
                });
        } else {
            audio.pause();
            toggleBtn.classList.remove("playing");
            musicText.innerText = "Play Music";
            console.log("Audio paused.");
        }
    });
}

// 4. THE INTERACTIVE ENVELOPE OPENER
function setupLetterAnimation() {
    const envelope = document.getElementById("interactive-envelope");
    const hint = document.getElementById("envelope-hint");
    const nextBtn = document.getElementById("btn-envelope-next");

    envelope.addEventListener("click", () => {
        if (!envelope.classList.contains("open")) {
            envelope.classList.add("open");
            hint.style.opacity = "0";
            
            setTimeout(() => {
                nextBtn.style.display = "inline-block";
                nextBtn.style.animation = "pulse 2s infinite";
            }, 1500);
        }
    });

    document.getElementById("btn-open-welcome").addEventListener("click", () => {
        switchScreen("screen-welcome", "screen-envelope");
    });

    nextBtn.addEventListener("click", () => {
        switchScreen("screen-envelope", "screen-dashboard");
        window.scrollTo({ top: 0, behavior: 'smooth' });
    });
}

// 5. POPULATE MAIN DASHBOARD CONTENT (GALLERY, REASONS, TIMELINE, WHISPERS)
function populateDashboard() {
    // A. Generate Photos (photo01.jpeg - photo10.jpeg)
    const gallery = document.getElementById("photo-gallery");
    for (let i = 1; i <= 10; i++) {
        const itemNumber = i.toString().padStart(2, '0');
        const item = document.createElement("div");
        item.classList.add("gallery-item");
        
        const img = document.createElement("img");
        img.src = `photos/photo${itemNumber}.jpeg`;
        img.alt = `Malouka Memory ${itemNumber}`;
        img.loading = "lazy";
        
        img.onerror = () => {
            img.src = `data:image/svg+xml;utf8,<svg xmlns="http://www.w3.org/2000/svg" width="100" height="100" viewBox="0 0 100 100" style="background:%23232329;"><text fill="%23ff7597" font-family="sans-serif" font-size="12" x="50%" y="50%" dominant-baseline="middle" text-anchor="middle">Photo ${itemNumber}</text></svg>`;
        };

        item.appendChild(img);
        gallery.appendChild(item);
    }

    // B. Generate 22 Reasons Cards (Updated to use 22 length dynamically)
    const reasonsContainer = document.getElementById("reasons-container");
    reasons.forEach((reasonText, idx) => {
        const card = document.createElement("div");
        card.classList.add("reason-card");
        
        const num = document.createElement("div");
        num.classList.add("reason-number");
        num.innerText = `#${idx + 1}`;
        
        const label = document.createElement("div");
        label.classList.add("reason-title");
        label.innerText = "Tap to read";

        card.appendChild(num);
        card.appendChild(label);

        card.addEventListener("click", () => {
            if (!card.classList.contains("revealed")) {
                card.classList.add("revealed");
                card.innerHTML = `
                    <div class="reason-number">#${idx + 1}</div>
                    <p style="font-size:0.8rem; line-height:1.4; color: #fff; margin-top:5px; animation: zoomIn 0.3s ease;">${reasonText}</p>
                `;
            }
        });

        reasonsContainer.appendChild(card);
    });

    // C. Generate Timeline
    const timeline = document.getElementById("timeline-container");
    timelineEvents.forEach(evt => {
        const eventEl = document.createElement("div");
        eventEl.classList.add("timeline-event");

        eventEl.innerHTML = `
            <div class="timeline-time">${evt.time}</div>
            <div class="timeline-card">
                <h4>${evt.title}</h4>
                <p>${evt.desc}</p>
            </div>
        `;
        timeline.appendChild(eventEl);
    });

    // D. Generate Mini Whisper Messages
    const whisperContainer = document.getElementById("mini-messages-container");
    miniMessages.forEach(msg => {
        const miniCard = document.createElement("div");
        miniCard.classList.add("mini-card");
        miniCard.innerHTML = `
            <p>" ${msg} "</p>
            <span class="whisper-sig">— Yours, Matmot</span>
        `;
        whisperContainer.appendChild(miniCard);
    });

    document.getElementById("btn-go-to-final").addEventListener("click", triggerGrandFinale);
}

// 6. LIGHTBOX MODULE FOR PHOTOS
function setupLightbox() {
    const lightbox = document.getElementById("gallery-lightbox");
    const lightboxImg = document.getElementById("lightbox-img");
    const closeBtn = document.getElementById("lightbox-close");

    document.getElementById("photo-gallery").addEventListener("click", (e) => {
        const img = e.target.closest(".gallery-item img");
        if (img) {
            lightbox.style.display = "block";
            lightboxImg.src = img.src;
        }
    });

    closeBtn.addEventListener("click", () => {
        lightbox.style.display = "none";
    });

    lightbox.addEventListener("click", (e) => {
        if (e.target === lightbox) lightbox.style.display = "none";
    });
}

// 7. THE GRAND FINALE (CONFETTI & HEARTS EXPLOSION + "بحبك" PAGE)
function triggerGrandFinale() {
    switchScreen("screen-dashboard", "screen-finale");
    
    const finaleScreen = document.getElementById("screen-finale");
    if (finaleScreen) {
        finaleScreen.innerHTML = `
            <div class="finale-content" style="text-align: center; animation: zoomIn 1s ease; position: relative; z-index: 10;">
                <h1 style="font-size: 5.5rem; color: #ff2e93; text-shadow: 0 0 30px rgba(255, 46, 147, 0.6); margin-bottom: 20px; font-family: 'Amiri', serif; font-weight: bold;">بحبك</h1>
                <p style="font-size: 1.5rem; color: #ff7597; font-style: italic; letter-spacing: 2px; animation: pulse 2s infinite;">your home</p>
            </div>
            <div id="finale-hearts-burst" style="position: absolute; top:0; left:0; width:100%; height:100%; pointer-events: none; overflow:hidden;"></div>
        `;
    }

    const audio = document.getElementById("bg-music");
    const toggleBtn = document.getElementById("music-toggle-btn");
    const musicText = toggleBtn ? toggleBtn.querySelector(".music-text") : null;

    if (audio && audio.paused) {
        audio.play()
            .then(() => {
                if (toggleBtn && musicText) {
                    toggleBtn.classList.add("playing");
                    musicText.innerText = "Playing";
                }
            })
            .catch(e => console.log("Auto play prevented or failed:", e));
    }

    const burstContainer = document.getElementById("finale-hearts-burst");
    if (burstContainer) {
        for (let i = 0; i < 40; i++) {
            setTimeout(() => {
                const heart = document.createElement("div");
                heart.classList.add("heart-particle");
                heart.innerHTML = "❤️";
                heart.style.left = Math.random() * 100 + "vw";
                heart.style.top = "105vh";
                heart.style.fontSize = Math.random() * 25 + 20 + "px";
                heart.style.animation = `floatUp ${Math.random() * 3 + 4}s linear forwards`;
                burstContainer.appendChild(heart);
            }, i * 150);
        }
    }

    const end = Date.now() + (6 * 1000);
    (function frame() {
        confetti({
            particleCount: 3,
            angle: 60,
            spread: 60,
            origin: { x: 0, y: 0.8 },
            colors: ['#ff7597', '#ff2e93', '#ffffff']
        });
        confetti({
            particleCount: 3,
            angle: 120,
            spread: 60,
            origin: { x: 1, y: 0.8 },
            colors: ['#ff7597', '#ff2e93', '#ffffff']
        });

        if (Date.now() < end) {
            requestAnimationFrame(frame);
        }
    }());
}

function switchScreen(fromId, toId) {
    const fromScreen = document.getElementById(fromId);
    const toScreen = document.getElementById(toId);

    fromScreen.style.opacity = "0";
    fromScreen.style.transform = "scale(0.98)";

    setTimeout(() => {
        fromScreen.classList.remove("active");
        toScreen.classList.add("active");
        
        setTimeout(() => {
            toScreen.style.opacity = "1";
            toScreen.style.transform = "scale(1)";
        }, 50);
    }, 600);
}