const yourkey = "8xb6QYY2hHlcAW8j7AcDFAH8IhEiRtgH";
const apiUrl = `https://api.nytimes.com/svc/topstories/v2/home.json?api-key=${yourkey}`;

const normalBtn = document.getElementById('normal');
const shockBtn = document.getElementById('shock');

fetch(apiUrl)
    .then(res => res.json())
    .then(data => {
        const list = document.getElementById("storyList");
        data.results.forEach(item => {
          // NYT sometimes returns empty placeholder items; skip them
          if (!item.title || !item.url) return;

          const li = document.createElement("li");

          const original = item.title;
          const shock = makeShocking(item.title);

          const link = document.createElement("a");
          link.href = item.url;
          link.target = "_blank";
          link.rel = "noopener noreferrer";
          link.textContent = original;

          li.dataset.original = original;
          li.dataset.shock = shock;

          li.appendChild(link);
          list.appendChild(li);
        });

        const today = new Date().toLocaleDateString();
        document.getElementById("date").textContent = today;


    })
    .catch(error => console.error(error));

function makeShocking(text) {
    const shockAdj = [
        "shocking", "unbelievable", "terrifying",
        "jaw dropping", "chaotic",
        "urgent", "explosive", "disturbing"
    ];

    const shockVerbs = {
        "says": "warns",
        "asks": "demands",
        "tells": "alerts",
        "reports": "reveals",
        "notes": "exposes",
        "speaks": "declares"
    };

    const shockPhrases = [
    "sparking panic worldwide",
    "as experts sound the alarm",
    "raising urgent questions",
    "sending shockwaves through the nation"
    ];

    // pick random adjectives
    const adj = shockAdj[Math.floor(Math.random() * shockAdj.length)];
    const adj2 = shockAdj[Math.floor(Math.random() * shockAdj.length)];

    let out = text;

    // swap verbs for more dramatic ones
    for (const v in shockVerbs) {
        const regex = new RegExp("\\b" + v + "\\b", "gi");
        out = out.replace(regex, shockVerbs[v]);
    }

    // insert shocking adjectives into headline
    // adds the adjective before first main noun
    out = out.replace(/\b([A-Z][a-z]+)\b/, `${adj} $1`);

    // optional: add a dramatic phrase at end
    out += ` in a ${adj2} escalation`;
    out += ", " + shockPhrases[Math.floor(Math.random() * shockPhrases.length)];

    return out;
}



normalBtn.addEventListener("click", () => {
    console.log("normal");
    stopShockMotion();

    document.body.classList.remove("shock-mode");
    document.body.classList.add("normal-mode");

    const items = document.querySelectorAll("#storyList li");

    // reset collision history so shock mode can recalc
    placed = [];

    items.forEach(li => {
        // restore text
        li.querySelector("a").textContent = li.dataset.original;

        // remove shock class
        li.classList.remove("shock-item");

        // remove inline styles applied during shock mode
        li.style.position = "";
        li.style.top = "";
        li.style.left = "";
        li.style.backgroundColor = "";
        li.style.color = "";
        li.style.transform = "";
        li.style.fontSize = "";
        li.style.textTransform = "";
        li.style.borderRadius = "";
        li.style.padding = "";
        li.style.width = "";
        li.style.height = "";
        li.style.minWidth = "";
        li.style.minHeight = "";
        li.style.display = "";
        li.style.alignItems = "";
        li.style.justifyContent = "";
    });
});


shockBtn.addEventListener("click", () => {
    console.log("shock");

    document.body.classList.remove("normal-mode");
    document.body.classList.add("shock-mode");

    const list = document.getElementById("storyList");
    list.classList.add("shock-container");

    const items = document.querySelectorAll('#storyList li');
    items.forEach((li, i) => {

        li.querySelector("a").textContent = li.dataset.shock;

        li.classList.add("shock-item");

        // random position, color, tilt, size
        const pos = randomPosition();
        li.style.top = pos.top + "px";
        li.style.left = pos.left + "px";

        li.style.backgroundColor = randomColor();
        li.style.color = randomTextColor();
        li.style.transform = "rotate(" + randomRotation() + "deg)";
        li.style.fontSize = randomSize() + "px";
        li.style.textTransform = "uppercase";

        randomShape(li);
    });
    startShockMotion();
});

function randomColor() {
  const colors = ["red", "blue", "green", "purple", "orange", "cyan", "magenta"];
  return colors[Math.floor(Math.random() * colors.length)];
}

function randomTextColor() {
  const colors = ["white", "yellow", "black", "lime", "pink"];
  return colors[Math.floor(Math.random() * colors.length)];
}

let placed = [];

function randomPosition() {
  const maxX = window.innerWidth - 300;
  const maxY = window.innerHeight - 200;

  let attempts = 0;

  while (attempts < 50) {
    const x = Math.random() * maxX;
    const y = Math.random() * maxY;

    // check distance
    let tooClose = placed.some(p => {
      const dx = p.x - x;
      const dy = p.y - y;
      return Math.sqrt(dx*dx + dy*dy) < 280; // spacing
    });

    if (!tooClose) {
      placed.push({x, y});
      return {top: y, left: x};
    }

    attempts++;
  }

  return {top: Math.random()*maxY, left: Math.random()*maxX};
}


function randomRotation() {
  return Math.random() * 160 - 80;
}

function randomSize() {
  return Math.random() * 20 + 10;
}

function randomShape(li) {
  const shapes = ["circle", "rounded", "tall", "wide", "blob"];
  const choice = shapes[Math.floor(Math.random() * shapes.length)];

  li.style.display = "flex";
  li.style.alignItems = "center";
  li.style.justifyContent = "center";

  // Always allow growth
  li.style.width = "auto";
  li.style.height = "auto";
  li.style.minWidth = "180px";
  li.style.minHeight = "120px";

  if (choice === "circle") {
    li.style.borderRadius = "50%";
    li.style.padding = "40px";
    li.style.minWidth = "200px";
    li.style.minHeight = "200px";
  }

  if (choice === "rounded") {
    li.style.borderRadius = "25px";
    li.style.padding = "30px";
  }

  if (choice === "tall") {
    li.style.borderRadius = "15px";
    li.style.padding = "30px";
    li.style.minWidth = "180px";
    li.style.minHeight = "280px";
  }

  if (choice === "wide") {
    li.style.borderRadius = "20px";
    li.style.padding = "30px";
    li.style.minWidth = "350px";
    li.style.minHeight = "160px";
  }

  if (choice === "blob") {
    li.style.borderRadius = "90px 30px 120px 40px";
    li.style.padding = "35px";
  }
}

/************************************************************
    SHOCK MODE MOTION
************************************************************/

let animId = null;
let bodies = [];
const mouse = { x: -9999, y: -9999 };

// track the mouse position relative to the story list
document.addEventListener("mousemove", e => {
    const rect = document.getElementById("storyList").getBoundingClientRect();
    mouse.x = e.clientX - rect.left;
    mouse.y = e.clientY - rect.top;
});

document.addEventListener("mouseleave", () => {
    mouse.x = -9999;
    mouse.y = -9999;
});

function startShockMotion() {
    const items = document.querySelectorAll("#storyList li");

    bodies = [...items].map(li => ({
        li,
        x: parseFloat(li.style.left) || 0,
        y: parseFloat(li.style.top) || 0,
        vx: (Math.random() - 0.5) * 0.8,   // starting drift speed
        vy: (Math.random() - 0.5) * 0.8,
        rot: parseFloat(li.dataset.rot) || 0,
        spin: (Math.random() - 0.5) * 0.1  // slow rotation
    }));

    cancelAnimationFrame(animId);
    animId = requestAnimationFrame(stepShockMotion);
}

function stopShockMotion() {
    cancelAnimationFrame(animId);
    animId = null;
    bodies = [];
}

function stepShockMotion() {
    const list = document.getElementById("storyList");
    const W = list.clientWidth;
    const H = list.clientHeight;

    const REPEL_RADIUS = 250;  // how close the mouse gets before items flee
    const REPEL_STRENGTH = 0.12;
    const MAX_SPEED = 2.5;
    const FRICTION = 0.985;

    bodies.forEach(b => {
        // pause the story you're hovering so you can still click it
        if (b.li.matches(":hover")) return;

        const w = b.li.offsetWidth;
        const h = b.li.offsetHeight;

        // push away from the mouse
        const dx = (b.x + w / 2) - mouse.x;
        const dy = (b.y + h / 2) - mouse.y;
        const dist = Math.hypot(dx, dy);

        if (dist < REPEL_RADIUS && dist > 0) {
            const force = (1 - dist / REPEL_RADIUS) * REPEL_STRENGTH;
            b.vx += (dx / dist) * force;
            b.vy += (dy / dist) * force;
        }

        // gentle random wandering
        b.vx += (Math.random() - 0.5) * 0.03;
        b.vy += (Math.random() - 0.5) * 0.03;

        // slow down over time and cap speed
        b.vx *= FRICTION;
        b.vy *= FRICTION;
        const speed = Math.hypot(b.vx, b.vy);
        if (speed > MAX_SPEED) {
            b.vx *= MAX_SPEED / speed;
            b.vy *= MAX_SPEED / speed;
        }

        b.x += b.vx;
        b.y += b.vy;

        // bounce off the edges
        if (b.x < 0)     { b.x = 0;     b.vx =  Math.abs(b.vx); }
        if (b.x + w > W) { b.x = W - w; b.vx = -Math.abs(b.vx); }
        if (b.y < 0)     { b.y = 0;     b.vy =  Math.abs(b.vy); }
        if (b.y + h > H) { b.y = H - h; b.vy = -Math.abs(b.vy); }

        b.rot += b.spin;

        b.li.style.left = b.x + "px";
        b.li.style.top = b.y + "px";
        b.li.style.transform = `rotate(${b.rot}deg)`;
    });

    animId = requestAnimationFrame(stepShockMotion);
}