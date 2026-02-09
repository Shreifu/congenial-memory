/* NO BUTTON RUNS AWAY */
const noBtn = document.getElementById("noBtn");
noBtn.addEventListener("mouseover", () => {
    noBtn.style.position = "absolute";
    noBtn.style.left = Math.random() * 80 + "vw";
    noBtn.style.top = Math.random() * 80 + "vh";
});

/* HEART CURSOR TRAIL */
document.addEventListener("mousemove", (e) => {
    const heart = document.createElement("span");
    heart.innerHTML = "💗";
    heart.style.position = "fixed";
    heart.style.left = e.clientX + "px";
    heart.style.top = e.clientY + "px";
    heart.style.pointerEvents = "none";
    heart.style.animation = "fadeHeart 1s forwards";
    document.body.appendChild(heart);

    setTimeout(() => heart.remove(), 1000);
});

/* HEART BURST ON CLICK */
document.addEventListener("click", (e) => {
    for (let i = 0; i < 6; i++) {
        const heart = document.createElement("div");
        heart.innerHTML = "💖";
        heart.style.position = "fixed";
        heart.style.left = e.clientX + "px";
        heart.style.top = e.clientY + "px";
        heart.style.fontSize = "20px";
        heart.style.animation = "fadeHeart 1s forwards";
        document.body.appendChild(heart);
        setTimeout(() => heart.remove(), 1000);
    }
});

/* TYPE LOVE LETTER */
const message =
"Saniya,\n\nEvery smile of yours feels like home.\nEvery moment with you feels like magic.\nThis isn’t just a question...\nIt’s my heart choosing you.\n\nForever starts here ❤️";

let i = 0;
function typeLetter() {
    if (i < message.length) {
        document.getElementById("loveLetter").innerHTML +=
            message[i] === "\n" ? "<br>" : message[i];
        i++;
        setTimeout(typeLetter, 50);
    }
}
setTimeout(typeLetter, 1500);

/* YES BUTTON → RING */
document.getElementById("yesBtn").addEventListener("click", () => {
    document.getElementById("ringOverlay").classList.add("show");

    for (let i = 0; i < 40; i++) {
        const emoji = document.createElement("div");
        emoji.innerHTML = Math.random() > 0.5 ? "💖" : "🎉";
        emoji.style.position = "fixed";
        emoji.style.left = Math.random() * 100 + "vw";
        emoji.style.top = "-20px";
        emoji.style.fontSize = "24px";
        emoji.style.animation = "fall 3s linear forwards";
        document.body.appendChild(emoji);
        setTimeout(() => emoji.remove(), 3000);
    }
});
