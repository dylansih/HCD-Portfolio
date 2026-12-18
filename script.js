(function () {
  var G = {
    exchange: '<svg viewBox="0 0 48 48" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><path d="M10 19c2-7 8-11 15-11 6 0 11 3 14 8"/><path d="M39 8v8h-8"/><path d="M38 29c-2 7-8 11-15 11-6 0-11-3-14-8"/><path d="M9 40v-8h8"/></svg>',
    nest: '<svg viewBox="0 0 48 48" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"><path d="M6 24c0 10 8 16 18 16s18-6 18-16"/><path d="M11 25c0 7 6 11 13 11s13-4 13-11"/><path d="M17 26c0 3 3 5 7 5s7-2 7-5"/><circle cx="24" cy="13" r="4"/></svg>',
    shield: '<svg viewBox="0 0 48 48" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linejoin="round" stroke-linecap="round"><path d="M24 6l15 5v12c0 9-6 15-15 19-9-4-15-10-15-19V11z"/><path d="M24 14v20M16 23h16"/></svg>',
    grid: '<svg viewBox="0 0 48 48" fill="currentColor" stroke="none"><circle cx="12" cy="12" r="3.5"/><circle cx="24" cy="12" r="3.5"/><circle cx="36" cy="12" r="3.5"/><circle cx="12" cy="24" r="3.5"/><circle cx="24" cy="24" r="5.5"/><circle cx="36" cy="24" r="3.5"/><circle cx="12" cy="36" r="3.5"/><circle cx="24" cy="36" r="3.5"/><circle cx="36" cy="36" r="3.5"/></svg>',
    heat: '<svg viewBox="0 0 48 48" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><path d="M20 27V11a4 4 0 0 1 8 0v16a8 8 0 1 1-8 0z"/><path d="M24 18v14"/><circle cx="24" cy="34" r="2.5" fill="currentColor" stroke="none"/><path d="M35 12h5M35 19h5M35 26h5"/></svg>',
    cube: '<svg viewBox="0 0 48 48" aria-hidden="true"><path fill="#7c7c7c" stroke="#7c7c7c" stroke-width="0.25" stroke-linejoin="round" d="M24.0,7.0 38.7,15.5 24.0,24.0 9.3,15.5Z"/><path fill="#5a5a5a" stroke="#5a5a5a" stroke-width="0.25" stroke-linejoin="round" d="M9.3,15.5 24.0,24.0 24.0,41.0 9.3,32.5Z"/><path fill="#3c3c3c" stroke="#3c3c3c" stroke-width="0.25" stroke-linejoin="round" d="M24.0,24.0 38.7,15.5 38.7,32.5 24.0,41.0Z"/></svg>',
    cubes: '<svg viewBox="0 0 1200 900" preserveAspectRatio="xMidYMid meet" aria-hidden="true"><path fill="#7c7c7c" stroke="#7c7c7c" stroke-width="1.67" stroke-linejoin="round" d="M600.0,300.0 729.9,375.0 600.0,450.0 470.1,375.0Z"/><path fill="#5a5a5a" stroke="#5a5a5a" stroke-width="1.67" stroke-linejoin="round" d="M470.1,375.0 600.0,450.0 600.0,600.0 470.1,525.0Z"/><path fill="#3c3c3c" stroke="#3c3c3c" stroke-width="1.67" stroke-linejoin="round" d="M600.0,450.0 729.9,375.0 729.9,525.0 600.0,600.0Z"/><path fill="#7c7c7c" stroke="#7c7c7c" stroke-width="0.56" stroke-linejoin="round" d="M140.0,70.0 183.3,95.0 140.0,120.0 96.7,95.0Z"/><path fill="#5a5a5a" stroke="#5a5a5a" stroke-width="0.56" stroke-linejoin="round" d="M96.7,95.0 140.0,120.0 140.0,170.0 96.7,145.0Z"/><path fill="#3c3c3c" stroke="#3c3c3c" stroke-width="0.56" stroke-linejoin="round" d="M140.0,120.0 183.3,95.0 183.3,145.0 140.0,170.0Z"/><path fill="#7c7c7c" stroke="#7c7c7c" stroke-width="0.67" stroke-linejoin="round" d="M350.0,155.0 402.0,185.0 350.0,215.0 298.0,185.0Z"/><path fill="#5a5a5a" stroke="#5a5a5a" stroke-width="0.67" stroke-linejoin="round" d="M298.0,185.0 350.0,215.0 350.0,275.0 298.0,245.0Z"/><path fill="#3c3c3c" stroke="#3c3c3c" stroke-width="0.67" stroke-linejoin="round" d="M350.0,215.0 402.0,185.0 402.0,245.0 350.0,275.0Z"/><path fill="#7c7c7c" stroke="#7c7c7c" stroke-width="0.60" stroke-linejoin="round" d="M560.0,56.0 606.8,83.0 560.0,110.0 513.2,83.0Z"/><path fill="#5a5a5a" stroke="#5a5a5a" stroke-width="0.60" stroke-linejoin="round" d="M513.2,83.0 560.0,110.0 560.0,164.0 513.2,137.0Z"/><path fill="#3c3c3c" stroke="#3c3c3c" stroke-width="0.60" stroke-linejoin="round" d="M560.0,110.0 606.8,83.0 606.8,137.0 560.0,164.0Z"/><path fill="#7c7c7c" stroke="#7c7c7c" stroke-width="0.64" stroke-linejoin="round" d="M800.0,72.0 850.2,101.0 800.0,130.0 749.8,101.0Z"/><path fill="#5a5a5a" stroke="#5a5a5a" stroke-width="0.64" stroke-linejoin="round" d="M749.8,101.0 800.0,130.0 800.0,188.0 749.8,159.0Z"/><path fill="#3c3c3c" stroke="#3c3c3c" stroke-width="0.64" stroke-linejoin="round" d="M800.0,130.0 850.2,101.0 850.2,159.0 800.0,188.0Z"/><path fill="#7c7c7c" stroke="#7c7c7c" stroke-width="0.76" stroke-linejoin="round" d="M1040.0,132.0 1098.9,166.0 1040.0,200.0 981.1,166.0Z"/><path fill="#5a5a5a" stroke="#5a5a5a" stroke-width="0.76" stroke-linejoin="round" d="M981.1,166.0 1040.0,200.0 1040.0,268.0 981.1,234.0Z"/><path fill="#3c3c3c" stroke="#3c3c3c" stroke-width="0.76" stroke-linejoin="round" d="M1040.0,200.0 1098.9,166.0 1098.9,234.0 1040.0,268.0Z"/><path fill="#7c7c7c" stroke="#7c7c7c" stroke-width="0.80" stroke-linejoin="round" d="M120.0,378.0 182.4,414.0 120.0,450.0 57.6,414.0Z"/><path fill="#5a5a5a" stroke="#5a5a5a" stroke-width="0.80" stroke-linejoin="round" d="M57.6,414.0 120.0,450.0 120.0,522.0 57.6,486.0Z"/><path fill="#3c3c3c" stroke="#3c3c3c" stroke-width="0.80" stroke-linejoin="round" d="M120.0,450.0 182.4,414.0 182.4,486.0 120.0,522.0Z"/><path fill="#7c7c7c" stroke="#7c7c7c" stroke-width="0.67" stroke-linejoin="round" d="M320.0,540.0 372.0,570.0 320.0,600.0 268.0,570.0Z"/><path fill="#5a5a5a" stroke="#5a5a5a" stroke-width="0.67" stroke-linejoin="round" d="M268.0,570.0 320.0,600.0 320.0,660.0 268.0,630.0Z"/><path fill="#3c3c3c" stroke="#3c3c3c" stroke-width="0.67" stroke-linejoin="round" d="M320.0,600.0 372.0,570.0 372.0,630.0 320.0,660.0Z"/><path fill="#7c7c7c" stroke="#7c7c7c" stroke-width="0.87" stroke-linejoin="round" d="M900.0,392.0 967.5,431.0 900.0,470.0 832.5,431.0Z"/><path fill="#5a5a5a" stroke="#5a5a5a" stroke-width="0.87" stroke-linejoin="round" d="M832.5,431.0 900.0,470.0 900.0,548.0 832.5,509.0Z"/><path fill="#3c3c3c" stroke="#3c3c3c" stroke-width="0.87" stroke-linejoin="round" d="M900.0,470.0 967.5,431.0 967.5,509.0 900.0,548.0Z"/><path fill="#7c7c7c" stroke="#7c7c7c" stroke-width="0.56" stroke-linejoin="round" d="M1090.0,380.0 1133.3,405.0 1090.0,430.0 1046.7,405.0Z"/><path fill="#5a5a5a" stroke="#5a5a5a" stroke-width="0.56" stroke-linejoin="round" d="M1046.7,405.0 1090.0,430.0 1090.0,480.0 1046.7,455.0Z"/><path fill="#3c3c3c" stroke="#3c3c3c" stroke-width="0.56" stroke-linejoin="round" d="M1090.0,430.0 1133.3,405.0 1133.3,455.0 1090.0,480.0Z"/><path fill="#7c7c7c" stroke="#7c7c7c" stroke-width="0.56" stroke-linejoin="round" d="M160.0,740.0 203.3,765.0 160.0,790.0 116.7,765.0Z"/><path fill="#5a5a5a" stroke="#5a5a5a" stroke-width="0.56" stroke-linejoin="round" d="M116.7,765.0 160.0,790.0 160.0,840.0 116.7,815.0Z"/><path fill="#3c3c3c" stroke="#3c3c3c" stroke-width="0.56" stroke-linejoin="round" d="M160.0,790.0 203.3,765.0 203.3,815.0 160.0,840.0Z"/><path fill="#7c7c7c" stroke="#7c7c7c" stroke-width="0.62" stroke-linejoin="round" d="M470.0,734.0 518.5,762.0 470.0,790.0 421.5,762.0Z"/><path fill="#5a5a5a" stroke="#5a5a5a" stroke-width="0.62" stroke-linejoin="round" d="M421.5,762.0 470.0,790.0 470.0,846.0 421.5,818.0Z"/><path fill="#3c3c3c" stroke="#3c3c3c" stroke-width="0.62" stroke-linejoin="round" d="M470.0,790.0 518.5,762.0 518.5,818.0 470.0,846.0Z"/><path fill="#7c7c7c" stroke="#7c7c7c" stroke-width="0.56" stroke-linejoin="round" d="M740.0,730.0 783.3,755.0 740.0,780.0 696.7,755.0Z"/><path fill="#5a5a5a" stroke="#5a5a5a" stroke-width="0.56" stroke-linejoin="round" d="M696.7,755.0 740.0,780.0 740.0,830.0 696.7,805.0Z"/><path fill="#3c3c3c" stroke="#3c3c3c" stroke-width="0.56" stroke-linejoin="round" d="M740.0,780.0 783.3,755.0 783.3,805.0 740.0,830.0Z"/><path fill="#7c7c7c" stroke="#7c7c7c" stroke-width="0.71" stroke-linejoin="round" d="M990.0,656.0 1045.4,688.0 990.0,720.0 934.6,688.0Z"/><path fill="#5a5a5a" stroke="#5a5a5a" stroke-width="0.71" stroke-linejoin="round" d="M934.6,688.0 990.0,720.0 990.0,784.0 934.6,752.0Z"/><path fill="#3c3c3c" stroke="#3c3c3c" stroke-width="0.71" stroke-linejoin="round" d="M990.0,720.0 1045.4,688.0 1045.4,752.0 990.0,784.0Z"/></svg>',
    sun: '<svg viewBox="0 0 48 48" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"><path d="M12 32a12 12 0 0 1 24 0"/><path d="M5 32h38M11 39h26"/><path d="M24 8v6M8.5 16.5l4 4M39.5 16.5l-4 4"/></svg>'
  };

  var P = [
    { id: "give-and-grow", h: 222, glyph: "exchange", title: "Give & Grow",
      thumb: "images/give-and-grow/nasdaq-thumb.png", hero: "images/give-and-grow/hero-give-and-grow.jpg", heroFit: true,
      heroAlt: "Give & Grow: Nasdaq Center Mentor Rewards and Recognition Program", logo: true,
      client: "Nasdaq Entrepreneurial Center",
      line: "Founders want to mentor. What stops them is time.",
      tags: ["In-depth interviews", "Synthesis", "Live prototype tests"],
      role: "Needfinding lead", team: "3 designers, Stanford d.school", time: "4 weeks",
      methods: "In-depth interviews, empathy maps, 2x2s, journey maps, live prototype tests",
      lede: 'Founders already want to mentor. What stops them is time.', full: true },
    { id: "whats-nest", h: 24, glyph: "nest", title: "What's Nest",
      thumb: "images/whats-nest/thumb.png", hero: "images/whats-nest/hero.jpg",
      heroAlt: "What's Nest home screen on a desktop monitor, with hands at the keyboard",
      client: "Stanford d.school",
      line: "An app for mothers whose children have just left home.",
      tags: ["Interviews", "Personas", "Figma prototype"],
      role: "Design lead", team: "3 designers, Stanford d.school", time: "Fall 2025",
      methods: "Interviews, clustering, empathy map, 2x2s, journey map, prototype tests",
      lede: "For new empty nesters, belonging didn't come from meeting more people. It came from having someone to care for.", full: true },
    { id: "larp", h: 152, glyph: "shield", title: "Moccasins: LARP",
      thumb: "images/larp/thumb.jpg?v=202612061644", hero: "images/larp/hero-full.jpg?v=202612061645", pageHero: "images/larp/hero.jpg?v=202612061645", pageHeroAlt: "A homemade foam sword resting on a purple team vest on park grass at golden hour",
      heroAlt: "A homemade foam sword resting on a purple team vest on park grass at golden hour",
      client: "Stanford d.school",
      line: "Immersion with a live-action role-play community.",
      tags: ["Immersion", "Observation", "Interviews"],
      role: "Co-researcher", team: "2 designers, Stanford d.school", time: "Fall 2026",
      methods: "Observation, interviews, synthesis, frameworks, insight translation, needs hierarchy",
      lede: "An immersion study of a Bay Area live-action role-play community, through interviews and playing alongside its players.", full: true },
    { id: "student-study", h: 280, glyph: "grid", title: "College student study", status: "In progress",
      thumb: "images/student-study/thumb.png?v=202611192255", hero: "images/student-study/hero.png?v=202611192255", pixel: true,
      heroAlt: "The man and woman pixel characters from the Wander game, standing side by side",
      client: "Personal project",
      line: "A self-directed needfinding project with college students.",
      tags: ["Interviews"],
      role: "Sole researcher", team: "1", time: "Ongoing",
      methods: "Interviews, synthesis, frameworks, insight translation, design principles, solutions",
      lede: "A self-directed needfinding project with college students." },
    { id: "sunrise", h: 44, glyph: "sun", title: "Sunrise Senior Living",
      thumb: "images/sunrise/thumb.png", hero: "images/sunrise/hero.png", heroFit: true, heroBg: "#ffffff", logo: true,
      heroAlt: "Sunrise Senior Living logo",
      client: "Sunrise Senior Living",
      line: "What freedom means to RV travelers in later life.",
      tags: ["Field research"],
      role: "Research lead", team: "3 designers, Stanford d.school", time: "Fall 2026",
      methods: "Interviews, synthesis, frameworks, insight, needs hierarchy, design principles, solutions",
      lede: "What freedom means to RV travelers, and what it tells Sunrise about reaching people earlier.", full: true },
    { id: "santa-clara", h: 10, glyph: "heat", title: "Santa Clara County",
      thumb: "images/santa-clara/thumb.png", hero: "images/santa-clara/hero.png", heroFit: true, heroBg: "#ffffff", logo: true,
      heroAlt: "Santa Clara County Public Health logo",
      client: "Santa Clara County Department of Public Health",
      line: "Reducing deaths and hospitalizations during heat waves.",
      tags: ["Desk research", "Systems design"],
      role: "Research lead", team: "3 designers, Stanford d.school", time: "Fall 2026",
      methods: "Interviews, desk research, stakeholder map, service design blueprint, synthesis, prototyping, user testing",
      lede: "Who looks after the people who build our shelter from the heat? A study of outdoor construction workers in Santa Clara County.", full: true },
    /* Not a case study: a link out to the physical design portfolio. Always last. */
    { id: "physical", ext: "https://dylansih.com", h: 0, glyph: "cube", heroGlyph: "cubes", title: "Physical Design Portfolio",
      client: "dylansih.com",
      line: "Product design, fabrication and architectural work." }
  ];

  /* Display order: finished projects first, most recent at the top; anything
     still in progress sits at the bottom until it's done. Removing a project's
     status moves it up into its chronological spot automatically. */
  var ORDER = ["sunrise", "santa-clara", "student-study", "larp", "give-and-grow", "whats-nest"];
  P.sort(function (a, b) { return (!!a.ext - !!b.ext) || (!!a.status - !!b.status) || (ORDER.indexOf(a.id) - ORDER.indexOf(b.id)); });
  var CASES = P.filter(function (p) { return !p.ext; });

  var stack = document.getElementById("stack");
  var panel = document.getElementById("panel");
  var active = P[0];
  function esc(s) { return String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;"); }
  function byId(id) { for (var i = 0; i < P.length; i++) if (P[i].id === id) return P[i]; return null; }

  document.getElementById("count").textContent = CASES.length;
  stack.innerHTML = P.map(function (p, i) {
    var href = p.ext ? p.ext + '" target="_blank" rel="noopener' : '#' + p.id;
    return '<li><a class="card' + (p.ext ? " ext" : "") + '" href="' + href + '" data-id="' + p.id + '" style="--i:' + i + ';--h:' + p.h + '">' +
      '<span class="thumb' + (p.logo ? " logo" : "") + (p.pixel ? " pixel" : "") + (p.ext ? " cube" : "") + '">' + (p.thumb ? '<img src="' + p.thumb + '" alt="">' : G[p.glyph]) + '</span>' +
      '<span style="min-width:0"><span class="card-title">' + esc(p.title) + '</span>' +
      '<span class="card-line">' + (p.status ? '<span class="status">' + p.status + '</span> · ' : '') + esc(p.line) + '</span></span></a></li>';
  }).join("");

  function previewHTML(p) {
    if (p.ext) return '<div class="preview">' +
      '<div class="preview-tile cubes">' + G[p.heroGlyph] + '</div>' +
      '<div class="preview-text"><div><span class="label">' + esc(p.client) + '</span>' +
      '<h2>' + esc(p.title) + '</h2><p>' + esc(p.line) + '</p></div>' +
      '<a class="open" href="' + p.ext + '" target="_blank" rel="noopener">View Work <span aria-hidden="true">↗</span></a></div></div>';
    return '<div class="preview" style="--h:' + p.h + '">' +
      '<div class="preview-tile' + (p.heroFit ? " fit" : "") + (p.pixel ? " pixel" : "") + '"' + (p.heroBg ? ' style="--fitbg:' + p.heroBg + '"' : '') + '>' + (p.hero ? '<img src="' + p.hero + '" alt="' + esc(p.heroAlt || "") + '">' : G[p.glyph]) + '</div>' +
      '<div class="preview-text"><div><span class="label">' + esc(p.client) + '</span>' +
      '<h2>' + esc(p.title) + '</h2><p>' + esc(p.line) + '</p></div>' +
      '<a class="open" href="#' + p.id + '">' + (p.status ? "View Progress" : "Read Case Study") + ' <span aria-hidden="true">→</span></a></div></div>';
  }

  var TEMPLATE_SECTIONS = ["Context and user group", "Research", "Synthesis", "Insight", "Needs", "Solution, prototyping and result, where they apply"];
  function caseHTML(p) {
    var idx = CASES.indexOf(p), next = CASES[(idx + 1) % CASES.length];
    var body;
    if (p.full) {
      body = document.getElementById("tpl-" + p.id).innerHTML;
    } else {
      body = '<section class="sec"><h2>Write-up</h2><div class="body"><p class="todo">This case study is still in progress.</p>' +
        '<ul class="needs">' + (p.sections || TEMPLATE_SECTIONS).map(function (s) { return '<li class="todo">' + s + '</li>'; }).join("") + '</ul></div></section>';
    }
    return '<article class="case" style="--h:' + p.h + '">' +
      '<a class="back" href="#home">← All projects</a>' +
      '<header class="case-head"><span class="label">' + esc(p.client) + (p.status ? ' · <span class="status">' + p.status + '</span>' : '') + '</span>' +
      '<h1>' + esc(p.title) + '</h1><p class="lede">' + p.lede + '</p>' +
      '<dl class="meta"><div><dt>My role</dt><dd>' + esc(p.role) + '</dd></div><div><dt>Team</dt><dd>' + esc(p.team) + '</dd></div>' +
      '<div><dt>Timeline</dt><dd>' + esc(p.time) + '</dd></div><div><dt>Methods</dt><dd>' + esc(p.methods) + '</dd></div></dl></header>' +
      (p.pageHero ? '<figure class="hero"><img src="' + p.pageHero + '" alt="' + esc(p.pageHeroAlt || "") + '"></figure>'
       : p.hero ? '<figure class="hero' + (p.heroFit ? " fit" : "") + (p.pixel ? " pixel" : "") + '"' + (p.heroBg ? ' style="--fitbg:' + p.heroBg + '"' : '') + '><img src="' + p.hero + '" alt="' + esc(p.heroAlt || "") + '"></figure>'
                : '<figure class="ph tall">Hero image for ' + esc(p.title) + '</figure>') + body +
      '<div class="next"><a href="#home">All projects</a><a href="#' + next.id + '">Next: ' + esc(next.title) + ' →</a></div></article>';
  }

  function setCurrent(id) {
    var cards = stack.querySelectorAll(".card");
    for (var i = 0; i < cards.length; i++) {
      if (cards[i].getAttribute("data-id") === id) cards[i].setAttribute("aria-current", "page");
      else cards[i].removeAttribute("aria-current");
    }
  }

  var peek = document.createElement("div");
  peek.className = "peek";
  peek.hidden = true;
  peek.setAttribute("aria-hidden", "true");
  document.body.appendChild(peek);

  /* Scroll animation: content starts slightly small and transparent, then
     grows to full size as it enters view (the "scale, slow" setting). */
  var io = null;
  function reveal(root) {
    if (io) { io.disconnect(); io = null; }
    if (!("IntersectionObserver" in window) || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    io = new IntersectionObserver(function (entries) {
      entries.forEach(function (e) {
        if (e.isIntersecting) { e.target.classList.add("in"); io.unobserve(e.target); }
      });
    }, { threshold: 0.05, rootMargin: "0px 0px -5% 0px" });
    var els = root.querySelectorAll(".case-head > *, .hero, .case > .ph, .sec > h2, .sec .body > *, .interviewee, .next");
    for (var i = 0; i < els.length; i++) { els[i].classList.add("reveal"); io.observe(els[i]); }
  }


  /* ---------- Analysis cluster ----------
     Blocks repel each other and the walls so they spread evenly; a short-range
     constraint keeps a gap between neighbors. Hovering (or focusing/tapping) a
     block grows it to a readable card; the rest shrink a little and make room. */
  var clusters = [];
  function initClusters(root) {
    clusters.forEach(function (c) { c.stop(); });
    clusters = [];
    var els = root.querySelectorAll("[data-cluster]");
    for (var i = 0; i < els.length; i++) clusters.push(makeCluster(els[i]));
  }
  function makeCluster(box) {
    var reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    var blks = [].slice.call(box.querySelectorAll(".blk"));
    var GAP = 7, PAD = 10, R = 100, frames = 0, raf = 0, idle = 0, open = null, W = 0, H = 0, bw = 0, bh = 0;
    var B = blks.map(function (el) { return { el: el, x: 0, y: 0, vx: 0, vy: 0, w: 0, h: 0, tw: 0, th: 0, fh: 0 }; });
    function measure() {
      W = box.clientWidth; H = box.clientHeight;
      R = Math.sqrt(W * H / B.length) * 1.15;
      bw = W < 520 ? Math.min(96, (W - 2 * PAD - 2 * GAP) / 3.5) : Math.max(84, Math.min(124, W / 6)); bh = W < 520 ? 38 : 46;
      var fw = W < 560 ? W - 2 * PAD : Math.min(300, W - 2 * PAD);
      var probe = document.createElement("div");
      probe.className = "blk-f"; probe.style.cssText = "position:absolute;visibility:hidden;opacity:0;width:" + fw + "px;inset:auto";
      box.appendChild(probe);
      B.forEach(function (b) { probe.textContent = b.el.querySelector(".blk-f").textContent; b.fw = fw; b.fh = Math.min(H - 2 * PAD, probe.offsetHeight + 2); });
      box.removeChild(probe);
      // Resting label: the first three words if they fit, else two, else one.
      var sp = document.createElement("span");
      sp.className = "blk-s"; sp.style.cssText = "position:absolute;visibility:hidden;width:auto;left:0;right:auto";
      box.appendChild(sp);
      var room = bw - 2 * parseFloat(getComputedStyle(sp).paddingLeft) - 1;
      B.forEach(function (b) {
        var full = b.el.querySelector(".blk-f").textContent, words = full.split(/\s+/), label = full;
        if (words.length > 3 || (sp.textContent = full, sp.offsetWidth - 2 * parseFloat(getComputedStyle(sp).paddingLeft) > room)) {
          for (var k = Math.min(3, words.length); k >= 1; k--) {
            label = words.slice(0, k).join(" ").replace(/[.,;:\u201d]+$/, "") + "\u2026";
            sp.textContent = label;
            if (sp.offsetWidth - 2 * parseFloat(getComputedStyle(sp).paddingLeft) <= room) break;
          }
        }
        b.el.querySelector(".blk-s").textContent = label;
      });
      box.removeChild(sp);
    }
    function targets() {
      var s = open ? 0.82 : 1;
      B.forEach(function (b) {
        if (b === open) { b.tw = b.fw; b.th = b.fh; } else { b.tw = bw * s; b.th = bh * s; }
      });
    }
    function place() {
      var cols = Math.max(1, Math.round(Math.sqrt(B.length * W / H))), rows = Math.ceil(B.length / cols);
      B.forEach(function (b, i) {
        var c = i % cols, r = Math.floor(i / cols);
        b.x = (c + 0.5 + (r % 2 ? 0.25 : -0.25)) * W / cols + (Math.random() - 0.5) * 6;
        b.y = (r + 0.5) * H / rows + (Math.random() - 0.5) * 6;
        b.w = b.tw; b.h = b.th; b.vx = b.vy = 0;
      });
    }
    function step() {
      var n = B.length, i, j, a, b;
      // Forces cool off after each interaction so the cluster comes to rest quickly.
      var T = frames < 50 ? 1 : Math.max(0, 1 - (frames - 50) / 70);
      for (i = 0; i < n; i++) { b = B[i]; b.w += (b.tw - b.w) * 0.22; b.h += (b.th - b.h) * 0.22; }
      // Short-range repulsion (neighbors only, like a fluid rather than charges)
      // spreads the blocks evenly instead of piling them against the walls.
      for (i = 0; i < n; i++) for (j = i + 1; j < n; j++) {
        a = B[i]; b = B[j];
        var dx = (b.x - a.x) * 0.8, dy = b.y - a.y, d = Math.sqrt(dx * dx + dy * dy) || 0.01;
        if (d >= R) continue;
        var f = 0.9 * T * (1 - d / R), fx = f * dx / d, fy = f * dy / d, ma = a === open ? 0 : 1, mb = b === open ? 0 : 1;
        a.vx -= fx * ma; a.vy -= fy * ma; b.vx += fx * mb; b.vy += fy * mb;
      }
      for (i = 0; i < n; i++) {
        b = B[i];
        if (b === open) { b.vx = b.vy = 0; b.px = b.x; b.py = b.y; continue; }
        var r2 = R / 2, l = b.x - b.w / 2 - PAD, rr = W - PAD - b.x - b.w / 2, tp = b.y - b.h / 2 - PAD, bt = H - PAD - b.y - b.h / 2;
        if (l < r2) b.vx += 0.9 * T * (1 - Math.max(0, l) / r2);
        if (rr < r2) b.vx -= 0.9 * T * (1 - Math.max(0, rr) / r2);
        if (tp < r2) b.vy += 0.9 * T * (1 - Math.max(0, tp) / r2);
        if (bt < r2) b.vy -= 0.9 * T * (1 - Math.max(0, bt) / r2);
        b.vx *= 0.8; b.vy *= 0.8;
        b.px = b.x; b.py = b.y;
        b.x += b.vx; b.y += b.vy;
      }
      // Hard constraints: keep a gap between every pair and stay inside the box.
      for (var it = 0; it < 10; it++) {
        for (i = 0; i < n; i++) for (j = i + 1; j < n; j++) {
          a = B[i]; b = B[j];
          var sw = (a.w + b.w) / 2 + GAP, sh = (a.h + b.h) / 2 + GAP, dx = b.x - a.x, dy = b.y - a.y;
          if (Math.abs(dx) >= sw || Math.abs(dy) >= sh) continue;
          var wa = a === open ? 0 : 1, wb = b === open ? 0 : 1, t = wa + wb;
          if (!t) continue;
          // Four ways to separate (b right/left/below/above a). Take the shortest
          // one that keeps both blocks inside the box, so nothing gets pinned
          // against a wall or the open card.
          var opts = [[sw - dx, 0], [-(sw + dx), 0], [0, sh - dy], [0, -(sh + dy)]], best = null, bestD = 1e9, any = null, anyD = 1e9;
          for (var q = 0; q < 4; q++) {
            var mx = opts[q][0], my = opts[q][1], d = Math.abs(mx) + Math.abs(my);
            var nax = a.x - mx * wa / t, nay = a.y - my * wa / t, nbx = b.x + mx * wb / t, nby = b.y + my * wb / t;
            var ok = nax >= PAD + a.w / 2 - 0.5 && nax <= W - PAD - a.w / 2 + 0.5 && nay >= PAD + a.h / 2 - 0.5 && nay <= H - PAD - a.h / 2 + 0.5 &&
                     nbx >= PAD + b.w / 2 - 0.5 && nbx <= W - PAD - b.w / 2 + 0.5 && nby >= PAD + b.h / 2 - 0.5 && nby <= H - PAD - b.h / 2 + 0.5;
            if (ok && d < bestD) { bestD = d; best = q; }
            if (d < anyD) { anyD = d; any = q; }
          }
          var o = opts[best === null ? any : best];
          a.x -= o[0] * wa / t; a.y -= o[1] * wa / t; b.x += o[0] * wb / t; b.y += o[1] * wb / t;
        }
        for (i = 0; i < n; i++) {
          b = B[i];
          b.x = Math.min(W - PAD - b.w / 2, Math.max(PAD + b.w / 2, b.x));
          b.y = Math.min(H - PAD - b.h / 2, Math.max(PAD + b.h / 2, b.y));
        }
      }
      // Velocity follows where the constraints actually let each block go,
      // so pushing against a neighbor doesn't build up and keep it jittering.
      for (i = 0; i < n; i++) { b = B[i]; if (b.px !== undefined) { b.vx = b.x - b.px; b.vy = b.y - b.py; if (Math.abs(b.vx) < 0.02) b.vx = 0; if (Math.abs(b.vy) < 0.02) b.vy = 0; } }
      // Anything still jammed (e.g. a row pinned against a wall) gets a small
      // nudge, mostly across the jam, so it can slip past its neighbors.
      for (i = 0; i < n; i++) for (j = i + 1; j < n; j++) {
        a = B[i]; b = B[j];
        if (Math.abs(b.x - a.x) >= (a.w + b.w) / 2 + GAP - 0.5 || Math.abs(b.y - a.y) >= (a.h + b.h) / 2 + GAP - 0.5) continue;
        var c = a === open ? b : b === open ? a : (Math.random() < 0.5 ? a : b);
        if (c === open) continue;
        var jx = c.x - (c === a ? b.x : a.x), jy = c.y - (c === a ? b.y : a.y);
        c.vx += (jx >= 0 ? 1 : -1) * (0.6 + Math.random() * 1.2) * (Math.abs(jx) < Math.abs(jy) ? 1 : 0.3);
        c.vy += (jy > 0 || (jy === 0 && Math.random() < 0.5) ? 1 : -1) * (0.6 + Math.random() * 1.2) * (Math.abs(jy) <= Math.abs(jx) ? 1 : 0.3);
      }
    }
    function draw() {
      B.forEach(function (b) {
        b.el.style.width = b.w.toFixed(1) + "px"; b.el.style.height = b.h.toFixed(1) + "px";
        b.el.style.transform = "translate(" + (b.x - b.w / 2).toFixed(1) + "px," + (b.y - b.h / 2).toFixed(1) + "px)";
      });
    }
    function energy() {
      var e = 0; B.forEach(function (b) { e += Math.abs(b.vx) + Math.abs(b.vy) + Math.abs(b.tw - b.w) + Math.abs(b.th - b.h); }); return e;
    }
    function frame() {
      step(); draw();
      if (energy() < 0.6) { if (++idle > 20) { raf = 0; return; } } else idle = 0;
      if (++frames > 360) { raf = 0; return; }  // never animate for more than ~6s per interaction
      raf = requestAnimationFrame(frame);
    }
    function kick() {
      if (reduce) { for (var k = 0; k < 240; k++) { B.forEach(function (b) { b.w = b.tw; b.h = b.th; }); step(); } draw(); return; }
      idle = 0; frames = 0; if (!raf) raf = requestAnimationFrame(frame);
    }
    function setOpen(b) {
      if (open === b) return;
      if (open) open.el.classList.remove("open");
      open = b;
      if (b) b.el.classList.add("open");
      targets(); kick();
    }
    // Mouse: hover opens. Touch: tap opens, tap again (or tap elsewhere) closes. Keyboard: focus opens.
    var lastDown = 0, lastType = "mouse";
    box.addEventListener("pointerdown", function (e) {
      lastDown = Date.now(); lastType = e.pointerType;
      if (e.target === box) setOpen(null);
    });
    B.forEach(function (b) {
      b.el.addEventListener("pointerenter", function (e) { if (e.pointerType === "mouse") setOpen(b); });
      b.el.addEventListener("pointerleave", function (e) { if (e.pointerType === "mouse" && open === b) setOpen(null); });
      b.el.addEventListener("focus", function () { if (Date.now() - lastDown > 600) setOpen(b); });
      b.el.addEventListener("blur", function () { if (open === b) setOpen(null); });
      b.el.addEventListener("click", function () { setOpen(open === b && lastType !== "mouse" ? null : b); });
    });
    measure(); targets(); place();
    for (var k = 0; k < 400; k++) step();
    draw();
    var ro = window.ResizeObserver ? new ResizeObserver(function () {
      var w0 = W, h0 = H; measure(); targets();
      if (w0 && (W !== w0 || H !== h0)) { B.forEach(function (b) { b.x *= W / w0; b.y *= H / h0; }); }
      kick();
    }) : null;
    if (ro) ro.observe(box);
    return { stop: function () { if (raf) cancelAnimationFrame(raf); raf = 0; if (ro) ro.disconnect(); } };
  }


  /* ---------- Scaled embeds ----------
     A wide prototype is rendered at its native size inside the laptop frame and
     scaled down to fit, so it keeps its desktop layout at any panel width. */
  var scaleObs = [];
  function initScaleFrames(root) {
    scaleObs.forEach(function (o) { o.disconnect(); });
    scaleObs = [];
    var els = root.querySelectorAll("[data-scale-frame]");
    for (var i = 0; i < els.length; i++) (function (el) {
      var native = +el.getAttribute("data-scale-frame") || 1024;
      var fit = function () { el.style.setProperty("--s", (el.clientWidth / native).toFixed(4)); };
      fit();
      if (window.ResizeObserver) { var o = new ResizeObserver(fit); o.observe(el); scaleObs.push(o); }
    })(els[i]);
  }

  var reading = false;
  function route() {
    var p = byId(location.hash.slice(1));
    if (p && p.ext) p = null;
    reading = !!p;
    document.body.classList.toggle("reading", reading);
    if (p) { panel.innerHTML = caseHTML(p); setCurrent(p.id); active = p; reveal(panel); initClusters(panel); initScaleFrames(panel); }
    else { initClusters(document.createElement('div')); panel.innerHTML = previewHTML(active); setCurrent(null); }
    peek.hidden = true;
    panel.scrollTop = 0;
    if (window.matchMedia("(max-width: 620px)").matches) window.scrollTo(0, 0);
  }

  function hover(e) {
    var a = e.target.closest ? e.target.closest(".card") : null;
    if (!a) return;
    var p = byId(a.getAttribute("data-id"));
    if (!p) return;
    if (reading) {
      /* With a case study open, hovering another tab previews it on top; the
         case study underneath keeps its place and returns when the cursor leaves. */
      if (p === active) { peek.hidden = true; return; }
      if (peek.getAttribute("data-id") !== p.id) { peek.innerHTML = previewHTML(p); peek.setAttribute("data-id", p.id); }
      peek.hidden = false;
      return;
    }
    if (p !== active) { active = p; panel.innerHTML = previewHTML(p); }
  }
  function unhover() { peek.hidden = true; }
  stack.addEventListener("mouseover", hover);
  stack.addEventListener("focusin", hover);
  stack.addEventListener("mouseleave", unhover);
  stack.addEventListener("focusout", unhover);
  /* Card stack: three cards rest in view, the rest wait as a deck at the bottom
     edge and rise into place as the column scrolls. */
  var index = document.querySelector(".index"), who = document.querySelector(".who");
  var cards = stack.querySelectorAll(".card");
  var RESERVE = 84, PEEK = 34, SHRINK = 0.17, GAP = 8;
  function wide() { return !window.matchMedia("(max-width: 620px)").matches; }
  function updateStack() {
    if (!wide()) return;
    var CH = index.clientHeight, st = index.scrollTop, n = cards.length, depth = [], i;
    /* depth: how many card slots a card sits below the resting line (0 = in the list) */
    for (i = 0; i < n; i++) {
      var h = cards[i].offsetHeight;
      depth[i] = Math.max(0, (cards[i].offsetTop - st - (CH - h - RESERVE)) / (h + GAP));
    }
    for (i = 0; i < n; i++) {
      var c = cards[i], d = depth[i], H = c.offsetHeight;
      var nat = c.offsetTop - st, floor = CH - H - RESERVE;
      if (d > 0) {
        var pos = floor + PEEK * Math.min(d, 3);
        c.style.transform = "translateY(" + (pos - nat) + "px) scale(" + Math.max(0.4, 1 - SHRINK * d) + ")";
        c.style.opacity = String(Math.max(0, Math.min(1, 3 - d)));
      } else {
        c.style.transform = "";
        c.style.opacity = "";
      }
      /* a card darkens while another card is tucked underneath it */
      var under = i + 1 < n ? Math.min(depth[i + 1], 1) : 0;
      c.style.setProperty("--t", (under * (1 - 0.6 * Math.min(d, 1))).toFixed(3));
      c.style.zIndex = String(20 - i);
    }
  }
  function layoutStack() {
    who.style.minHeight = "";
    stack.style.paddingBottom = "";
    if (!wide()) {
      for (var i = 0; i < cards.length; i++) {
        cards[i].style.transform = ""; cards[i].style.zIndex = ""; cards[i].style.opacity = "";
        cards[i].style.removeProperty("--t");
      }
      return;
    }
    stack.style.paddingBottom = "48px";
    /* Rest with up to three full cards; if the window is too short for three,
       settle on two (or one) so no card is caught halfway into the deck. */
    for (var k = Math.min(2, cards.length - 1); k >= 0; k--) {
      var delta = (index.clientHeight - cards[k].offsetHeight - RESERVE) - cards[k].offsetTop;
      if (delta >= 0 || k === 0) {
        if (delta > 0) who.style.minHeight = (who.offsetHeight + delta) + "px";
        break;
      }
    }
    updateStack();
  }
  index.addEventListener("scroll", updateStack, { passive: true });
  window.addEventListener("resize", layoutStack);
  if (document.fonts && document.fonts.ready) document.fonts.ready.then(layoutStack);
  layoutStack();

  window.addEventListener("hashchange", route);
  route();
})();
