
const world = document.getElementById("world");
const begin = document.getElementById("begin");
const replay = document.getElementById("replay");
const musicToggle = document.getElementById("musicToggle");
const musicLabel = document.getElementById("musicLabel");
const spotifyWrap = document.getElementById("spotifyWrap");

const sceneCaption = document.getElementById("sceneCaption");
const letter = document.getElementById("letter");

let sequenceTimers = [];

function clearSequence() {
    sequenceTimers.forEach(clearTimeout);
    sequenceTimers = [];
}

function later(fn, ms) {
    sequenceTimers.push(setTimeout(fn, ms));
}

function setCaption(message) {
    sceneCaption.textContent = message;
}

function startStory() {
    clearSequence();

    // Reset every animation state before replaying.
    world.classList.remove(
        "started",
        "walking",
        "stopped",
        "front-view",
        "sad",
        "gifting",
        "happy",
        "hugging",
        "reveal-letter"
    );

    setCaption("Some things are better when they're shared.");

    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });

    // Start the scene.
    world.classList.add("started");

    // 1. They walk together, viewed from behind.
    later(() => {
        world.classList.add("walking");
        setCaption("A little walk on a cold winter night...");
    }, 900);

    // 2. They stop beneath the streetlight.
    later(() => {
        world.classList.remove("walking");
        world.classList.add("stopped");
        setCaption("Let's stay here for a little while.");
    }, 3900);

    // 3. The camera turns toward them.
    later(() => {
        world.classList.add("front-view");
        setCaption("And suddenly, everything feels a little quieter.");
    }, 5000);

    // 4. She looks a little sad and cold.
    later(() => {
        world.classList.add("sad");
        setCaption("Someone seems a little cold...");
    }, 6100);

    // 5. He decides to give her his sweater.
    later(() => {
        world.classList.add("gifting");
        setCaption("Here. I want you to have this. ♡");
    }, 7500);

    // 6. She puts on the sweater and becomes happy.
    later(() => {
        world.classList.add("happy");
        world.classList.remove("sad");
        setCaption("There. Now you don't have to be cold. ♡");
    }, 11200);

    // 7. She jumps into his arms and they hug.
    later(() => {
        world.classList.add("hugging");
        setCaption("Some hugs feel warmer than any sweater.");
    }, 12400);

    // 8. Reveal the letter.
    later(() => {
        world.classList.add("reveal-letter");

        letter.scrollIntoView({
            behavior: "smooth",
            block: "start"
        });
    }, 15000);
}

// Start and replay buttons.
begin.addEventListener("click", startStory);
replay.addEventListener("click", startStory);

// Music player toggle.
musicToggle.addEventListener("click", () => {
    const open = !spotifyWrap.classList.contains("visible");

    spotifyWrap.classList.toggle("visible", open);
    spotifyWrap.setAttribute("aria-hidden", String(!open));

    musicLabel.textContent = open
        ? "Hide music player"
        : "Play Heather";
});

// SNOWFALL ANIMATION

const canvas = document.getElementById("snow");
const ctx = canvas.getContext("2d");

let flakes = [];
let width = 0;
let height = 0;
let dpr = 1;

function resize() {
    dpr = Math.min(window.devicePixelRatio || 1, 2);

    width = window.innerWidth;
    height = window.innerHeight;

    canvas.width = width * dpr;
    canvas.height = height * dpr;

    canvas.style.width = width + "px";
    canvas.style.height = height + "px";

    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

    const count = Math.min(170, Math.floor(width / 5));

    flakes = Array.from({ length: count }, () => ({
        x: Math.random() * width,
        y: Math.random() * height,
        r: Math.random() * 2.1 + .35,
        s: Math.random() * .65 + .2,
        drift: (Math.random() - .5) * .45,
        alpha: Math.random() * .55 + .2
    }));
}

function snowfall() {
    ctx.clearRect(0, 0, width, height);

    for (const f of flakes) {
        ctx.beginPath();
        ctx.arc(f.x, f.y, f.r, 0, Math.PI * 2);

        ctx.fillStyle = `rgba(245,246,250,${f.alpha})`;
        ctx.fill();

        f.y += f.s;
        f.x += f.drift + Math.sin(f.y * .008) * .18;

        if (f.y > height + 5) {
            f.y = -5;
            f.x = Math.random() * width;
        }

        if (f.x > width + 5) f.x = -5;
        if (f.x < -5) f.x = width + 5;
    }

    requestAnimationFrame(snowfall);
}

window.addEventListener("resize", resize, { passive: true });

resize();
snowfall();
