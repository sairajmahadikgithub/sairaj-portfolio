/* ============================================================
   SAIRAJ MAHADIK — PORTFOLIO INTERACTIONS
   Preloader · particles · cursor · typing · reveal · counters
   tilt · magnetic buttons · nav · back-to-top
   ============================================================ */
(function () {
  "use strict";

  var reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  /* ---------- Preloader ---------- */
  window.addEventListener("load", function () {
    setTimeout(function () {
      var pre = document.getElementById("preloader");
      if (pre) pre.classList.add("done");
      document.querySelectorAll(".hero .reveal").forEach(function (el, i) {
        setTimeout(function () { el.classList.add("visible"); }, 90 * i);
      });
    }, reduceMotion ? 0 : 700);
  });
  /* Fallback in case load already fired or hangs */
  setTimeout(function () {
    var pre = document.getElementById("preloader");
    if (pre && !pre.classList.contains("done")) pre.classList.add("done");
  }, 4000);

  /* ---------- Particle constellation canvas ---------- */
  var canvas = document.getElementById("particle-canvas");
  if (canvas && !reduceMotion) {
    var ctx = canvas.getContext("2d");
    var particles = [];
    var mouse = { x: null, y: null };
    var COLORS = ["0,229,160", "56,189,248", "124,77,255"];

    function resize() {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
      buildParticles();
    }

    function buildParticles() {
      var count = Math.min(110, Math.floor((canvas.width * canvas.height) / 16000));
      particles = [];
      for (var i = 0; i < count; i++) {
        particles.push({
          x: Math.random() * canvas.width,
          y: Math.random() * canvas.height,
          vx: (Math.random() - 0.5) * 0.4,
          vy: (Math.random() - 0.5) * 0.4,
          r: Math.random() * 1.8 + 0.6,
          c: COLORS[Math.floor(Math.random() * COLORS.length)]
        });
      }
    }

    function tick() {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      for (var i = 0; i < particles.length; i++) {
        var p = particles[i];
        p.x += p.vx; p.y += p.vy;
        if (p.x < 0 || p.x > canvas.width) p.vx *= -1;
        if (p.y < 0 || p.y > canvas.height) p.vy *= -1;

        ctx.beginPath();
        ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
        ctx.fillStyle = "rgba(" + p.c + ",0.75)";
        ctx.fill();

        for (var j = i + 1; j < particles.length; j++) {
          var q = particles[j];
          var dx = p.x - q.x, dy = p.y - q.y;
          var d2 = dx * dx + dy * dy;
          if (d2 < 16000) {
            ctx.beginPath();
            ctx.moveTo(p.x, p.y); ctx.lineTo(q.x, q.y);
            ctx.strokeStyle = "rgba(" + p.c + "," + (0.14 * (1 - d2 / 16000)) + ")";
            ctx.lineWidth = 1;
            ctx.stroke();
          }
        }

        if (mouse.x !== null) {
          var mdx = p.x - mouse.x, mdy = p.y - mouse.y;
          var md2 = mdx * mdx + mdy * mdy;
          if (md2 < 26000) {
            ctx.beginPath();
            ctx.moveTo(p.x, p.y); ctx.lineTo(mouse.x, mouse.y);
            ctx.strokeStyle = "rgba(0,229,160," + (0.3 * (1 - md2 / 26000)) + ")";
            ctx.stroke();
          }
        }
      }
      requestAnimationFrame(tick);
    }

    window.addEventListener("resize", resize);
    window.addEventListener("mousemove", function (e) { mouse.x = e.clientX; mouse.y = e.clientY; });
    window.addEventListener("mouseout", function () { mouse.x = null; mouse.y = null; });
    resize();
    tick();
  }

  /* ---------- Custom cursor ---------- */
  var dot = document.getElementById("cursor-dot");
  var ring = document.getElementById("cursor-ring");
  if (dot && ring && window.matchMedia("(hover: hover) and (pointer: fine)").matches) {
    var mx = -100, my = -100, rx = -100, ry = -100;
    document.addEventListener("mousemove", function (e) {
      mx = e.clientX; my = e.clientY;
      dot.style.transform = "translate(" + (mx - 3.5) + "px," + (my - 3.5) + "px)";
    });
    (function follow() {
      rx += (mx - rx) * 0.16;
      ry += (my - ry) * 0.16;
      ring.style.transform = "translate(" + (rx - 19) + "px," + (ry - 19) + "px)";
      requestAnimationFrame(follow);
    })();
    document.querySelectorAll("a, button, [data-tilt], [data-magnetic]").forEach(function (el) {
      el.addEventListener("mouseenter", function () { ring.classList.add("hovering"); });
      el.addEventListener("mouseleave", function () { ring.classList.remove("hovering"); });
    });
  }

  /* ---------- Typing effect ---------- */
  var typeEl = document.getElementById("hero-type");
  if (typeEl) {
    var phrases = [
      "Full-Stack AI Developer",
      "Prompt Engineer @ Zensar × NVIDIA",
      "Hybrid RAG & LLM Integration",
      "FastAPI · React · SQL Builder",
      "MCA Student · CGPA 8.5/10"
    ];
    var pi = 0, ci = 0, deleting = false;
    if (reduceMotion) {
      typeEl.textContent = phrases[0];
    } else {
      (function type() {
        var word = phrases[pi];
        typeEl.textContent = word.slice(0, ci);
        if (!deleting) {
          if (ci < word.length) { ci++; setTimeout(type, 62); }
          else { deleting = true; setTimeout(type, 1700); }
        } else {
          if (ci > 0) { ci--; setTimeout(type, 30); }
          else { deleting = false; pi = (pi + 1) % phrases.length; setTimeout(type, 320); }
        }
      })();
    }
  }

  /* ---------- Reveal on scroll ---------- */
  var io = new IntersectionObserver(function (entries) {
    entries.forEach(function (entry) {
      if (entry.isIntersecting) {
        entry.target.classList.add("visible");
        io.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12 });
  document.querySelectorAll(".reveal").forEach(function (el) {
    if (el.closest(".hero")) return; /* hero handled after preloader */
    io.observe(el);
  });

  /* ---------- Animated counters ---------- */
  var cio = new IntersectionObserver(function (entries) {
    entries.forEach(function (entry) {
      if (!entry.isIntersecting) return;
      var el = entry.target;
      cio.unobserve(el);
      var target = parseFloat(el.getAttribute("data-target"));
      var decimals = parseInt(el.getAttribute("data-decimals") || "0", 10);
      if (reduceMotion) { el.textContent = decimals ? target.toFixed(decimals) : Math.round(target).toLocaleString("en-IN"); return; }
      var t0 = null;
      function step(ts) {
        if (!t0) t0 = ts;
        var progress = Math.min((ts - t0) / 1600, 1);
        var eased = 1 - Math.pow(1 - progress, 3);
        var value = target * eased;
        el.textContent = decimals
          ? value.toFixed(decimals)
          : Math.round(value).toLocaleString("en-IN");
        if (progress < 1) requestAnimationFrame(step);
      }
      requestAnimationFrame(step);
    });
  }, { threshold: 0.4 });
  document.querySelectorAll(".counter").forEach(function (el) { cio.observe(el); });

  /* ---------- 3D tilt cards ---------- */
  if (!reduceMotion && window.matchMedia("(hover: hover)").matches) {
    document.querySelectorAll("[data-tilt]").forEach(function (card) {
      card.addEventListener("mousemove", function (e) {
        var rect = card.getBoundingClientRect();
        var px = (e.clientX - rect.left) / rect.width;
        var py = (e.clientY - rect.top) / rect.height;
        var rx = (py - 0.5) * -3;
        var ry = (px - 0.5) * 4;
        card.style.transform = "perspective(900px) rotateX(" + rx + "deg) rotateY(" + ry + "deg) translateY(-3px)";
        if (card.classList.contains("project-card")) {
          card.style.setProperty("--mx", (px * 100) + "%");
          card.style.setProperty("--my", (py * 100) + "%");
        }
      });
      card.addEventListener("mouseleave", function () {
        card.style.transform = "";
      });
    });
  }

  /* ---------- Magnetic buttons ---------- */
  if (!reduceMotion && window.matchMedia("(hover: hover)").matches) {
    document.querySelectorAll("[data-magnetic]").forEach(function (el) {
      el.addEventListener("mousemove", function (e) {
        var rect = el.getBoundingClientRect();
        var x = e.clientX - rect.left - rect.width / 2;
        var y = e.clientY - rect.top - rect.height / 2;
        el.style.transform = "translate(" + x * 0.1 + "px," + y * 0.1 + "px)";
      });
      el.addEventListener("mouseleave", function () { el.style.transform = ""; });
    });
  }

  /* ---------- Nav: scrolled state, active link, mobile menu ---------- */
  var nav = document.getElementById("nav");
  var progress = document.getElementById("scroll-progress");
  var backTop = document.getElementById("back-to-top");
  var navLinks = Array.prototype.slice.call(document.querySelectorAll(".nav-link"));

  function onScroll() {
    var y = window.scrollY || document.documentElement.scrollTop;
    if (nav) nav.classList.toggle("scrolled", y > 40);
    if (progress) {
      var h = document.documentElement.scrollHeight - window.innerHeight;
      progress.style.width = (h > 0 ? (y / h) * 100 : 0) + "%";
    }
    if (backTop) backTop.classList.toggle("show", y > 600);

    var current = "";
    document.querySelectorAll("section[id]").forEach(function (sec) {
      if (y >= sec.offsetTop - 160) current = sec.getAttribute("id");
    });
    navLinks.forEach(function (l) {
      l.classList.toggle("active", l.getAttribute("href") === "#" + current);
    });
  }
  window.addEventListener("scroll", onScroll, { passive: true });
  onScroll();

  if (backTop) backTop.addEventListener("click", function () { window.scrollTo({ top: 0, behavior: "smooth" }); });

  var toggle = document.getElementById("nav-toggle");
  var linksBox = document.getElementById("nav-links");
  if (toggle && linksBox) {
    toggle.addEventListener("click", function () {
      var open = linksBox.classList.toggle("open");
      toggle.classList.toggle("open", open);
      toggle.setAttribute("aria-expanded", String(open));
    });
    linksBox.querySelectorAll("a").forEach(function (a) {
      a.addEventListener("click", function () {
        linksBox.classList.remove("open");
        toggle.classList.remove("open");
        toggle.setAttribute("aria-expanded", "false");
      });
    });
  }

  /* ---------- Stagger reveals inside grids ---------- */
  document.querySelectorAll(".skills-grid > *, .stats-grid > *, .cert-grid > *, .ach-grid > *, .projects-grid > *, .edu-grid > *").forEach(function (el, i) {
    el.style.transitionDelay = (Math.min(i, 5) * 0.08) + "s";
  });

  /* ---------- Tilt/parallax exit safety: clear transforms on resize ---------- */
  window.addEventListener("resize", function () {
    document.querySelectorAll("[data-tilt], [data-magnetic]").forEach(function (el) {
      el.style.transform = "";
    });
  });
})();

/* ============================================================
   AI PORTFOLIO COPILOT — citation-first assistant
   Offline retrieval over the portfolio's own knowledge base
   with abstention when confidence is low. Optional Google
   Gemini key upgrades answers to live LLM mode (still grounded
   in the same context, with citations and abstention).
   ============================================================ */
(function () {
  "use strict";

  var KB = [
    {
      section: "#about", label: "About",
      text: "Sairaj Pratap Mahadik is a Full-Stack AI Developer and MCA student (CGPA 8.5/10) from Pune, Maharashtra, India. He works with Python, C++, JavaScript, SQL, PHP, HTML5 and CSS3, and specializes in LLM integration, Hybrid RAG, prompt engineering, and cloud deployment. He has built and deployed production-ready AI applications, including a citation-first Hybrid RAG system and an e-governance portal achieving 94.3% OCR accuracy.",
      answer: "Sairaj is a Full-Stack AI Developer and MCA student (CGPA 8.5/10) based in Pune, India. He builds production-ready AI applications — his work spans LLM integration, Hybrid RAG, prompt engineering, REST APIs, and cloud deployment — and he has shipped systems like a citation-first Hybrid RAG platform and an e-governance portal with 94.3% OCR accuracy."
    },
    {
      section: "#experience", label: "Experience",
      text: "Zensar Technologies Limited, Kharadi, Pune — Prompt Engineer (Robotics Data Annotation), Nov 2026 to present, Client NVIDIA. Robotics video analysis and action recognition to build high-precision training datasets supporting NVIDIA robotics AI models. Action timestamp labeling, object tracking, classification, spatial reasoning across complex movement sequences. Annotation accuracy, edge-case resolution, structured technical documentation, strict quality benchmarks.",
      answer: "Sairaj works at Zensar Technologies (Kharadi, Pune) as a Prompt Engineer in Robotics Data Annotation, serving Client NVIDIA since Nov 2026. He performs robotics video analysis and action recognition to build high-precision training datasets for NVIDIA robotics AI models — including action timestamp labeling, object tracking, classification, and spatial reasoning — while maintaining strict annotation accuracy, edge-case resolution, and structured technical documentation."
    },
    {
      section: "#projects", label: "Projects — Hybrid RAG",
      text: "CiteGuard citation-first Hybrid RAG system, 2026. ChromaDB vector search plus BM25 keyword retrieval fused via Reciprocal Rank Fusion RRF for high-precision document question answering. Zero-hallucination abstention guardrail blocks LLM calls whenever retrieval confidence falls below threshold. Real-time Server-Sent Events SSE streaming with clickable inline citations [1][2] in a responsive React split pane UI. Containerized Docker deployment to Vercel frontend and Render backend. Python FastAPI React.js Tailwind CSS Google Gemini AI.",
      answer: "His flagship project is CiteGuard — a citation-first Hybrid RAG system. It fuses ChromaDB vector search with BM25 keyword retrieval using Reciprocal Rank Fusion (RRF) for high-precision document Q&A, and includes a zero-hallucination abstention guardrail that blocks LLM calls when retrieval confidence falls below threshold. Answers stream in real time via Server-Sent Events (SSE) with clickable inline citations, served through a responsive React split-pane UI, containerized with Docker and deployed to Vercel + Render."
    },
    {
      section: "#projects", label: "Projects — PlayPulse AI",
      text: "PlayPulse AI App Review Intelligence and Reply Copilot platform, 2026. Single-origin full-stack web app deployed on Render that ingests Google Play Store reviews via URL package extraction, deduplicates them in SQLite, provides offline demo dataset fallback. Google Gemini API classification for sentiment topic urgency spam and multilingual text English Hindi Marathi Hinglish with deterministic heuristic fallback. One to two star crash spike alerts and competitor comparison. Read-only compliance-first Reply Copilot manual Play Console workflow. TF-IDF cosine similarity RAG chatbot with exact review citations and abstention, verified by 29 passing pytest tests. Python FastAPI React.js Tailwind CSS SQLite SQLAlchemy scikit-learn.",
      answer: "He also built PlayPulse AI — an App Review Intelligence & Reply Copilot platform. It ingests Google Play Store reviews (via URL/package extraction), deduplicates them in SQLite, and classifies them with the Google Gemini API across sentiment, topic, urgency, spam, and multilingual text (EN/HI/MR/Hinglish), with a deterministic heuristic fallback. It adds crash-spike alerts, competitor comparison, and a compliance-first read-only Reply Copilot, plus a TF-IDF + cosine-similarity RAG chatbot with exact review citations — verified by 29 passing pytest tests."
    },
    {
      section: "#projects", label: "Projects — OCR Portal",
      text: "E-governance document portal OCR digitization pipeline. Digitizes government document workflows with Tesseract OCR and OpenCV preprocessing, skew correction noise cleanup, field-level validation, structured persistence into MySQL with normalized schemas, PHP server layer exposing REST-style endpoints for document intake and status tracking. Achieved 94.3 percent end-to-end extraction accuracy across real scanned document batches.",
      answer: "Sairaj also built an e-governance document portal with an OCR digitization pipeline — Tesseract OCR plus OpenCV preprocessing (skew correction, noise cleanup), field-level validation, normalized MySQL storage, and a PHP REST-style server layer. It achieved 94.3% end-to-end extraction accuracy on real scanned document batches."
    },
    {
      section: "#projects", label: "Projects — Portfolio Copilot",
      text: "Portfolio AI copilot is the citation-first chatbot embedded on this website. Zero-backend mini-RAG answering recruiter questions using retrieval over its own portfolio knowledge base. Token-overlap retrieval scoring with dynamic confidence threshold. Abstention instead of guessing. Streaming answers with clickable citation pills that scroll to the exact source section. Optional Google Gemini live mode grounded in the same context with the API key kept client-side in localStorage. Graceful degradation: LLM failure falls back to offline retrieval. JavaScript vanilla DOM.",
      answer: "The Portfolio AI Copilot is the citation-first chatbot embedded on this very site — a zero-backend mini-RAG built in vanilla JavaScript. It runs token-overlap retrieval scoring over the portfolio's own knowledge base with a dynamic confidence threshold, abstains when unsure instead of guessing, streams answers with clickable citation pills that scroll to the source section, and supports an optional grounded Google Gemini live mode with graceful fallback to offline retrieval."
    },
    {
      section: "#skills", label: "Skills",
      text: "Programming languages: Python, C++, JavaScript, SQL, PHP, HTML5, CSS3. Frameworks and libraries: FastAPI, React.js, Flask, Tailwind CSS, Bootstrap, OpenCV, Tesseract OCR. AI and generative AI: Hybrid RAG, Reciprocal Rank Fusion RRF, prompt engineering, LLMs, Google Gemini AI, OpenAI API, ChromaDB, BM25. Databases and APIs: MySQL, SQLite, REST API development, Server-Sent Events SSE. Tools and cloud: Git, GitHub, Docker, Vercel, Render, VS Code.",
      answer: "His stack: Python, C++, JavaScript, SQL, PHP, HTML5, CSS3; frameworks like FastAPI, React.js, Flask, Tailwind CSS, Bootstrap, OpenCV, and Tesseract OCR; GenAI skills spanning Hybrid RAG, RRF fusion, prompt engineering, LLMs, Google Gemini AI, the OpenAI API, ChromaDB, and BM25; databases/APIs including MySQL, SQLite, REST APIs, and SSE; and tooling across Git, GitHub, Docker, Vercel, Render, and VS Code."
    },
    {
      section: "#education", label: "Education",
      text: "Education: MCA Master of Computer Applications at Yashoda Technical Campus Satara, CGPA 8.5 out of 10, 2025 to 2027. BCA Bachelor of Computer Applications at Dhananjayrao Gadgil College of Commerce Satara, CGPA 9.38 out of 10, 2021 to 2024.",
      answer: "Sairaj is pursuing his MCA at Yashoda Technical Campus, Satara (2025–2027) with a CGPA of 8.5/10, after completing his BCA at Dhananjayrao Gadgil College of Commerce, Satara (2021–2024) with a CGPA of 9.38/10."
    },
    {
      section: "#education", label: "Certifications",
      text: "Certifications: AWS Generative AI Developer AIP-C01 Architecting GenAI Solutions RPG Zensar 2026. Google Associate Cloud Engineer Google Cloud Overview RPG Zensar 2026. Generative AI Foundation OutSkill 2026. SQL Advanced HackerRank 2025. Software Engineer Intern HackerRank 2025.",
      answer: "His certifications include AWS Generative AI Developer (AIP-C01) — Architecting GenAI Solutions (RPG/Zensar, 2026), Google Associate Cloud Engineer — Google Cloud Overview (RPG/Zensar, 2026), Generative AI Foundation (OutSkill, 2026), SQL Advanced (HackerRank, 2025), and Software Engineer Intern (HackerRank, 2025)."
    },
    {
      section: "#education", label: "Achievements",
      text: "Achievements: HackVega 2.0 nationwide hackathon myCareernet HirePro 2026, competed nationally alongside 47000+ participants across India. 3rd place C C++ coding competition DGCC College Satara 2024. Runner-up C C++ coding competition KBP College Satara 2023.",
      answer: "He competed in HackVega 2.0, a nationwide hackathon (myCareernet/HirePro, 2026), alongside 47,000+ participants across India; took 3rd place in a C/C++ coding competition at DGCC College, Satara (2024); and was runner-up in a C/C++ competition at KBP College, Satara (2023)."
    },
    {
      section: "#contact", label: "Contact",
      text: "Contact Sairaj: email sairajmahadik2003@gmail.com, phone +91 9307293998, Pune Maharashtra India. LinkedIn linkedin.com/in/sairaj-mahadik. GitHub github.com/sairajmahadikgithub. Website sairajmahadikgithub.github.io. He is available for opportunities.",
      answer: "You can reach Sairaj at sairajmahadik2003@gmail.com or +91 93072 93998, and he's based in Pune, Maharashtra, India. LinkedIn: linkedin.com/in/sairaj-mahadik · GitHub: github.com/sairajmahadikgithub · Website: sairajmahadikgithub.github.io. He is open to opportunities — the email button in the contact section opens a prefilled mail draft."
    }
  ];

  var STOP = { "a":1, "an":1, "the":1, "is":1, "are":1, "was":1, "of":1, "in":1, "at":1, "on":1, "to":1, "and":1, "or":1, "for":1, "with":1, "his":1, "he":1, "her":1, "has":1, "have":1, "did":1, "does":1, "do":1, "what":0, "which":0, "how":0, "who":0, "tell":1, "me":1, "about":0, "sairaj":1, "your":1, "you":1, "can":1, "i":1, "am":1, "it":1, "that":1, "this":1, "please":1, "any":1, "all":1, "by":1, "from":1, "s":1, "has":1 };

  function tokens(str) {
    return (str.toLowerCase().match(/[a-z0-9+#.]+/g) || [])
      .map(function (t) { return t.replace(/\.$/, ""); })
      .filter(function (t) { return t.length > 1 && !STOP[t]; });
  }

  function scoreEntry(queryToks, entry) {
    var text = " " + entry.text.toLowerCase() + " ";
    var score = 0;
    queryToks.forEach(function (t) {
      if (text.indexOf(" " + t) !== -1) score += 1;
      if (entry.label.toLowerCase().indexOf(t) !== -1) score += 1.5;
    });
    return score;
  }

  var el = function (id) { return document.getElementById(id); };
  var panel = el("copilot");
  var body = el("copilot-body");
  var textInput = el("copilot-text");
  var settingsPanel = el("copilot-settings");
  var modeNote = el("copilot-mode-note");
  var modeLabel = el("copilot-mode-label");
  if (!panel || !body || !textInput) return;

  var KEY_STORAGE = "copilot-gemini-key";
  var busy = false;

  function getMode() {
    try { return localStorage.getItem(KEY_STORAGE) ? "gemini" : "offline"; }
    catch (e) { return "offline"; }
  }
  function refreshModeUi() {
    var mode = getMode();
    if (modeNote) modeNote.textContent = "Current mode: " + (mode === "gemini" ? "live LLM (Gemini, grounded)" : "offline retrieval");
    if (modeLabel) modeLabel.textContent = mode === "gemini" ? "Gemini-powered · grounded in portfolio" : "citation-first · abstains when unsure";
  }
  refreshModeUi();

  /* ---------- UI helpers ---------- */
  function addMsg(role, html) {
    var wrap = document.createElement("div");
    wrap.className = "msg " + role;
    var bubble = document.createElement("div");
    bubble.className = "msg-bubble";
    bubble.innerHTML = html;
    wrap.appendChild(bubble);
    body.appendChild(wrap);
    body.scrollTop = body.scrollHeight;
    return bubble;
  }

  function addTyping() {
    var wrap = document.createElement("div");
    wrap.className = "msg bot";
    wrap.innerHTML = '<div class="msg-bubble"><span class="typing-dots"><span></span><span></span><span></span></span></div>';
    body.appendChild(wrap);
    body.scrollTop = body.scrollHeight;
    return wrap;
  }

  function escapeHtml(s) {
    return s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
  }

  function citesHtml(entries) {
    return '<span class="cites-row"><br>Sources: ' + entries.map(function (e) {
      return '<span class="cite-pill" data-target="' + e.section + '">[' + e.label + ']</span>';
    }).join(" ") + "</span>";
  }

  function streamAnswer(html, done) {
    /* Stream plain text char-by-char, then swap in rich HTML (citations). */
    var wrap = document.createElement("div");
    wrap.className = "msg bot";
    var bubble = document.createElement("div");
    bubble.className = "msg-bubble";
    wrap.appendChild(bubble);
    body.appendChild(wrap);
    body.scrollTop = body.scrollHeight;

    var tmp = document.createElement("div");
    tmp.innerHTML = html;
    var plain = tmp.textContent || "";
    var reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduce) { bubble.innerHTML = html; body.scrollTop = body.scrollHeight; if (done) done(); return; }

    var i = 0;
    (function step() {
      i = Math.min(plain.length, i + 3);
      bubble.textContent = plain.slice(0, i);
      body.scrollTop = body.scrollHeight;
      if (i < plain.length) setTimeout(step, 12);
      else { bubble.innerHTML = html; body.scrollTop = body.scrollHeight; if (done) done(); }
    })();
  }

  /* ---------- Citation pills scroll to sections ---------- */
  body.addEventListener("click", function (e) {
    var pill = e.target.closest ? e.target.closest(".cite-pill") : null;
    if (!pill) return;
    var target = document.querySelector(pill.getAttribute("data-target"));
    if (target) target.scrollIntoView({ behavior: "smooth", block: "start" });
  });

  /* ---------- Offline retrieval answer ---------- */
  function offlineAnswer(query) {
    var q = tokens(query);
    var ranked = KB.map(function (entry) {
      return { entry: entry, score: scoreEntry(q, entry) };
    }).sort(function (a, b) { return b.score - a.score; });

    var best = ranked[0];
    var threshold = Math.max(1, Math.ceil(q.length * 0.34));

    if (!best || best.score < threshold) {
      return {
        abstain: true,
        html: "I can only answer from Sairaj's verified portfolio content, and I don't have a confident match for that. "
          + "Try asking about his <strong>skills</strong>, <strong>NVIDIA work</strong>, <strong>CiteGuard projects</strong>, "
          + "<strong>education</strong>, <strong>certifications</strong>, or <strong>contact details</strong> — "
          + "or reach him directly at sairajmahadik2003@gmail.com.",
        cites: [{ section: "#contact", label: "Contact" }]
      };
    }

    var picks = [best.entry];
    if (ranked[1] && ranked[1].score >= best.score * 0.8 && best.score >= 2) picks.push(ranked[1].entry);
    var html = picks.map(function (p) { return escapeHtml(p.answer); }).join("\n\n") + citesHtml(picks);
    return { abstain: false, html: html, context: picks };
  }

  /* ---------- Optional Gemini live mode ---------- */
  function geminiAnswer(query, offline) {
    var key = "";
    try { key = localStorage.getItem(KEY_STORAGE) || ""; } catch (e) {}
    if (!key) return Promise.resolve(offline);

    var context = KB.map(function (e, i) {
      return "[" + e.label + "]\n" + e.text;
    }).join("\n\n");

    var prompt =
      "You are the portfolio copilot for Sairaj Pratap Mahadik. Answer the visitor's question using ONLY the portfolio context below. " +
      "Be concise and enthusiastic but factual — no invented details. At the end, list the section labels you used in brackets, e.g. [Projects — Hybrid RAG]. " +
      "If the context does not contain the answer, reply exactly: I don't have that in Sairaj's portfolio, but you can ask him directly at sairajmahadik2003@gmail.com.\n\n" +
      "PORTFOLIO CONTEXT:\n" + context + "\n\nVISITOR QUESTION: " + query;

    return fetch("https://generativelanguage.googleapis.com/v1beta/models/gemini-2.0-flash:generateContent?key=" + encodeURIComponent(key), {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        contents: [{ role: "user", parts: [{ text: prompt }] }],
        generationConfig: { temperature: 0.4, maxOutputTokens: 320 }
      })
    }).then(function (res) {
      if (!res.ok) throw new Error("HTTP " + res.status);
      return res.json();
    }).then(function (data) {
      var parts = data && data.candidates && data.candidates[0] && data.candidates[0].content && data.candidates[0].content.parts;
      var textOut = parts && parts[0] && parts[0].text ? parts[0].text.trim() : "";
      if (!textOut) throw new Error("empty");
      var used = offline.context && offline.context.length ? offline.context : KB.slice(0, 1);
      return { abstain: offline.abstain, html: escapeHtml(textOut) + citesHtml(used), gemini: true };
    }).catch(function () {
      var fallback = JSON.parse(JSON.stringify(offline));
      fallback.html += "<br><small>(Gemini call failed — answered offline.)</small>";
      return fallback;
    });
  }

  /* ---------- Conversation flow ---------- */
  function respond(query) {
    if (busy) return;
    busy = true;
    addMsg("user", escapeHtml(query));
    var typing = addTyping();
    var offline = offlineAnswer(query);

    var produce = (getMode() === "gemini") ? geminiAnswer(query, offline) : Promise.resolve(offline);
    var rm = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    setTimeout(function () {
      produce.then(function (result) {
        if (typing.parentNode) typing.parentNode.removeChild(typing);
        streamAnswer(result.html, function () { busy = false; });
        if (rm) busy = false;
      });
    }, rm ? 0 : 500);
  }

  function send() {
    var q = (textInput.value || "").trim();
    if (!q) return;
    textInput.value = "";
    respond(q);
  }

  el("copilot-send").addEventListener("click", send);
  textInput.addEventListener("keydown", function (e) {
    if (e.key === "Enter") send();
  });
  document.querySelectorAll("#copilot-chips button").forEach(function (btn) {
    btn.addEventListener("click", function () { respond(btn.getAttribute("data-q")); });
  });

  el("copilot-launcher").addEventListener("click", function () {
    var willOpen = !panel.classList.contains("open");
    panel.classList.toggle("open", willOpen);
    panel.setAttribute("aria-hidden", String(!willOpen));
    if (willOpen) setTimeout(function () { textInput.focus(); }, 350);
  });
  el("copilot-close").addEventListener("click", function () {
    panel.classList.remove("open");
    panel.setAttribute("aria-hidden", "true");
  });

  var settingsBtn = el("copilot-settings-btn");
  settingsBtn.addEventListener("click", function () {
    settingsPanel.hidden = !settingsPanel.hidden;
    if (!settingsPanel.hidden) {
      var keyInput = el("copilot-key");
      try { keyInput.value = localStorage.getItem(KEY_STORAGE) || ""; } catch (e) {}
      keyInput.focus();
    }
  });
  el("copilot-key-save").addEventListener("click", function () {
    var keyInput = el("copilot-key");
    var val = (keyInput.value || "").trim();
    try {
      if (val) localStorage.setItem(KEY_STORAGE, val);
      else localStorage.removeItem(KEY_STORAGE);
    } catch (e) {}
    refreshModeUi();
    settingsPanel.hidden = true;
    addMsg("bot", val
      ? "Gemini key saved in this browser only. Live LLM mode is on — answers stay grounded in the portfolio context with citations."
      : "Key cleared. Back to fully offline retrieval mode.");
  });

  /* Gentle attention ping disappears once the copilot is opened. */
  var launcher = el("copilot-launcher");
  var ping = launcher.querySelector(".copilot-ping");
  launcher.addEventListener("click", function () { if (ping) ping.style.display = "none"; });
})();

