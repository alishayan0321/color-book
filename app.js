const FAMILIES = [
  {
    name: "Reds",
    colours: [
      ["maroon", "#800000", "rgb(128, 0, 0)", "hsl(0, 100%, 25%)"],
      ["darkred", "#8b0000", "rgb(139, 0, 0)", "hsl(0, 100%, 27%)"],
      ["firebrick", "#b22222", "rgb(178, 34, 34)", "hsl(0, 68%, 42%)"],
      ["red", "#ff0000", "rgb(255, 0, 0)", "hsl(0, 100%, 50%)"],
      ["crimson", "#dc143c", "rgb(220, 20, 60)", "hsl(348, 83%, 47%)"],
      ["indianred", "#cd5c5c", "rgb(205, 92, 92)", "hsl(0, 53%, 58%)"],
      ["lightcoral", "#f08080", "rgb(240, 128, 128)", "hsl(0, 79%, 72%)"],
      ["salmon", "#fa8072", "rgb(250, 128, 114)", "hsl(6, 93%, 71%)"],
    ],
  },
  {
    name: "Oranges",
    colours: [
      ["orangered", "#ff4500", "rgb(255, 69, 0)", "hsl(16, 100%, 50%)"],
      ["darkorange", "#ff8c00", "rgb(255, 140, 0)", "hsl(33, 100%, 50%)"],
      ["orange", "#ffa500", "rgb(255, 165, 0)", "hsl(39, 100%, 50%)"],
      ["tomato", "#ff6347", "rgb(255, 99, 71)", "hsl(9, 100%, 64%)"],
      ["coral", "#ff7f50", "rgb(255, 127, 80)", "hsl(16, 100%, 66%)"],
      ["darksalmon", "#e9967a", "rgb(233, 150, 122)", "hsl(15, 72%, 70%)"],
      ["lightsalmon", "#ffa07a", "rgb(255, 160, 122)", "hsl(17, 100%, 74%)"],
      ["peachpuff", "#ffdab9", "rgb(255, 218, 185)", "hsl(28, 100%, 86%)"],
      ["papayawhip", "#ffefd5", "rgb(255, 239, 213)", "hsl(37, 100%, 92%)"],
      ["moccasin", "#ffe4b5", "rgb(255, 228, 181)", "hsl(38, 100%, 85%)"],
      ["bisque", "#ffe4c4", "rgb(255, 228, 196)", "hsl(33, 100%, 88%)"],
      ["navajowhite", "#ffdead", "rgb(255, 222, 173)", "hsl(36, 100%, 84%)"],
    ],
  },
  {
    name: "Yellows",
    colours: [
      ["gold", "#ffd700", "rgb(255, 215, 0)", "hsl(51, 100%, 50%)"],
      ["yellow", "#ffff00", "rgb(255, 255, 0)", "hsl(60, 100%, 50%)"],
      ["lightyellow", "#ffffe0", "rgb(255, 255, 224)", "hsl(60, 100%, 94%)"],
      ["lemonchiffon", "#fffacd", "rgb(255, 250, 205)", "hsl(54, 100%, 90%)"],
      ["lightgoldenrodyellow", "#fafad2", "rgb(250, 250, 210)", "hsl(60, 80%, 90%)"],
      ["khaki", "#f0e68c", "rgb(240, 230, 140)", "hsl(54, 77%, 75%)"],
      ["darkkhaki", "#bdb76b", "rgb(189, 183, 107)", "hsl(56, 38%, 58%)"],
      ["palegoldenrod", "#eee8aa", "rgb(238, 232, 170)", "hsl(55, 67%, 80%)"],
      ["goldenrod", "#daa520", "rgb(218, 165, 32)", "hsl(43, 74%, 49%)"],
      ["darkgoldenrod", "#b8860b", "rgb(184, 134, 11)", "hsl(43, 89%, 38%)"],
    ],
  },
  {
    name: "Greens",
    colours: [
      ["darkgreen", "#006400", "rgb(0, 100, 0)", "hsl(120, 100%, 20%)"],
      ["green", "#008000", "rgb(0, 128, 0)", "hsl(120, 100%, 25%)"],
      ["forestgreen", "#228b22", "rgb(34, 139, 34)", "hsl(120, 61%, 34%)"],
      ["limegreen", "#32cd32", "rgb(50, 205, 50)", "hsl(120, 61%, 50%)"],
      ["lime", "#00ff00", "rgb(0, 255, 0)", "hsl(120, 100%, 50%)"],
      ["lightgreen", "#90ee90", "rgb(144, 238, 144)", "hsl(120, 73%, 75%)"],
      ["palegreen", "#98fb98", "rgb(152, 251, 152)", "hsl(120, 93%, 79%)"],
      ["darkseagreen", "#8fbc8f", "rgb(143, 188, 143)", "hsl(120, 25%, 65%)"],
      ["mediumseagreen", "#3cb371", "rgb(60, 179, 113)", "hsl(147, 50%, 47%)"],
      ["seagreen", "#2e8b57", "rgb(46, 139, 87)", "hsl(146, 50%, 36%)"],
      ["springgreen", "#00ff7f", "rgb(0, 255, 127)", "hsl(150, 100%, 50%)"],
      ["mediumspringgreen", "#00fa9a", "rgb(0, 250, 154)", "hsl(157, 100%, 49%)"],
      ["mediumaquamarine", "#66cdaa", "rgb(102, 205, 170)", "hsl(160, 51%, 60%)"],
      ["yellowgreen", "#9acd32", "rgb(154, 205, 50)", "hsl(80, 61%, 50%)"],
      ["olivedrab", "#6b8e23", "rgb(107, 142, 35)", "hsl(80, 60%, 35%)"],
      ["olive", "#808000", "rgb(128, 128, 0)", "hsl(60, 100%, 25%)"],
      ["darkolivegreen", "#556b2f", "rgb(85, 107, 47)", "hsl(82, 39%, 30%)"],
      ["greenyellow", "#adff2f", "rgb(173, 255, 47)", "hsl(84, 100%, 59%)"],
      ["chartreuse", "#7fff00", "rgb(127, 255, 0)", "hsl(90, 100%, 50%)"],
      ["lawngreen", "#7cfc00", "rgb(124, 252, 0)", "hsl(90, 100%, 49%)"],
    ],
  },
  {
    name: "Blues",
    colours: [
      ["navy", "#000080", "rgb(0, 0, 128)", "hsl(240, 100%, 25%)"],
      ["darkblue", "#00008b", "rgb(0, 0, 139)", "hsl(240, 100%, 27%)"],
      ["mediumblue", "#0000cd", "rgb(0, 0, 205)", "hsl(240, 100%, 40%)"],
      ["blue", "#0000ff", "rgb(0, 0, 255)", "hsl(240, 100%, 50%)"],
      ["midnightblue", "#191970", "rgb(25, 25, 112)", "hsl(240, 64%, 27%)"],
      ["royalblue", "#4169e1", "rgb(65, 105, 225)", "hsl(225, 73%, 57%)"],
      ["cornflowerblue", "#6495ed", "rgb(100, 149, 237)", "hsl(219, 79%, 66%)"],
      ["dodgerblue", "#1e90ff", "rgb(30, 144, 255)", "hsl(210, 100%, 56%)"],
      ["deepskyblue", "#00bfff", "rgb(0, 191, 255)", "hsl(195, 100%, 50%)"],
      ["skyblue", "#87ceeb", "rgb(135, 206, 235)", "hsl(197, 71%, 73%)"],
      ["lightskyblue", "#87cefa", "rgb(135, 206, 250)", "hsl(203, 92%, 75%)"],
      ["lightblue", "#add8e6", "rgb(173, 216, 230)", "hsl(195, 53%, 79%)"],
      ["powderblue", "#b0e0e6", "rgb(176, 224, 230)", "hsl(187, 52%, 80%)"],
      ["lightsteelblue", "#b0c4de", "rgb(176, 196, 222)", "hsl(214, 41%, 78%)"],
      ["steelblue", "#4682b4", "rgb(70, 130, 180)", "hsl(207, 44%, 49%)"],
      ["cadetblue", "#5f9ea0", "rgb(95, 158, 160)", "hsl(182, 25%, 50%)"],
      ["teal", "#008080", "rgb(0, 128, 128)", "hsl(180, 100%, 25%)"],
      ["darkcyan", "#008b8b", "rgb(0, 139, 139)", "hsl(180, 100%, 27%)"],
      ["lightseagreen", "#20b2aa", "rgb(32, 178, 170)", "hsl(177, 70%, 41%)"],
      ["darkturquoise", "#00ced1", "rgb(0, 206, 209)", "hsl(181, 100%, 41%)"],
      ["mediumturquoise", "#48d1cc", "rgb(72, 209, 204)", "hsl(178, 60%, 55%)"],
      ["turquoise", "#40e0d0", "rgb(64, 224, 208)", "hsl(174, 72%, 56%)"],
      ["paleturquoise", "#afeeee", "rgb(175, 238, 238)", "hsl(180, 65%, 81%)"],
      ["aqua", "#00ffff", "rgb(0, 255, 255)", "hsl(180, 100%, 50%)"],
      ["cyan", "#00ffff", "rgb(0, 255, 255)", "hsl(180, 100%, 50%)"],
      ["lightcyan", "#e0ffff", "rgb(224, 255, 255)", "hsl(180, 100%, 94%)"],
      ["aquamarine", "#7fffd4", "rgb(127, 255, 212)", "hsl(160, 100%, 75%)"],
    ],
  },
  {
    name: "Purples",
    colours: [
      ["indigo", "#4b0082", "rgb(75, 0, 130)", "hsl(275, 100%, 25%)"],
      ["purple", "#800080", "rgb(128, 0, 128)", "hsl(300, 100%, 25%)"],
      ["darkmagenta", "#8b008b", "rgb(139, 0, 139)", "hsl(300, 100%, 27%)"],
      ["darkviolet", "#9400d3", "rgb(148, 0, 211)", "hsl(282, 100%, 41%)"],
      ["blueviolet", "#8a2be2", "rgb(138, 43, 226)", "hsl(271, 76%, 53%)"],
      ["darkorchid", "#9932cc", "rgb(153, 50, 204)", "hsl(280, 61%, 50%)"],
      ["mediumorchid", "#ba55d3", "rgb(186, 85, 211)", "hsl(288, 59%, 58%)"],
      ["orchid", "#da70d6", "rgb(218, 112, 214)", "hsl(302, 59%, 65%)"],
      ["violet", "#ee82ee", "rgb(238, 130, 238)", "hsl(300, 76%, 72%)"],
      ["plum", "#dda0dd", "rgb(221, 160, 221)", "hsl(300, 47%, 75%)"],
      ["thistle", "#d8bfd8", "rgb(216, 191, 216)", "hsl(300, 24%, 80%)"],
      ["lavender", "#e6e6fa", "rgb(230, 230, 250)", "hsl(240, 67%, 94%)"],
      ["magenta", "#ff00ff", "rgb(255, 0, 255)", "hsl(300, 100%, 50%)"],
      ["fuchsia", "#ff00ff", "rgb(255, 0, 255)", "hsl(300, 100%, 50%)"],
      ["mediumpurple", "#9370db", "rgb(147, 112, 219)", "hsl(260, 60%, 65%)"],
      ["rebeccapurple", "#663399", "rgb(102, 51, 153)", "hsl(270, 50%, 40%)"],
      ["slateblue", "#6a5acd", "rgb(106, 90, 205)", "hsl(248, 53%, 58%)"],
      ["darkslateblue", "#483d8b", "rgb(72, 61, 139)", "hsl(248, 39%, 39%)"],
      ["mediumslateblue", "#7b68ee", "rgb(123, 104, 238)", "hsl(249, 80%, 67%)"],
    ],
  },
  {
    name: "Pinks",
    colours: [
      ["pink", "#ffc0cb", "rgb(255, 192, 203)", "hsl(350, 100%, 88%)"],
      ["lightpink", "#ffb6c1", "rgb(255, 182, 193)", "hsl(351, 100%, 86%)"],
      ["hotpink", "#ff69b4", "rgb(255, 105, 180)", "hsl(330, 100%, 71%)"],
      ["deeppink", "#ff1493", "rgb(255, 20, 147)", "hsl(328, 100%, 54%)"],
      ["palevioletred", "#db7093", "rgb(219, 112, 147)", "hsl(340, 60%, 65%)"],
      ["mediumvioletred", "#c71585", "rgb(199, 21, 133)", "hsl(322, 81%, 43%)"],
    ],
  },
  {
    name: "Browns",
    colours: [
      ["saddlebrown", "#8b4513", "rgb(139, 69, 19)", "hsl(25, 76%, 31%)"],
      ["sienna", "#a0522d", "rgb(160, 82, 45)", "hsl(19, 56%, 40%)"],
      ["brown", "#a52a2a", "rgb(165, 42, 42)", "hsl(0, 59%, 41%)"],
      ["chocolate", "#d2691e", "rgb(210, 105, 30)", "hsl(25, 75%, 47%)"],
      ["peru", "#cd853f", "rgb(205, 133, 63)", "hsl(30, 59%, 53%)"],
      ["sandybrown", "#f4a460", "rgb(244, 164, 96)", "hsl(28, 87%, 67%)"],
      ["burlywood", "#deb887", "rgb(222, 184, 135)", "hsl(34, 57%, 70%)"],
      ["tan", "#d2b48c", "rgb(210, 180, 140)", "hsl(34, 44%, 69%)"],
      ["rosybrown", "#bc8f8f", "rgb(188, 143, 143)", "hsl(0, 25%, 65%)"],
      ["wheat", "#f5deb3", "rgb(245, 222, 179)", "hsl(39, 77%, 83%)"],
      ["cornsilk", "#fff8dc", "rgb(255, 248, 220)", "hsl(48, 100%, 93%)"],
      ["blanchedalmond", "#ffebcd", "rgb(255, 235, 205)", "hsl(36, 100%, 90%)"],
    ],
  },
  {
    name: "Whites and Greys",
    colours: [
      ["white", "#ffffff", "rgb(255, 255, 255)", "hsl(0, 0%, 100%)"],
      ["snow", "#fffafa", "rgb(255, 250, 250)", "hsl(0, 100%, 99%)"],
      ["honeydew", "#f0fff0", "rgb(240, 255, 240)", "hsl(120, 100%, 97%)"],
      ["mintcream", "#f5fffa", "rgb(245, 255, 250)", "hsl(150, 100%, 98%)"],
      ["azure", "#f0ffff", "rgb(240, 255, 255)", "hsl(180, 100%, 97%)"],
      ["aliceblue", "#f0f8ff", "rgb(240, 248, 255)", "hsl(208, 100%, 97%)"],
      ["ghostwhite", "#f8f8ff", "rgb(248, 248, 255)", "hsl(240, 100%, 99%)"],
      ["whitesmoke", "#f5f5f5", "rgb(245, 245, 245)", "hsl(0, 0%, 96%)"],
      ["seashell", "#fff5ee", "rgb(255, 245, 238)", "hsl(25, 100%, 97%)"],
      ["beige", "#f5f5dc", "rgb(245, 245, 220)", "hsl(60, 56%, 91%)"],
      ["oldlace", "#fdf5e6", "rgb(253, 245, 230)", "hsl(39, 85%, 95%)"],
      ["floralwhite", "#fffaf0", "rgb(255, 250, 240)", "hsl(40, 100%, 97%)"],
      ["ivory", "#fffff0", "rgb(255, 255, 240)", "hsl(60, 100%, 97%)"],
      ["antiquewhite", "#faebd7", "rgb(250, 235, 215)", "hsl(34, 78%, 91%)"],
      ["linen", "#faf0e6", "rgb(250, 240, 230)", "hsl(30, 67%, 94%)"],
      ["lavenderblush", "#fff0f5", "rgb(255, 240, 245)", "hsl(340, 100%, 97%)"],
      ["mistyrose", "#ffe4e1", "rgb(255, 228, 225)", "hsl(6, 100%, 94%)"],
      ["gainsboro", "#dcdcdc", "rgb(220, 220, 220)", "hsl(0, 0%, 86%)"],
      ["lightgray", "#d3d3d3", "rgb(211, 211, 211)", "hsl(0, 0%, 83%)"],
      ["lightgrey", "#d3d3d3", "rgb(211, 211, 211)", "hsl(0, 0%, 83%)"],
      ["silver", "#c0c0c0", "rgb(192, 192, 192)", "hsl(0, 0%, 75%)"],
      ["darkgray", "#a9a9a9", "rgb(169, 169, 169)", "hsl(0, 0%, 66%)"],
      ["darkgrey", "#a9a9a9", "rgb(169, 169, 169)", "hsl(0, 0%, 66%)"],
      ["gray", "#808080", "rgb(128, 128, 128)", "hsl(0, 0%, 50%)"],
      ["grey", "#808080", "rgb(128, 128, 128)", "hsl(0, 0%, 50%)"],
      ["dimgray", "#696969", "rgb(105, 105, 105)", "hsl(0, 0%, 41%)"],
      ["dimgrey", "#696969", "rgb(105, 105, 105)", "hsl(0, 0%, 41%)"],
      ["lightslategray", "#778899", "rgb(119, 136, 153)", "hsl(210, 14%, 53%)"],
      ["lightslategrey", "#778899", "rgb(119, 136, 153)", "hsl(210, 14%, 53%)"],
      ["slategray", "#708090", "rgb(112, 128, 144)", "hsl(210, 13%, 50%)"],
      ["slategrey", "#708090", "rgb(112, 128, 144)", "hsl(210, 13%, 50%)"],
      ["darkslategray", "#2f4f4f", "rgb(47, 79, 79)", "hsl(180, 25%, 25%)"],
      ["darkslategrey", "#2f4f4f", "rgb(47, 79, 79)", "hsl(180, 25%, 25%)"],
      ["black", "#000000", "rgb(0, 0, 0)", "hsl(0, 0%, 0%)"],
    ],
  },
];

const toast = document.getElementById("toast");
let toastTimer = null;

function build() {
  const main = document.getElementById("cards");
  for (const family of FAMILIES) {
    const section = document.createElement("section");
    const h2 = document.createElement("h2");
    h2.append(family.name + " ", Object.assign(document.createElement("span"), { textContent: family.colours.length }));
    const grid = document.createElement("div");
    grid.className = "grid";
    for (const [name, hex, rgb, hsl] of family.colours) {
      const card = document.createElement("div");
      card.className = "card";
      card.style.setProperty("--c", hex);
      card.dataset.name = name;
      card.dataset.hex = hex;
      card.dataset.family = family.name;
      const block = document.createElement("div");
      block.className = "block";
      block.dataset.hex = hex;
      const body = document.createElement("div");
      body.className = "body";
      const title = document.createElement("div");
      title.className = "name";
      title.textContent = name;
      body.append(title);
      for (const [label, value] of [["HEX", hex], ["RGB", rgb], ["HSL", hsl]]) {
        const row = document.createElement("div");
        row.className = "code";
        row.tabIndex = 0;
        row.addEventListener("click", () => copyText(row));
        row.addEventListener("keydown", (e) => { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); copyText(row); } });
        row.append(Object.assign(document.createElement("div"), { className: "k", textContent: label }));
        row.append(Object.assign(document.createElement("div"), { className: "v", textContent: value }));
        body.append(row);
      }
      card.append(block, body);
      grid.append(card);
    }
    section.append(h2, grid);
    main.append(section);
  }
}

function copyText(box) {
  const code = box.querySelector(".v").textContent;
  function flash() {
    box.classList.add("copied");
    setTimeout(() => box.classList.remove("copied"), 900);
  }
  navigator.clipboard.writeText(code).then(() => {
    flash();
    say("copied " + code);
  }, () => {
    say("copy blocked \u2014 select the code and press Ctrl+C");
  });
}

function say(message) {
  toast.textContent = message;
  toast.className = "toast show";
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => { toast.className = "toast"; }, 1400);
}

function tools() {
  const cards = Array.from(document.querySelectorAll(".card"));
  const sections = Array.from(document.querySelectorAll("section"));
  const q = document.getElementById("q");
  const chips = document.getElementById("chips");
  const count = document.getElementById("count");
  const copyAll = document.getElementById("copyAll");
  const noMatch = document.getElementById("noMatch");
  const noMatchTerm = document.getElementById("noMatchTerm");
  let active = "all";
  const families = ["all", ...FAMILIES.map((f) => f.name)];
  const norm = (s) => s.toLowerCase().replace(/[^a-z0-9#]/g, "");
  for (const fam of families) {
    const b = document.createElement("button");
    b.type = "button";
    b.className = "chip" + (fam === "all" ? " on" : "");
    b.setAttribute("role", "tab");
    b.setAttribute("aria-selected", fam === "all" ? "true" : "false");
    b.dataset.family = fam;
    b.textContent = fam === "all" ? "All 148" : fam;
    b.addEventListener("click", () => {
      active = fam;
      for (const c of chips.children) {
        c.classList.toggle("on", c.dataset.family === fam);
        c.setAttribute("aria-selected", c.dataset.family === fam ? "true" : "false");
      }
      apply();
    });
    chips.append(b);
  }
  function apply() {
    const term = norm(q.value);
    let shown = 0;
    for (const card of cards) {
      const nm = card.dataset.name.toLowerCase();
      const hex = card.dataset.hex.toLowerCase();
      const rgb = norm(card.querySelectorAll(".code")[1].textContent);
      const okFam = active === "all" || card.dataset.family === active;
      const okTerm = !term || nm.includes(term) || hex.includes(term) || rgb.includes(term);
      const show = okFam && okTerm;
      card.classList.toggle("hide", !show);
      if (show) shown++;
    }
    for (const sec of sections) {
      sec.classList.toggle("empty", !sec.querySelector(".card:not(.hide)"));
    }
    count.textContent = shown + (shown === 1 ? " colour" : " colours");
    count.classList.toggle("zero", shown === 0);
    copyAll.disabled = shown === 0;
    noMatch.classList.toggle("show", shown === 0);
    if (shown === 0) noMatchTerm.textContent = q.value.trim() || active;
  }
  q.addEventListener("input", apply);
  q.addEventListener("keydown", (e) => { if (e.key === "Escape") { q.value = ""; apply(); } });
  copyAll.addEventListener("click", () => {
    const vis = cards.filter((c) => !c.classList.contains("hide"));
    if (!vis.length) return;
    const lines = vis.map((c) => c.dataset.hex + "  " + c.dataset.name).join("\n");
    navigator.clipboard.writeText(lines).then(() => {
      say("copied " + vis.length + " hex codes");
    }, () => {
      say("copy blocked \u2014 select the text and press Ctrl+C");
    });
  });
  apply();
}

build();
tools();
