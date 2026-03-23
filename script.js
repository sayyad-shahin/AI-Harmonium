// Select all keys
const keys = document.querySelectorAll(".key");

// Click event
keys.forEach(key => {
    key.addEventListener("click", () => {
        const note = key.getAttribute("data-note");
        playSound(note);
        animateKey(key);
    });
});

// Play sound function
function playSound(note) {
    const audio = new Audio("sounds/" + note + ".mp3");
    audio.currentTime = 0; // restart sound
    audio.play();
}

// Animation effect
function animateKey(key) {
    key.style.background = "#a8d8ff";

    setTimeout(() => {
        key.style.background = "white";
    }, 150);
}

// Keyboard support
document.addEventListener("keydown", (e) => {

    switch(e.key.toLowerCase()) {
        case "a":
            playSound("sa");
            animateKey(keys[0]);
            break;

        case "s":
            playSound("re");
            animateKey(keys[1]);
            break;

        case "d":
            playSound("ga");
            animateKey(keys[2]);
            break;

        case "f":
            playSound("ma");
            animateKey(keys[3]);
            break;

        case "g":
            playSound("pa");
            animateKey(keys[4]);
            break;

        case "h":
            playSound("dha");
            animateKey(keys[5]);
            break;

        case "j":
            playSound("ni");
            animateKey(keys[6]);
            break;
    }

});