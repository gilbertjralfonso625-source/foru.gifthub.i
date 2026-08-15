/* ==========================================
   MONTHSARY V2 SETTINGS
   ========================================== */

const monthsaryMonth = 11; // 1 = January, 8 = August
const monthsaryDay = 16;

// Change this name:
const yourName = "GILBERT ALFONSO";


/* DATE UNLOCK */

const unlockBtn = document.getElementById("unlockBtn");

if (unlockBtn) {
  unlockBtn.addEventListener("click", () => {

    const month = Number(document.getElementById("month").value);
    const day = Number(document.getElementById("day").value);
    const error = document.getElementById("error");

    if (month === monthsaryMonth && day === monthsaryDay) {

      localStorage.setItem("monthsaryUnlocked", "true");

      window.location.href = "page2.html";

    } else {

      error.textContent =
        "Almost... try our special date again, love ♡";

    }
  });
}


/* MUSIC BUTTON */

const musicBtn = document.getElementById("musicBtn");

if (musicBtn) {

  const music = document.getElementById("bgMusic");

  if (music) {

    musicBtn.addEventListener("click", async () => {

      if (music.paused) {

        try {
          await music.play();
          musicBtn.textContent = "❚❚";
        } catch (e) {
          alert("Add your MP3 file as assets/our-song.mp3 first.");
        }

      } else {

        music.pause();
        musicBtn.textContent = "♫";

      }

    });

  }
}


/* FLOWER BLOOM */

function bloomFlowers() {

  for (let i = 0; i < 25; i++) {

    const petal = document.createElement("div");

    petal.className = "petal";

    petal.textContent =
      ["🌸", "🌷", "💗", "✨"][Math.floor(Math.random() * 4)];

    petal.style.setProperty(
      "--x",
      (Math.random() * 600 - 300) + "px"
    );

    petal.style.setProperty(
      "--y",
      (Math.random() * -600 - 100) + "px"
    );

    document.body.appendChild(petal);

    setTimeout(() => petal.remove(), 3200);
  }
}


/* ENVELOPE ANIMATION */

function openEnvelope() {

  const paper = document.querySelector(".letter-paper");

  if (!paper) return;

  paper.animate(
    [
      { transform: "rotate(-.5deg) scale(1)" },
      { transform: "rotate(1deg) scale(1.03)" },
      { transform: "rotate(-.5deg) scale(1)" }
    ],
    {
      duration: 700,
      easing: "ease-in-out"
    }
  );
}


/* CREATE SMALL FLOATING HEARTS */

setInterval(() => {

  const heart = document.createElement("div");

  heart.textContent =
    ["♡", "♥", "💕", "💗"][Math.floor(Math.random() * 4)];

  heart.style.position = "fixed";
  heart.style.left = Math.random() * 100 + "vw";
  heart.style.bottom = "-30px";
  heart.style.fontSize = (12 + Math.random() * 20) + "px";
  heart.style.opacity = ".65";
  heart.style.zIndex = "1";
  heart.style.pointerEvents = "none";

  document.body.appendChild(heart);

  const animation = heart.animate(
    [
      {
        transform: "translateY(0)",
        opacity: 0
      },
      {
        transform:
          "translateY(-110vh) translateX(" +
          (Math.random() * 160 - 80) +
          "px)",
        opacity: .7
      },
      {
        transform:
          "translateY(-120vh)",
        opacity: 0
      }
    ],
    {
      duration: 6500 + Math.random() * 3000,
      easing: "linear"
    }
  );

  animation.onfinish = () => heart.remove();

}, 1200);
