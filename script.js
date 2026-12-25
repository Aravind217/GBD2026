// ========== EDIT THIS: everything personal is here ==========
const CONFIG = {
  nickname: "Sunshine",
  from: "Yours lovingly, Mr. Aravind ❤️",
  quiz: [ // "correct" counts from 0 (0 = first answer)
    { q: "What's the most iconic moment of us being miles apart?", a: ["Our Movie Date", "Fighting Always", "Butchering Sleep cycle"], correct: 0,
      oops: "I think this is not" },
    { q: "Once we finally meet in person, what is the chef's special on the menu I've been threatening you with?", a: ["Kothu Parotta", "Fried Frog Legs", "Chicken 65"], correct: 1,
      oops: "hehe NO" },
    { q: "Whos the yapper", a: ["Him", "Nobody", "Gangges, obviously"], correct: 2,
      oops: "You know you are lying" }
  ],
  gifts: [ // photo: "" shows the emoji. Or use a file name like "gift1.jpg"
    { icon: "🎀", photo: "iem.png", tease: "Got you these IEMs because you actually care about music, not just playing it in the background. I wanted you to hear your favorite songs properly. Put them on and enjoy it." },
    { icon: "✨", photo: "sb.png", tease: "Bought you soap flower Boquete. These soap flowers last about 2 to 3 years. I figured by the time they're gone, we won't have to do long distance anymore—we'll just be married. " },
    { icon: "🍰", photo: "ch.png", tease: "Can't really call it a birthday without chocolate, right? I got you a chocolate bouquet, it's just running a little late. Good news—now you officially get a 2-day birthday" }
  ],

letter: [
  "Happy birthday to the person who never made me feel insecure. ❤️",
  "I truly cherish each and every second of us being together. 🥰",
  "I love how we can talk about literally anything and never run out of things to say. ❤️",
  "I love how healthy we are together and how naturally everything comes to us. 🫶🏻",
  "Sometimes I just wish I could hold you in my arms and have you right next to me. 🥺",
  "I'm really glad it's you, and I'd choose you all over again. ❤️",
  "Happy Birthday my love. 🎂😘"
]
  };
// ============================================================

const $ = id => document.getElementById(id);
const song = $("song"), music = $("music");

function show(id) {
  document.querySelectorAll("section").forEach(s => s.hidden = s.id !== id);
  scrollTo(0, 0);
}
function boom() {
  if (window.confetti) confetti({ particleCount: 160, spread: 90, origin: { y: 0.6 }, disableForReducedMotion: true });
}

$("hello").textContent = `For you, ${CONFIG.nickname}`;

// 1. Envelope (music must start from a tap)
$("envelope").onclick = () => {
  $("envelope").classList.add("open");
  song.play().then(() => music.hidden = false).catch(() => {}); // no MP3 = no button
  setTimeout(() => show("s2"), 800);
};
music.onclick = () => {
  if (song.paused) song.play(); else song.pause();
  music.textContent = song.paused ? "Play music" : "Pause music";
};

// 2. Runaway button: dodges 5 times, then gives in
const claim = $("claim");
const MAX_DODGES = 5;
let dodges = 0, lastDodge = 0;
function dodge() {
  const x = Math.min(110, innerWidth * 0.25);
  const spots = [[x, 90], [-x, -40], [x, -60], [-x, 100], [0, 140]];
  claim.style.transform = `translate(${spots[dodges][0]}px, ${spots[dodges][1]}px)`;
  $("taunt").textContent = ["Too slow!", "Nope, not there.", "Still trying?", "You really want it, huh?", "Okay, okay. One more try."][dodges];
  dodges++;
  lastDodge = Date.now();
}
claim.onpointerenter = e => { if (e.pointerType === "mouse" && dodges < MAX_DODGES) dodge(); };
claim.onclick = () => {
  if (dodges < MAX_DODGES) return dodge();
  if (Date.now() - lastDodge < 300) return;
  show("s3");
  ask(0);
};

// 3. Quiz
function ask(i) {
  const item = CONFIG.quiz[i];
  $("count").textContent = `Question ${i + 1} of ${CONFIG.quiz.length}`;
  $("question").textContent = item.q;
  $("reaction").textContent = "";
  $("answers").replaceChildren(...item.a.map((text, n) => {
    const b = document.createElement("button");
    b.textContent = text;
    b.onclick = () => {
      if (n !== item.correct) {
        b.classList.add("wrong");
        $("reaction").textContent = item.oops;
        return;
      }
      $("answers").querySelectorAll("button").forEach(x => x.disabled = true);
      $("reaction").textContent = "Correct! ♥";
      setTimeout(() => i + 1 < CONFIG.quiz.length ? ask(i + 1) : show("s4"), 900);
    };
    return b;
  }));
}

// 4. Gifts
let opened = 0;
CONFIG.gifts.forEach((g, i) => {
  const box = document.createElement("button");
  box.className = "gift";
  box.textContent = "🎁";
  box.setAttribute("aria-label", `Unwrap gift ${i + 1}`);
  box.onclick = () => {
    if (box.classList.contains("open")) return;
    box.classList.add("open");
    box.removeAttribute("aria-label");
    const visual = document.createElement(g.photo ? "img" : "b");
    if (g.photo) { visual.src = g.photo; visual.alt = ""; } else visual.textContent = g.icon;
    box.replaceChildren(visual, g.tease);
    if (++opened === CONFIG.gifts.length) $("toLetter").hidden = false;
  };
  $("gifts").append(box);
});

// 5. Letter
$("toLetter").onclick = () => {
  show("s5");
  $("letterTitle").textContent = `Dear ${CONFIG.nickname},`;
  $("letterBody").replaceChildren(...CONFIG.letter.map(t => {
    const p = document.createElement("p");
    p.textContent = t;
    return p;
  }));
  $("sign").textContent = CONFIG.from;
  setTimeout(boom, 1500);
};

// Floating hearts
setInterval(() => {
  const h = document.createElement("span");
  h.textContent = "♥";
  h.style.left = Math.random() * 95 + "vw";
  h.style.fontSize = 12 + Math.random() * 18 + "px";
  h.style.animationDuration = 7 + Math.random() * 6 + "s";
  h.onanimationend = () => h.remove();
  $("hearts").append(h);
}, 900);
