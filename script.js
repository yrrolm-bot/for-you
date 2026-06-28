const yesBtn = document.getElementById("yesBtn");
const noBtn = document.getElementById("noBtn");
const question = document.getElementById("question");
const picture = document.getElementById("picture");
const bgm = document.getElementById("bgm");

let stage = 0;

// YES BUTTON
yesBtn.addEventListener("click", () => {

    if (stage === 0) {
        question.innerHTML = "Are you sure? 🥺";
        stage++;
    }

    else if (stage === 1) {
        question.innerHTML = "Like... really sure? 🤭";
        stage++;
    }

    else if (stage === 2) {
        question.innerHTML = "Promise you're not just misclicking? 👀";
        yesBtn.innerHTML = "💖 Open my heart";
        yesBtn.classList.add("heartbeat");
        stage++;
    }

    else {

        question.innerHTML = "Opening my heart... 💖";

        yesBtn.style.display = "none";
        noBtn.style.display = "none";

        bgm.play();

        setTimeout(() => {

            question.innerHTML = `
            <span style="font-size:40px;">💖</span><br><br>

            I've been wanting to tell you something...<br><br>

            <span style="font-size:38px;color:#ff4f8b;">
            I like you. ❤️
            </span>

            <br><br>

            Thank you for opening my heart. 🥹
            `;

            picture.style.display = "flex";

            setTimeout(() => {
                picture.classList.add("show");
            }, 100);

        }, 1500);

    }

});

// NO BUTTON
noBtn.addEventListener("mouseover", () => {

    noBtn.style.position = "absolute";

    noBtn.style.left =
        Math.random() * (window.innerWidth - 120) + "px";

    noBtn.style.top =
        Math.random() * (window.innerHeight - 60) + "px";

});