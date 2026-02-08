/* Countdown */
const birthday = new Date("2026-02-09 00:00:00").getTime();
// ⚠️ CHANGE DATE TO HER BIRTHDAY

const timer = setInterval(() => {
  const now = new Date().getTime();
  const diff = birthday - now;

  if (diff < 0) {
    document.getElementById("countdown").innerHTML = "It's Your Day 💙";
    clearInterval(timer);
    return;
  }

  const d = Math.floor(diff / (1000 * 60 * 60 * 24));
  const h = Math.floor((diff % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
  const m = Math.floor((diff % (1000 * 60 * 60)) / (1000 * 60));

  document.getElementById(
    "countdown"
  ).innerHTML = `${d} Days ${h} Hours ${m} Min`;
}, 1000);

/* Music */
document.getElementById("startBtn").onclick = () => {
  document.getElementById("music").play();
  window.scrollTo({
    top: window.innerHeight,
    behavior: "smooth",
  });
};

/* Floating Hearts */
setInterval(() => {
  const heart = document.createElement("div");
  heart.innerHTML = "💙";

  heart.style.position = "fixed";
  heart.style.left = Math.random() * 100 + "vw";
  heart.style.bottom = "0";
  heart.style.fontSize = "20px";
  heart.style.animation = "float 6s linear";

  document.body.appendChild(heart);

  setTimeout(() => heart.remove(), 6000);
}, 800);

/* Scroll Reveal */
window.addEventListener("scroll", () => {
  document.querySelectorAll(".reveal").forEach((el) => {
    const top = el.getBoundingClientRect().top;
    const h = window.innerHeight;

    if (top < h - 100) {
      el.classList.add("active");
    }
  });
});
/* Quiz Unlock */

let unlocked = false;

function checkAnswer(ans) {
  const msg = document.getElementById("quizMsg");

  if (ans === "right") {
    msg.innerHTML = "Correct 💙 Welcome My Love";

    setTimeout(() => {
      document.getElementById("quizBox").style.display = "none";
      document.getElementById("mainContent").classList.remove("locked");
      unlocked = true;
    }, 1200);
  } else {
    msg.innerHTML = "Nooo 😜 Try Again";
  }
}

/* Secret Unlock */

let taps = 0;

function unlockSecret() {
  taps++;

  if (taps >= 3) {
    document.getElementById("secretText").innerHTML =
      "No matter what happens in life, I will always choose you. You are my forever. ❤️ – Sudhar";
  }
}
/* WhatsApp Chat Animation */

function startChat() {
  const box = document.getElementById("chatBox");

  const messages = box.querySelectorAll(".msg");

  // Reset
  messages.forEach((m) => (m.style.opacity = 0));

  let i = 0;

  function showMsg() {
    if (i < messages.length) {
      messages[i].style.opacity = 1;
      box.scrollTop = box.scrollHeight;
      i++;

      setTimeout(showMsg, 700);
    }
  }

  showMsg();
  setTimeout(animateTicks, 1500);
}

// Auto play on scroll
window.addEventListener(
  "scroll",
  () => {
    const chat = document.querySelector(".chat-section");

    if (!chat) return;

    const pos = chat.getBoundingClientRect().top;

    if (pos < window.innerHeight - 100) {
      startChat();
    }
  },
  { once: true }
);
/* Tick Animation */

function animateTicks() {
  const ticks = document.querySelectorAll(".ticks");

  ticks.forEach((t, i) => {
    setTimeout(() => {
      t.innerHTML = "✔✔";

      setTimeout(() => {
        t.innerHTML = "✔✔";
        t.style.color = "#34B7F1"; // blue seen
      }, 1000);
    }, i * 1200);
  });
}

/* Gallery Reveal */

/* Left-Right Gallery Animation */

/* Vertical Gallery Reveal */

function animateVerticalGallery() {
  const items = document.querySelectorAll(".photo-item");

  items.forEach((item, i) => {
    const rect = item.getBoundingClientRect();

    if (rect.top < window.innerHeight - 120) {
      setTimeout(() => {
        item.classList.add("show");
      }, i * 200);
    }
  });
}

window.addEventListener("scroll", animateVerticalGallery);
window.addEventListener("load", animateVerticalGallery);
