/* =========================================================
   ✏️  EDIT ME — everything personal lives in this block
   ========================================================= */
const CONFIG = {
  candles: 5,

  letter: `My dearest Lovey,

Happy birthday, my love. Today the whole world gets to celebrate you, but I get to celebrate the thing I'm most grateful for every single day: that you're mine, and I'm yours.

I don't think you know how much light you carry. You walk into a room and it gets warmer. You laugh, and suddenly nothing feels heavy anymore. On my hardest days you were the soft place I got to land, and on my best days you were the first person I wanted to tell.

You make me want to be better. Not because you ask me to, but because loving you makes me want to deserve you. I love your kindness, your stubborn little heart, the way you take care of everyone around you, and the way you look at me like I'm someone worth staying for.

This year, I hope you get everything you've been quietly wishing for. I hope you rest more and worry less. And I hope you feel, every single day, how deeply you are loved, because you are. More than any words on a screen could ever hold.

Thank you for being born. Thank you for choosing me. I promise to keep choosing you: on your birthday, on ordinary Tuesdays, and on every day after that.

Forever and always,`,

  signature: "Lovey",   // ← put your name or nickname here

  reasons: [
    ["Your laugh",       "It's my favorite sound in the whole world, and I'd do anything to hear it again."],
    ["Your kindness",    "You're gentle with everyone, even on the days the world isn't gentle with you."],
    ["Your heart",       "You love so fully. Being loved by you feels like coming home."],
    ["The way you look at me", "Like I'm someone worth staying for. I'm still not used to it."],
    ["Your strength",    "You carry so much and still find room to take care of the people you love."],
    ["The little things", "Your messages, your habits, the way you say my name. I notice all of it."],
    ["Your dreams",      "Watching you chase them is one of my favorite things in this life."],
    ["Simply you",       "Sleepy you, silly you, stubborn you, beautiful you. Every version, always."],
  ],

  wishDone: "Your wish is on its way. I hope every bit of it comes true, and I'll be right here helping it along.",

  /* The letter stays sealed until this moment (her local time).
     To preview it yourself before then, open the page with ?preview at the end of the link. */
  birthday: "2026-12-20T00:00:00",
  lockUntilBirthday: true,

  /* Photo memories: put the files in the "photos" folder, then list them here.
     The section stays hidden until at least one photo is listed. Example:
       ["photos/first-date.jpg", "Our first date"],  */
  photos: [
    // [file, caption, optional focus point "x% y%" for tall photos]
    ["photos/763db629-a020-48bd-a5b5-e9c14c201628.jpg", "You and me, always"],
    ["photos/3a958e67-ec60-4f2b-9b98-5d630d05e285.jpg", "My favorite view is you", "72% 68%"],
    ["photos/7ce91f92-0185-48d5-a0a6-2694a3a3338b.jpg", "Up in the clouds with you", "80% 40%"],
    ["photos/530b2e0a-8817-4913-9778-08eaccbd28ed.jpg", "Under the full moon", "50% 52%"],
    ["photos/012daa56-0fa6-4333-83ce-443c63202131.jpg", "My silly girl"],
    ["photos/b5ba670d-4205-40d9-b18d-39003111ac7c.jpg", "Caught you snacking", "50% 55%"],
    ["photos/ee8d34bf-a435-46ff-84a8-84eec71bb589.jpg", "That look I love", "50% 32%"],
  ],

  coupons: [
    ["Date night",       "Planned entirely by me, start to finish"],
    ["Breakfast in bed", "Any morning you choose"],
    ["Movie night",      "You pick the film. No complaints, I promise"],
    ["A long massage",   "No time limit, no rushing"],
    ["One big yes",      "To anything you ask (within reason)"],
    ["Your day",         "A whole day of doing only what you want"],
  ],

  openWhen: [
    ["you miss me",        "Close your eyes and think of the last time I held you. I'm holding you just like that right now, from wherever I am. I'll be back before you know it, and I'm already counting the hours."],
    ["you can't sleep",    "Breathe in slowly. You're safe, you're loved, and tomorrow can wait. Picture me right next to you, playing with your hair until you drift off. Goodnight, my love."],
    ["you're sad",         "It's okay not to be okay, and you don't have to be strong for me. Call me. Let me be your soft place to land, the way you've always been mine."],
    ["you need a laugh",   "Go look in the mirror and try to keep a straight face while I tell you that you're the cutest person alive. You smiled. Told you."],
    ["we've had a fight",  "I'm sorry for my part. Even when we disagree, I'm on your side, always. Nothing is bigger than us. Come here."],
    ["you doubt yourself", "You are so much more capable than you believe. I've watched you do hard things again and again. I believe in you, today and every day."],
  ],
};

/* =========================================================
   Setup
   ========================================================= */
const $ = (s) => document.querySelector(s);
const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

/* ---------- confetti (hearts + paper dots) ---------- */
const confetti = (() => {
  const canvas = $("#confetti");
  const ctx = canvas.getContext("2d");
  const colors = ["#9e3b48", "#c25463", "#e3aca6", "#f1d3cc", "#c99a5b", "#fffaf6"];
  let parts = [], raf = null, dpr = 1;

  function resize() {
    dpr = Math.min(window.devicePixelRatio || 1, 2);
    canvas.width = innerWidth * dpr;
    canvas.height = innerHeight * dpr;
  }
  resize();
  addEventListener("resize", resize);

  function heart(x, y, s) {
    ctx.beginPath();
    ctx.moveTo(x, y + s * 0.3);
    ctx.bezierCurveTo(x, y, x - s * 0.5, y, x - s * 0.5, y + s * 0.3);
    ctx.bezierCurveTo(x - s * 0.5, y + s * 0.6, x, y + s * 0.8, x, y + s);
    ctx.bezierCurveTo(x, y + s * 0.8, x + s * 0.5, y + s * 0.6, x + s * 0.5, y + s * 0.3);
    ctx.bezierCurveTo(x + s * 0.5, y, x, y, x, y + s * 0.3);
    ctx.fill();
  }

  function burst({ count = 140, hearts = 0.4, origin = null } = {}) {
    if (reduceMotion) count = Math.round(count / 4);
    const ox = origin ? origin.x : innerWidth / 2;
    const oy = origin ? origin.y : innerHeight * 0.45;
    for (let i = 0; i < count; i++) {
      const a = Math.random() * Math.PI * 2;
      const v = 4 + Math.random() * 9;
      parts.push({
        x: ox, y: oy,
        vx: Math.cos(a) * v,
        vy: Math.sin(a) * v - 5,
        size: 7 + Math.random() * 9,
        rot: Math.random() * Math.PI,
        vr: (Math.random() - 0.5) * 0.2,
        color: colors[(Math.random() * colors.length) | 0],
        heart: Math.random() < hearts,
        life: 0,
        max: 120 + Math.random() * 70,
      });
    }
    if (!raf) raf = requestAnimationFrame(tick);
  }

  function tick() {
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    ctx.clearRect(0, 0, innerWidth, innerHeight);
    parts = parts.filter((p) => p.life < p.max && p.y < innerHeight + 40);
    for (const p of parts) {
      p.life++;
      p.vx *= 0.985;
      p.vy = p.vy * 0.985 + 0.22;
      p.x += p.vx;
      p.y += p.vy;
      p.rot += p.vr;
      ctx.save();
      ctx.globalAlpha = Math.max(0, 1 - p.life / p.max);
      ctx.translate(p.x, p.y);
      ctx.rotate(p.rot);
      ctx.fillStyle = p.color;
      if (p.heart) heart(0, -p.size / 2, p.size * 1.3);
      else ctx.fillRect(-p.size / 2, -p.size / 4, p.size, p.size / 2);
      ctx.restore();
    }
    raf = parts.length ? requestAnimationFrame(tick) : null;
    if (!raf) ctx.clearRect(0, 0, innerWidth, innerHeight);
  }

  return { burst };
})();

/* =========================================================
   1. Envelope → page (the one authored moment)
   ========================================================= */
const envelope = $("#envelope");
const intro = $("#intro");
const main = $("#main");

/* ---------- countdown lock ---------- */
const birthdayTime = new Date(CONFIG.birthday).getTime();
const previewing = new URLSearchParams(location.search).has("preview");
let isLocked = CONFIG.lockUntilBirthday && !previewing && Date.now() < birthdayTime;

if (isLocked) {
  const cd = $("#countdown");
  const hint = $("#intro-hint");
  const pad = (n) => String(n).padStart(2, "0");
  cd.hidden = false;
  hint.hidden = true;
  envelope.classList.add("is-locked");
  envelope.setAttribute("aria-label", "Your letter is sealed until your birthday");

  const tick = () => {
    const left = birthdayTime - Date.now();
    if (left <= 0) {
      clearInterval(timer);
      isLocked = false;
      cd.hidden = true;
      hint.hidden = false;
      hint.textContent = "It's your birthday. Tap the seal to open";
      envelope.classList.remove("is-locked");
      envelope.setAttribute("aria-label", "Open your letter");
      confetti.burst({ count: 80, hearts: 0.7 });
      return;
    }
    const s = Math.floor(left / 1000);
    $("#cd-d").textContent = Math.floor(s / 86400);
    $("#cd-h").textContent = pad(Math.floor((s % 86400) / 3600));
    $("#cd-m").textContent = pad(Math.floor((s % 3600) / 60));
    $("#cd-s").textContent = pad(s % 60);
  };
  const timer = setInterval(tick, 1000);
  tick();
}

/* ---------- music ---------- */
const song = $("#song");
const musicBtn = $("#music-btn");
let fadeTimer = null;

function setMusicUI(playing) {
  musicBtn.setAttribute("aria-pressed", String(playing));
  musicBtn.setAttribute("aria-label", playing ? "Pause our song" : "Play our song");
}

function playSong() {
  clearInterval(fadeTimer);
  song.volume = 0;
  song.play().then(() => {
    musicBtn.hidden = false;
    setMusicUI(true);
    fadeTimer = setInterval(() => {   // gentle fade in
      song.volume = Math.min(0.6, song.volume + 0.03);
      if (song.volume >= 0.6) clearInterval(fadeTimer);
    }, 80);
  }).catch(() => {
    musicBtn.hidden = true;           // no music.mp3 yet: stay out of the way
  });
}

musicBtn.addEventListener("click", () => {
  if (song.paused) playSong();
  else { song.pause(); setMusicUI(false); }
});

envelope.addEventListener("click", () => {
  if (envelope.classList.contains("open")) return;
  if (isLocked) {
    envelope.classList.remove("nudge");
    void envelope.offsetWidth;
    envelope.classList.add("nudge");
    return;
  }
  playSong();
  envelope.classList.add("open");
  intro.classList.add("opening");
  envelope.setAttribute("aria-label", "Opening your letter");

  const wait = reduceMotion ? 150 : 1250;
  setTimeout(() => {
    main.hidden = false;
    reserveHeight();
    initCoupons();
    intro.classList.add("gone");
    document.body.classList.remove("locked");
    requestAnimationFrame(() => requestAnimationFrame(() => main.classList.add("entered")));
    $("#hero-title").setAttribute("tabindex", "-1");
    $("#hero-title").focus({ preventScroll: true });
    setTimeout(() => confetti.burst({ count: 90, hearts: 0.6 }), reduceMotion ? 0 : 450);
  }, wait);
});

/* =========================================================
   2. Cake & candles
   ========================================================= */
const candlesEl = $("#candles");
const blowBtn = $("#blow-btn");
const micBtn = $("#mic-btn");
const wishMsg = $("#wish-msg");
let litCount = CONFIG.candles;

for (let i = 0; i < CONFIG.candles; i++) {
  const c = document.createElement("button");
  c.type = "button";
  c.className = "candle";
  c.setAttribute("aria-label", `Blow out candle ${i + 1}`);
  c.innerHTML = '<span class="flame"></span>';
  c.addEventListener("click", () => blowOut(c));
  candlesEl.appendChild(c);
}

function blowOut(candle) {
  if (candle.classList.contains("out")) return;
  candle.classList.add("out");
  candle.setAttribute("aria-label", "Candle is out");
  candle.disabled = true;
  const smoke = document.createElement("span");
  smoke.className = "smoke";
  candle.appendChild(smoke);
  setTimeout(() => smoke.remove(), 1500);
  litCount--;
  if (litCount === 0) celebrate();
}

function blowAll() {
  const lit = [...candlesEl.querySelectorAll(".candle:not(.out)")];
  lit.forEach((c, i) => setTimeout(() => blowOut(c), reduceMotion ? 0 : i * 90 + (i % 2) * 30));
}

function celebrate() {
  stopMic();
  blowBtn.disabled = true;
  micBtn.disabled = true;
  const rect = $("#cake").getBoundingClientRect();
  setTimeout(() => {
    confetti.burst({ count: 160, hearts: 0.35, origin: { x: rect.left + rect.width / 2, y: rect.top + 40 } });
    wishMsg.textContent = CONFIG.wishDone;
  }, 250);
}

blowBtn.addEventListener("click", blowAll);

/* microphone: listen for a sustained "whoosh" */
let micStream = null, micRaf = null, audioCtx = null;

micBtn.addEventListener("click", async () => {
  if (micStream) return stopMic();
  try {
    micStream = await navigator.mediaDevices.getUserMedia({ audio: true });
  } catch {
    wishMsg.textContent = "I couldn't reach the microphone. Tap the candles instead.";
    return;
  }
  audioCtx = new (window.AudioContext || window.webkitAudioContext)();
  const analyser = audioCtx.createAnalyser();
  analyser.fftSize = 512;
  audioCtx.createMediaStreamSource(micStream).connect(analyser);
  const data = new Uint8Array(analyser.fftSize);
  micBtn.lastChild.textContent = " Listening… blow now";
  let loudFrames = 0;

  const listen = () => {
    analyser.getByteTimeDomainData(data);
    let sum = 0;
    for (const v of data) sum += ((v - 128) / 128) ** 2;
    const rms = Math.sqrt(sum / data.length);
    loudFrames = rms > 0.18 ? loudFrames + 1 : Math.max(0, loudFrames - 1);
    if (loudFrames > 4) {
      const next = candlesEl.querySelector(".candle:not(.out)");
      if (next) blowOut(next);
      loudFrames = 0;
    }
    if (litCount > 0) micRaf = requestAnimationFrame(listen);
  };
  listen();
});

function stopMic() {
  cancelAnimationFrame(micRaf);
  micStream?.getTracks().forEach((t) => t.stop());
  audioCtx?.close();
  micStream = null;
  audioCtx = null;
  micBtn.lastChild.textContent = " Blow into the mic";
}

/* =========================================================
   3. The letter — typed when it comes into view
   ========================================================= */
const letterEl = $("#letter");
const skipBtn = $("#skip-btn");
$("#letter-full").textContent = `${CONFIG.letter}\n${CONFIG.signature}`;

let typing = null, typedDone = false;

function renderFinal() {
  typedDone = true;
  clearTimeout(typing);
  letterEl.textContent = CONFIG.letter;
  const sign = document.createElement("span");
  sign.className = "sign";
  sign.textContent = CONFIG.signature;
  letterEl.appendChild(sign);
  skipBtn.hidden = true;
}

// Reserve the finished letter's height so nothing shifts while it types.
function reserveHeight() {
  if (typedDone || main.hidden) return;
  letterEl.style.minHeight = "";
  const ghost = letterEl.cloneNode(false);
  ghost.style.cssText = "position:absolute;visibility:hidden;left:0;right:0;";
  ghost.textContent = CONFIG.letter;
  const sign = document.createElement("span");
  sign.className = "sign";
  sign.textContent = CONFIG.signature;
  ghost.appendChild(sign);
  letterEl.parentNode.appendChild(ghost);
  ghost.style.width = letterEl.getBoundingClientRect().width + "px";
  letterEl.style.minHeight = ghost.getBoundingClientRect().height + "px";
  ghost.remove();
}
reserveHeight();
document.fonts?.ready.then(reserveHeight);
addEventListener("resize", reserveHeight);

function typeLetter() {
  if (reduceMotion) return renderFinal();
  const text = CONFIG.letter;
  const node = document.createTextNode("");
  const caret = document.createElement("span");
  caret.className = "caret";
  letterEl.append(node, caret);
  let i = 0;
  const step = () => {
    if (typedDone) return;
    node.data = text.slice(0, ++i);
    if (i >= text.length) return setTimeout(renderFinal, 400);
    const ch = text[i - 1];
    const delay = ch === "\n" ? 240 : /[.,!?:]/.test(ch) ? 140 : 14 + Math.random() * 16;
    typing = setTimeout(step, delay);
  };
  step();
}

skipBtn.addEventListener("click", renderFinal);

new IntersectionObserver((entries, obs) => {
  if (entries[0].isIntersecting) {
    obs.disconnect();
    typeLetter();
  }
}, { threshold: 0.35 }).observe($(".paper"));

/* =========================================================
   4. Reasons
   ========================================================= */
const reasonsEl = $("#reasons");
CONFIG.reasons.forEach(([title, text]) => {
  const li = document.createElement("li");
  const btn = document.createElement("button");
  btn.type = "button";
  btn.className = "reason";
  btn.setAttribute("aria-pressed", "false");
  btn.innerHTML = `
    <span class="reason-inner">
      <span class="reason-face reason-front">
        <svg viewBox="0 0 24 24" aria-hidden="true"><use href="#heart"/></svg>
        <span class="reason-title"></span>
      </span>
      <span class="reason-face reason-back"></span>
    </span>`;
  btn.querySelector(".reason-title").textContent = title;
  btn.querySelector(".reason-back").textContent = text;
  btn.addEventListener("click", () => {
    btn.setAttribute("aria-pressed", btn.getAttribute("aria-pressed") === "true" ? "false" : "true");
  });
  li.appendChild(btn);
  reasonsEl.appendChild(li);
});

/* =========================================================
   5. Closing
   ========================================================= */
$("#hearts-btn").addEventListener("click", (e) => {
  const r = e.currentTarget.getBoundingClientRect();
  confetti.burst({ count: 100, hearts: 1, origin: { x: r.left + r.width / 2, y: r.top } });
});

/* =========================================================
   6. Photo memories — they develop when tapped
   ========================================================= */
if (CONFIG.photos.length) {
  $("#memories").hidden = false;
  const list = $("#polaroids");
  CONFIG.photos.forEach(([src, caption, focus]) => {
    const li = document.createElement("li");
    const btn = document.createElement("button");
    btn.type = "button";
    btn.className = "polaroid";
    btn.setAttribute("aria-pressed", "false");
    btn.innerHTML = `
      <span class="polaroid-photo">
        <img loading="lazy" decoding="async" />
        <span class="polaroid-hint" aria-hidden="true">tap to develop</span>
      </span>
      <span class="polaroid-caption"></span>`;
    const img = btn.querySelector("img");
    img.src = src;
    if (focus) img.style.objectPosition = focus;
    img.alt = caption || "A photo of us";
    btn.querySelector(".polaroid-caption").textContent = caption || "";
    btn.addEventListener("click", () => btn.setAttribute("aria-pressed", "true"));
    li.appendChild(btn);
    list.appendChild(li);
  });
}

/* =========================================================
   7. Love coupons — scratch to reveal
   ========================================================= */
const couponsEl = $("#coupons");
CONFIG.coupons.forEach(([title, detail], i) => {
  const li = document.createElement("li");
  li.className = "coupon";
  li.innerHTML = `
    <div class="coupon-body">
      <span class="coupon-title"></span>
      <span class="coupon-detail"></span>
    </div>
    <canvas class="coupon-foil" tabindex="0" role="button"
      aria-label="Coupon ${i + 1}: scratch, or press Enter, to reveal"></canvas>`;
  li.querySelector(".coupon-title").textContent = title;
  li.querySelector(".coupon-detail").textContent = detail;
  couponsEl.appendChild(li);
});

let couponsReady = false;

function paintFoil(canvas) {
  const dpr = Math.min(window.devicePixelRatio || 1, 2);
  const { width, height } = canvas.getBoundingClientRect();
  canvas.width = width * dpr;
  canvas.height = height * dpr;
  const ctx = canvas.getContext("2d");
  ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  ctx.globalCompositeOperation = "source-over";

  const g = ctx.createLinearGradient(0, 0, width, height);
  g.addColorStop(0, "#e3aca6");
  g.addColorStop(0.5, "#f1d3cc");
  g.addColorStop(1, "#d99a94");
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, width, height);

  // a scatter of tiny hearts, like foil print
  ctx.fillStyle = "rgba(158, 59, 72, 0.18)";
  ctx.font = "14px serif";
  for (let y = 14; y < height; y += 26) {
    for (let x = (y / 26) % 2 ? 10 : 24; x < width; x += 28) ctx.fillText("\u2665", x, y);
  }
  ctx.fillStyle = "#7f2c38";
  ctx.textAlign = "center";
  ctx.textBaseline = "middle";
  ctx.font = `${Math.round(Math.min(40, width / 8))}px "Pinyon Script", cursive`;
  ctx.fillText("Scratch me", width / 2, height / 2);
  canvas.dataset.scratched = "0";
}

function revealCoupon(canvas) {
  if (canvas.classList.contains("cleared")) return;
  canvas.classList.add("cleared");
  canvas.setAttribute("tabindex", "-1");
  canvas.setAttribute("aria-hidden", "true");
  const r = canvas.getBoundingClientRect();
  confetti.burst({ count: 36, hearts: 1, origin: { x: r.left + r.width / 2, y: r.top + r.height / 2 } });
}

function clearedRatio(canvas) {
  const ctx = canvas.getContext("2d");
  const { data } = ctx.getImageData(0, 0, canvas.width, canvas.height);
  let clear = 0, total = 0;
  for (let i = 3; i < data.length; i += 4 * 40) { total++; if (data[i] === 0) clear++; }
  return clear / total;
}

function initCoupons() {
  if (couponsReady) return;
  couponsReady = true;
  document.fonts?.load('40px "Pinyon Script"').finally(() => {
    couponsEl.querySelectorAll(".coupon-foil").forEach((canvas) => {
      paintFoil(canvas);
      const ctx = canvas.getContext("2d");
      let drawing = false, last = null, moves = 0;

      const point = (e) => {
        const r = canvas.getBoundingClientRect();
        return { x: e.clientX - r.left, y: e.clientY - r.top };
      };
      const scratch = (p) => {
        ctx.globalCompositeOperation = "destination-out";
        ctx.lineWidth = 36;
        ctx.lineCap = "round";
        ctx.lineJoin = "round";
        ctx.beginPath();
        ctx.moveTo((last || p).x, (last || p).y);
        ctx.lineTo(p.x, p.y);
        ctx.stroke();
        last = p;
        canvas.dataset.scratched = "1";
        if (++moves % 8 === 0 && clearedRatio(canvas) > 0.5) revealCoupon(canvas);
      };

      canvas.addEventListener("pointerdown", (e) => {
        drawing = true; last = null;
        canvas.setPointerCapture(e.pointerId);
        scratch(point(e));
      });
      canvas.addEventListener("pointermove", (e) => { if (drawing) scratch(point(e)); });
      const stop = () => {
        drawing = false; last = null;
        if (clearedRatio(canvas) > 0.5) revealCoupon(canvas);
      };
      canvas.addEventListener("pointerup", stop);
      canvas.addEventListener("pointercancel", stop);
      canvas.addEventListener("keydown", (e) => {
        if (e.key === "Enter" || e.key === " ") { e.preventDefault(); revealCoupon(canvas); }
      });
    });
  });
}

addEventListener("resize", () => {
  if (!couponsReady) return;
  couponsEl.querySelectorAll(".coupon-foil:not(.cleared)").forEach((c) => {
    if (c.dataset.scratched === "0") paintFoil(c);
  });
});

/* =========================================================
   8. Open when… notes
   ========================================================= */
const owEl = $("#openwhen");
const envelopeIcon = `
  <svg class="ow-icon" viewBox="0 0 40 40" aria-hidden="true">
    <rect x="5" y="11" width="30" height="21" rx="2.5" fill="none" stroke="currentColor" stroke-width="1.5"/>
    <path class="flap" d="M5.5 12.5 20 23l14.5-10.5" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linejoin="round"/>
  </svg>`;
const chevron = `<svg class="ow-chev" viewBox="0 0 24 24" aria-hidden="true"><path d="M6 9l6 6 6-6" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"/></svg>`;

CONFIG.openWhen.forEach(([when, note], i) => {
  const li = document.createElement("li");
  li.className = "ow-item";
  li.innerHTML = `
    <button class="ow-toggle" type="button" aria-expanded="false" aria-controls="ow-${i}">
      ${envelopeIcon}
      <span class="ow-label"><span class="ow-when">Open when</span> <span class="ow-what"></span></span>
      ${chevron}
    </button>
    <div class="ow-panel" id="ow-${i}" role="region" aria-label="Open when ${when}">
      <div><p class="ow-note"></p></div>
    </div>`;
  li.querySelector(".ow-what").textContent = when;
  li.querySelector(".ow-note").textContent = note;
  const btn = li.querySelector(".ow-toggle");
  const panel = li.querySelector(".ow-panel");
  panel.inert = true;
  btn.addEventListener("click", () => {
    const open = btn.getAttribute("aria-expanded") !== "true";
    btn.setAttribute("aria-expanded", String(open));
    panel.classList.toggle("open", open);
    panel.inert = !open;
  });
  owEl.appendChild(li);
});
