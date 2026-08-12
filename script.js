/* =========================================
   WANIYA'S BIRTHDAY WEBSITE
   Wahab ❤️
========================================= */


/* =========================================
   ELEMENTS
========================================= */

const openBtn =
    document.getElementById("openBtn");

const intro =
    document.getElementById("intro");

const mainContent =
    document.getElementById("mainContent");

const typedMessage =
    document.getElementById("typedMessage");

const musicMainBtn =
    document.getElementById("musicMainBtn");

const musicMainIcon =
    document.getElementById("musicMainIcon");

const musicCard =
    document.querySelector(".music-card");

const finalBtn =
    document.getElementById("finalBtn");

const surpriseOverlay =
    document.getElementById("surpriseOverlay");

const closeSurprise =
    document.getElementById("closeSurprise");


/* =========================================
   LOVE MESSAGE
========================================= */

const loveMessage = `
Waniya,

Today is not just another day on the calendar.

Today is the day the world was blessed with someone
who would eventually become so incredibly special to me. ❤️

I don't know if words will ever be enough to explain
what you mean to me, but I still want to try.

You have this beautiful way of making ordinary moments
feel special.

Sometimes it's your smile.

Sometimes it's the smallest thing you say.

And sometimes it's simply knowing that you are there.

I hope you always remember that you are worthy of
every beautiful thing life has to offer. 💙

On your birthday, I don't just wish you happiness.

I wish you a life filled with reasons to smile,
dreams that come true, peaceful nights,
exciting days, and people who love you exactly
the way you deserve to be loved.

And if I'm lucky enough to remain a part
of your story, I promise I'll treasure
every little moment we get.

I may not have a thousand pictures of us yet...

but I have something more important.

A thousand little dreams about the memories
we haven't made yet. 🥹❤️

Happy Birthday, my beautiful Waniya.

May this year be as wonderful
as the person you are.

With all my heart,

Wahab ❤️
`;


/* =========================================
   AUDIO ENGINE
========================================= */

let audioContext = null;
let masterGain = null;
let musicPlaying = false;

let melodyTimer = null;
let melodyStep = 0;


/*
    This creates a soft original melody.

    No MP3.
    No external song.
    No copyright music.

    The browser creates the sound itself.
*/


function initializeAudio() {

    if (audioContext) {
        return;
    }

    const AudioContext =
        window.AudioContext ||
        window.webkitAudioContext;

    if (!AudioContext) {
        console.log(
            "Web Audio API is not supported."
        );

        return;
    }

    audioContext =
        new AudioContext();

    masterGain =
        audioContext.createGain();

    masterGain.gain.value = 0.055;

    masterGain.connect(
        audioContext.destination
    );
}


/* =========================================
   MUSICAL NOTES
========================================= */

const melody = [
    261.63,
    329.63,
    392.00,
    329.63,

    293.66,
    349.23,
    440.00,
    349.23,

    261.63,
    329.63,
    392.00,
    493.88,

    440.00,
    392.00,
    329.63,
    293.66
];


function playNote(
    frequency,
    duration = 1.3
) {

    if (!audioContext || !masterGain) {
        return;
    }

    const now =
        audioContext.currentTime;

    const oscillator =
        audioContext.createOscillator();

    const gain =
        audioContext.createGain();

    oscillator.type = "sine";

    oscillator.frequency.setValueAtTime(
        frequency,
        now
    );

    gain.gain.setValueAtTime(
        0,
        now
    );

    gain.gain.linearRampToValueAtTime(
        0.45,
        now + 0.08
    );

    gain.gain.exponentialRampToValueAtTime(
        0.001,
        now + duration
    );

    oscillator.connect(gain);
    gain.connect(masterGain);

    oscillator.start(now);

    oscillator.stop(
        now + duration + 0.1
    );
}


/* =========================================
   BASS / CHORD
========================================= */

function playSoftChord(root) {

    if (!audioContext || !masterGain) {
        return;
    }

    playNote(root, 2.5);

    setTimeout(() => {
        playNote(root * 1.25, 2.2);
    }, 80);

    setTimeout(() => {
        playNote(root * 1.5, 2);
    }, 160);
}


/* =========================================
   START MELODY
========================================= */

function startMelody() {

    if (!audioContext) {
        initializeAudio();
    }

    if (!audioContext) {
        return;
    }

    if (audioContext.state === "suspended") {
        audioContext.resume();
    }

    if (musicPlaying) {
        return;
    }

    musicPlaying = true;

    musicCard.classList.add("playing");

    musicMainIcon.textContent = "❚❚";

    melodyStep = 0;

    playMelodyStep();

}


/* =========================================
   MELODY LOOP
========================================= */

function playMelodyStep() {

    if (!musicPlaying) {
        return;
    }

    const frequency =
        melody[melodyStep];

    playNote(
        frequency,
        1.4
    );

    if (melodyStep % 4 === 0) {

        const root =
            frequency / 2;

        playSoftChord(root);

    }

    melodyStep++;

    if (
        melodyStep >=
        melody.length
    ) {
        melodyStep = 0;
    }

    melodyTimer =
        setTimeout(
            playMelodyStep,
            700
        );
}


/* =========================================
   STOP MELODY
========================================= */

function stopMelody() {

    musicPlaying = false;

    clearTimeout(
        melodyTimer
    );

    musicCard.classList.remove(
        "playing"
    );

    musicMainIcon.textContent = "▶";

}


/* =========================================
   MUSIC BUTTON
========================================= */

musicMainBtn.addEventListener(
    "click",
    () => {

        if (musicPlaying) {

            stopMelody();

        } else {

            startMelody();

        }

    }
);


/* =========================================
   OPEN SURPRISE
========================================= */

openBtn.addEventListener(
    "click",
    () => {

        /*
            Starting audio here is intentional.

            Mobile browsers normally allow
            audio when it is triggered by
            a real user interaction.
        */

        initializeAudio();

        if (audioContext) {
            audioContext.resume();
        }

        startMelody();


        intro.style.transition =
            "opacity 1s ease, transform 1s ease";

        intro.style.opacity = "0";

        intro.style.transform =
            "scale(1.08)";


        setTimeout(
            () => {

                intro.style.display =
                    "none";

                mainContent.classList.remove(
                    "hidden"
                );

                window.scrollTo(
                    0,
                    0
                );

                startBirthdayAnimations();

                setTimeout(
                    typeMessage,
                    1000
                );

            },
            1000
        );

    }
);


/* =========================================
   TYPEWRITER
========================================= */

function typeMessage() {

    let index = 0;

    typedMessage.innerHTML = "";

    function typeCharacter() {

        if (
            index >=
            loveMessage.length
        ) {
            return;
        }

        const character =
            loveMessage[index];

        if (
            character === "\n"
        ) {

            typedMessage.innerHTML +=
                "<br>";

        } else {

            typedMessage.innerHTML +=
                character;

        }

        index++;

        let speed = 17;

        if (
            character === "." ||
            character === ","
        ) {
            speed = 100;
        }

        if (
            character === "\n"
        ) {
            speed = 180;
        }

        setTimeout(
            typeCharacter,
            speed
        );
    }

    typeCharacter();
}


/* =========================================
   BIRTHDAY ANIMATIONS
========================================= */

function startBirthdayAnimations() {

    createBalloons();

    createPetals();

    createHearts();

    createSparkles();


    setInterval(
        createSingleHeart,
        1300
    );

    setInterval(
        createSinglePetal,
        750
    );

    setInterval(
        createSingleBalloon,
        3000
    );

}


/* =========================================
   BALLOONS
========================================= */

function createBalloons() {

    for (
        let i = 0;
        i < 16;
        i++
    ) {

        setTimeout(
            createSingleBalloon,
            i * 350
        );

    }

}


function createSingleBalloon() {

    const balloon =
        document.createElement(
            "div"
        );

    balloon.className =
        "balloon";


    const colors = [
        "#ff4d8b",
        "#ff315f",
        "#4db8ff",
        "#5ed7ff",
        "#b76cff",
        "#ff82ad"
    ];


    const color =
        colors[
            Math.floor(
                Math.random() *
                colors.length
            )
        ];


    balloon.style.background =
        `
        radial-gradient(
            circle at 30% 25%,
            rgba(255,255,255,.65),
            ${color} 25%,
            ${color}
        )
        `;


    balloon.style.color =
        color;


    balloon.style.left =
        Math.random() * 100 +
        "vw";


    balloon.style.setProperty(
        "--drift",
        (
            Math.random() * 200 -
            100
        ) + "px"
    );


    const duration =
        8 +
        Math.random() * 7;


    balloon.style.animationDuration =
        duration + "s";


    document
        .getElementById(
            "balloonsContainer"
        )
        .appendChild(balloon);


    setTimeout(
        () => balloon.remove(),
        duration * 1000 + 1000
    );

}


/* =========================================
   ROSE PETALS
========================================= */

function createPetals() {

    for (
        let i = 0;
        i < 30;
        i++
    ) {

        setTimeout(
            createSinglePetal,
            i * 220
        );

    }

}


function createSinglePetal() {

    const petal =
        document.createElement(
            "div"
        );

    petal.className =
        "rose-petal";


    const petals = [
        "🌹",
        "🌸",
        "🌺",
        "❤️"
    ];


    petal.textContent =
        petals[
            Math.floor(
                Math.random() *
                petals.length
            )
        ];


    petal.style.left =
        Math.random() * 100 +
        "vw";


    petal.style.fontSize =
        12 +
        Math.random() * 18 +
        "px";


    petal.style.setProperty(
        "--drift",
        (
            Math.random() * 300 -
            150
        ) + "px"
    );


    const duration =
        5 +
        Math.random() * 6;


    petal.style.animationDuration =
        duration + "s";


    document
        .getElementById(
            "petalsContainer"
        )
        .appendChild(petal);


    setTimeout(
        () => petal.remove(),
        duration * 1000 + 1000
    );

}


/* =========================================
   HEARTS
========================================= */

function createHearts() {

    for (
        let i = 0;
        i < 25;
        i++
    ) {

        setTimeout(
            createSingleHeart,
            i * 250
        );

    }

}


function createSingleHeart() {

    const heart =
        document.createElement(
            "div"
        );

    heart.className =
        "floating-heart";


    const heartTypes = [
        "❤️",
        "💗",
        "💖",
        "💙",
        "💕",
        "♡"
    ];


    heart.textContent =
        heartTypes[
            Math.floor(
                Math.random() *
                heartTypes.length
            )
        ];


    heart.style.left =
        Math.random() * 100 +
        "vw";


    heart.style.fontSize =
        10 +
        Math.random() * 22 +
        "px";


    heart.style.setProperty(
        "--drift",
        (
            Math.random() * 250 -
            125
        ) + "px"
    );


    const duration =
        5 +
        Math.random() * 6;


    heart.style.animationDuration =
        duration + "s";


    document
        .getElementById(
            "heartsContainer"
        )
        .appendChild(heart);


    setTimeout(
        () => heart.remove(),
        duration * 1000 + 1000
    );

}


/* =========================================
   SPARKLES
========================================= */

function createSparkles() {

    const container =
        document.getElementById(
            "sparklesContainer"
        );


    for (
        let i = 0;
        i < 40;
        i++
    ) {

        const sparkle =
            document.createElement(
                "div"
            );


        sparkle.textContent =
            "✦";


        sparkle.style.position =
            "fixed";


        sparkle.style.left =
            Math.random() * 100 +
            "vw";


        sparkle.style.top =
            Math.random() * 100 +
            "vh";


        sparkle.style.color =
            Math.random() > .5
                ? "#ff75a8"
                : "#66c8ff";


        sparkle.style.fontSize =
            5 +
            Math.random() * 12 +
            "px";


        sparkle.style.opacity =
            Math.random();


        sparkle.style.pointerEvents =
            "none";


        sparkle.style.animation =
            `
            sparkleAnimation
            ${2 + Math.random() * 4}s
            ease-in-out infinite
            `;


        sparkle.style.animationDelay =
            Math.random() * 3 +
            "s";


        container.appendChild(
            sparkle
        );

    }

}


/* =========================================
   SCROLL REVEAL
========================================= */

const revealObserver =
    new IntersectionObserver(
        (entries) => {

            entries.forEach(
                entry => {

                    if (
                        entry.isIntersecting
                    ) {

                        entry.target
                            .classList
                            .add(
                                "visible"
                            );

                    }

                }
            );

        },
        {
            threshold: 0.12
        }
    );


document
    .querySelectorAll(".reveal")
    .forEach(
        element => {

            revealObserver.observe(
                element
            );

        }
    );


/* =========================================
   FINAL SURPRISE
========================================= */

finalBtn.addEventListener(
    "click",
    () => {

        surpriseOverlay
            .classList
            .add("show");


        createMassiveSurprise();

    }
);


/* =========================================
   CLOSE SURPRISE
========================================= */

closeSurprise.addEventListener(
    "click",
    () => {

        surpriseOverlay
            .classList
            .remove("show");

    }
);


surpriseOverlay.addEventListener(
    "click",
    event => {

        if (
            event.target ===
            surpriseOverlay
        ) {

            surpriseOverlay
                .classList
                .remove("show");

        }

    }
);


/* =========================================
   FINAL ANIMATION
========================================= */

function createMassiveSurprise() {

    for (
        let i = 0;
        i < 35;
        i++
    ) {

        setTimeout(
            createSingleHeart,
            i * 70
        );

    }


    for (
        let i = 0;
        i < 35;
        i++
    ) {

        setTimeout(
            createSinglePetal,
            i * 80
        );

    }


    for (
        let i = 0;
        i < 15;
        i++
    ) {

        setTimeout(
            createSingleBalloon,
            i * 130
        );

    }

}


/* =========================================
   EXTRA CSS ANIMATION
========================================= */

const extraStyle =
    document.createElement(
        "style"
    );


extraStyle.textContent = `

@keyframes sparkleAnimation {

    0%,100% {
        transform:
            scale(.5)
            rotate(0deg);

        opacity: .15;
    }

    50% {
        transform:
            scale(1.4)
            rotate(180deg);

        opacity: 1;
    }

}

`;


document.head.appendChild(
    extraStyle
);