// Initialize Lenis Smooth Scroll
const lenis = new Lenis();

// Sync ScrollTrigger with Lenis
lenis.on('scroll', ScrollTrigger.update);

gsap.ticker.add((time) => {
    lenis.raf(time * 1000);
});

gsap.ticker.lagSmoothing(0);

// Register GSAP Plugins
gsap.registerPlugin(ScrollTrigger);

// Supabase Configuration
const SUPABASE_URL = 'https://yeluzuphrbptxhlgpugx.supabase.co';
const SUPABASE_KEY = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6InllbHV6dXBocmJwdHhobGdwdWd4Iiwicm9sZSI6ImFub24iLCJpYXQiOjE3NzE4MzkyMjQsImV4cCI6MjA4NzQxNTIyNH0.QByaeSt41Z-xiiQOkQ327O5Mh36vJVtun0IO9T9WkHo';
const INVITATION_ID = 'aris-anis';
let _supabase;

try {
    _supabase = supabase.createClient(SUPABASE_URL, SUPABASE_KEY);
} catch (e) {
    console.error("Supabase failed to initialize:", e);
}


// Idle Wave Animations — use CSS keyframes to avoid GSAP parallax conflict
function initIdleAnimations() {
    const floralIds = [
        "layer-side", "layer-side-left",
        "layer-flower", "layer-flower-2",
        "layer-flower-3", "layer-flower-4",
        "layer-flower-5", "layer-flower-6",
        "layer-couple", "layer-couple-2",
        "layer-couple-3", "layer-couple-4",
        "layer-extra-1", "layer-extra-2",
        "layer-extra-3", "layer-extra-4",
        "layer-side-bottom", "layer-side-bottom-left",
        "layer-bottom"
    ];

    // Stagger class addition slightly for organic feel
    floralIds.forEach((id, i) => {
        setTimeout(() => {
            const el = document.getElementById(id);
            if (el) el.classList.add("floating");
        }, i * 80);
    });
}

function initParallax() {
    const tl = gsap.timeline({
        scrollTrigger: {
            trigger: ".hero",
            start: "top top",
            end: "bottom top",
            scrub: true
        }
    });

    tl.to("#layer-side", { y: "-15%", x: "5%", ease: "none" }, 0)
        .to("#layer-side-left", { y: "-15%", x: "-5%", ease: "none" }, 0)
        .to("#layer-flower", { y: "-10%", x: "-3%", scale: 1.05, ease: "none" }, 0)
        .to("#layer-flower-3", { y: "-14%", x: "-6%", scale: 1.08, ease: "none" }, 0)
        .to("#layer-flower-2", { y: "-12%", x: "3%", scale: 1.05, ease: "none" }, 0)
        .to("#layer-flower-4", { y: "-16%", x: "5%", scale: 1.1, ease: "none" }, 0)
        .to("#layer-couple", { y: "-5%", scale: 1.02, ease: "none" }, 0)
        .to("#layer-couple-2", { y: "-8%", x: "2%", scale: 1.04, ease: "none" }, 0)
        .to("#layer-side-bottom", { y: "-10%", x: "4%", ease: "none" }, 0)
        .to("#layer-side-bottom-left", { y: "-10%", x: "-4%", ease: "none" }, 0)
        .to("#layer-extra-1", { y: "-15%", x: "-5%", ease: "none" }, 0)
        .to("#layer-extra-2", { y: "-15%", x: "5%", ease: "none" }, 0)
        .to("#layer-extra-3", { y: "-12%", x: "-3%", ease: "none" }, 0)
        .to("#layer-extra-4", { y: "-12%", x: "3%", ease: "none" }, 0)
        .to("#layer-bottom", { y: "-8%", ease: "none" }, 0)
        .to(".hero-content", { y: "40%", opacity: 0, scale: 0.95, ease: "none" }, 0);
}

// Entrance Animations
function initScrollAnimations() {
    // 1. Text Reveal for Hero
    const heroTl = gsap.timeline({
        defaults: { ease: "power4.out" },
        onComplete: initIdleAnimations // start waves AFTER entrance finishes
    });

    heroTl.fromTo(".reveal-text",
        { y: 50, opacity: 0 },
        { y: 0, opacity: 1, duration: 1.5, stagger: 0.2 }
    );

    // 2. FLORAL LAYER SEQUENCE (As requested: Layer 1 then Layer 2)
    // Layer 1 Group (Base Frame)
    const layer1 = ["#layer-bottom", "#layer-side-left", "#layer-side", "#layer-side-bottom", "#layer-side-bottom-left"];
    heroTl.fromTo(layer1,
        { scale: 0.8, opacity: 0, y: 30 },
        { scale: 1, opacity: 1, y: 0, duration: 1.2, stagger: 0.15 },
        "-=0.8" // Faster start after text
    );

    // Layer 2 Group (Full Bouquet Cluster)
    const layer2 = [
        "#layer-flower", "#layer-flower-2",
        "#layer-flower-3", "#layer-flower-4",
        "#layer-flower-5", "#layer-flower-6",
        "#layer-couple", "#layer-couple-2",
        "#layer-couple-3", "#layer-couple-4",
        "#layer-extra-1", "#layer-extra-2",
        "#layer-extra-3", "#layer-extra-4"
    ];
    heroTl.fromTo(layer2,
        { scale: 0.4, opacity: 0, filter: "blur(15px)", rotation: -10 },
        { scale: 1, opacity: 1, filter: "blur(0px)", rotation: 0, duration: 1.4, stagger: 0.12 },
        "-=0.8"
    );

    // General Scroll Entrance Animations
    gsap.utils.toArray(".animate-up").forEach(el => {
        gsap.to(el, {
            scrollTrigger: {
                trigger: el,
                start: "top 90%",
                toggleActions: "play none none reverse"
            },
            y: 0,
            opacity: 1,
            duration: 1,
            ease: "power2.out"
        });
    });

    // Left Entrance
    gsap.utils.toArray(".animate-left").forEach(el => {
        gsap.to(el, {
            scrollTrigger: {
                trigger: el,
                start: "top 90%",
                toggleActions: "play none none reverse"
            },
            x: 0,
            opacity: 1,
            duration: 1.2,
            ease: "power2.out"
        });
    });

    // Right Entrance
    gsap.utils.toArray(".animate-right").forEach(el => {
        gsap.to(el, {
            scrollTrigger: {
                trigger: el,
                start: "top 90%",
                toggleActions: "play none none reverse"
            },
            x: 0,
            opacity: 1,
            duration: 1.2,
            ease: "power2.out"
        });
    });

    // Scale Entrance
    gsap.utils.toArray(".animate-scale").forEach(el => {
        gsap.to(el, {
            scrollTrigger: {
                trigger: el,
                start: "top 90%",
                toggleActions: "play none none reverse"
            },
            scale: 1,
            opacity: 1,
            duration: 1,
            stagger: 0.1,
            ease: "power2.out"
        });
    });
}

// Guestbook Logic with Supabase
function initGuestbook() {
    const form = document.getElementById('guestbook-form');
    if (!form) return;
    const submitBtn = form.querySelector('button');

    form.addEventListener('submit', async (e) => {
        e.preventDefault();
        const name = document.getElementById('name').value;
        const presence = document.getElementById('presence').value;
        const message = document.getElementById('message').value;

        if (name && presence && message) {
            const fullMessage = `[${presence}] ${message}`;

            if (_supabase) {
                const originalText = submitBtn.textContent;
                submitBtn.disabled = true;
                submitBtn.textContent = 'Mengirim...';

                const { error } = await _supabase
                    .from('guest_wishes')
                    .insert([{
                        name: name,
                        message: fullMessage,
                        invitation_id: INVITATION_ID
                    }]);

                if (error) {
                    alert('Gagal mengirim ucapan: ' + error.message);
                    console.error('Database Error:', error);
                } else {
                    appendWish(name, fullMessage, true);
                    form.reset();
                    submitBtn.textContent = 'Terkirim!';
                    submitBtn.style.backgroundColor = '#28a745';
                    setTimeout(() => {
                        submitBtn.textContent = originalText;
                        submitBtn.style.backgroundColor = '';
                    }, 3000);
                }
                submitBtn.disabled = false;
            }
        } else {
            alert('Mohon lengkapi semua data, termasuk kehadiran.');
        }
    });

    loadWishes();
}

async function loadWishes() {
    if (!_supabase) return;

    try {
        const { data, error } = await _supabase
            .from('guest_wishes')
            .select('*')
            .eq('invitation_id', INVITATION_ID)
            .order('created_at', { ascending: false });

        if (error) throw error;

        const wishesList = document.getElementById('wishes-list');
        if (wishesList) {
            wishesList.innerHTML = '';
            if (data) {
                data.forEach(wish => appendWish(wish.name, wish.message));
            }
        }
    } catch (e) {
        console.error("Error loading wishes:", e);
    }
}

function appendWish(name, fullMessage, animate = false) {
    const wishesList = document.getElementById('wishes-list');
    if (!wishesList) return;

    const div = document.createElement('div');
    div.className = 'wish-card';

    // Extract status if matches [Status] Message pattern
    let displayMessage = fullMessage;
    let statusLabel = '';
    let statusColor = '#666';

    if (fullMessage.startsWith('[Hadir]')) {
        statusLabel = 'Hadir';
        statusColor = '#2ed573';
        displayMessage = fullMessage.replace('[Hadir]', '').trim();
    } else if (fullMessage.startsWith('[Berhalangan]')) {
        statusLabel = 'Berhalangan';
        statusColor = '#ff4757';
        displayMessage = fullMessage.replace('[Berhalangan]', '').trim();
    }

    div.innerHTML = `
        <div style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 5px;">
            <h4 style="margin: 0;">${name}</h4>
            ${statusLabel ? `<span style="font-size: 0.75rem; padding: 4px 10px; border-radius: 20px; background: ${statusColor}22; color: ${statusColor}; font-weight: 600;">${statusLabel}</span>` : ''}
        </div>
        <p style="margin: 0; opacity: 0.8; font-size: 0.95rem;">${displayMessage}</p>
    `;

    if (animate) {
        wishesList.prepend(div);
        gsap.from(div, { scale: 0.8, opacity: 0, duration: 0.5, ease: 'back.out' });
    } else {
        wishesList.appendChild(div);
    }
}

// Music Control
function initMusic() {
    const musicBtn = document.getElementById('music-btn');
    const bgMusic = document.getElementById('bg-music');
    if (!musicBtn || !bgMusic) return;

    let isPlaying = false;
    musicBtn.addEventListener('click', () => {
        if (isPlaying) {
            bgMusic.pause();
            musicBtn.classList.remove('playing');
        } else {
            bgMusic.play().catch(() => { });
            musicBtn.classList.add('playing');
        }
        isPlaying = !isPlaying;
    });
}

// Splash Screen Logic
function initSplashScreen() {
    // Lock scrolling initially
    document.body.classList.add('is-locked');

    // Menganimasi Splash Content agar terlihat keren pas baru loading (Muncul fade in dan membesar perlahan)
    gsap.from(".splash-content", {
        y: 30,
        opacity: 0,
        scale: 0.95,
        duration: 1,
        ease: "back.out(1.5)"
    });

    // Parse URL parameter e.g: ?to=Bapak+Budi
    const urlParams = new URLSearchParams(window.location.search);
    const targetName = urlParams.get('to');
    const nameEl = document.getElementById('guest-name');

    if (targetName && nameEl) {
        nameEl.textContent = targetName;
        document.title = `Undangan Pernikahan - ${targetName}`;

        // Add a subtle entrance animation for the name
        gsap.from(nameEl, {
            duration: 1.5,
            delay: 0.5,
            opacity: 0,
            y: 20,
            filter: "blur(10px)",
            ease: "power2.out"
        });
    } else if (nameEl) {
        nameEl.textContent = "Tamu Undangan";
    }

    const openBtn = document.getElementById('open-invitation');
    const splashScreen = document.getElementById('splash-screen');
    const musicBtn = document.getElementById('music-btn');

    if (openBtn && splashScreen) {
        openBtn.addEventListener('click', () => {
            // Play music via existing button click event to trigger everything properly
            if (musicBtn && !musicBtn.classList.contains('playing')) {
                musicBtn.click();
            }

            // Animate Splash Screen going UP
            gsap.to(splashScreen, {
                y: "-100%",
                duration: 1.2,
                ease: "power4.inOut",
                onComplete: () => {
                    splashScreen.style.display = 'none'; // Remove from flow
                    document.body.classList.remove('is-locked'); // Unlock scrolling

                    // START HERO ENTRANCE ANIMATIONS NOW:
                    initScrollAnimations();
                }
            });
        });
    }
}

// Initialize Everything
window.addEventListener('load', () => {
    initParallax();
    initGuestbook();
    initMusic();
    initSplashScreen(); // Handles when to call initScrollAnimations()

    ScrollTrigger.refresh();
});

// Copy to Clipboard
window.copyValue = function (value, btn) {
    const originalText = btn.textContent;
    navigator.clipboard.writeText(value).then(() => {
        btn.textContent = 'Tersalin!';
        btn.style.background = '#28a745';
        setTimeout(() => {
            btn.textContent = originalText;
            btn.style.background = '';
        }, 2000);
    }).catch(err => {
        console.error('Failed to copy: ', err);
    });
};
