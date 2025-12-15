document.addEventListener("DOMContentLoaded", () => {
    const gridContainer = document.getElementById("gridContainer");

    if (!gridContainer) return;

    const frontImageURL = "./assets/image-gallery/logo/";
    const backImageURL = "./assets/image-gallery/promo/";

    for (let i = 0; i < 16; i++) {
        const flipContainer = document.createElement("div");
        flipContainer.className = "flip-container";

        const flipper = document.createElement("div");
        flipper.className = "flipper";

        const front = document.createElement("div");
        front.className = "front";
        front.innerHTML = `<img src="${frontImageURL}${i}.jpg" alt="Front">`;

        const back = document.createElement("div");
        back.className = "back";
        back.innerHTML = `<img src="${backImageURL}${i % 15}.jpg" alt="Back">`;

        flipper.appendChild(front);
        flipper.appendChild(back);
        flipContainer.appendChild(flipper);
        gridContainer.appendChild(flipContainer);

        // Animate flipping every 3–5 seconds randomly
        setInterval(() => {
            flipContainer.classList.toggle("flipped");
        }, 3000 + Math.random() * 2000);
    }
});
