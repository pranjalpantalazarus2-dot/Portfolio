/* ══════════════════════════════════════════════════════════════
   Pranjal Panta — Portfolio
   main.js · vanilla JS, no dependencies
   Sections: theme · nav · reveal · toast · contact form ·
             terminal · copy email / Viber · misc
   ══════════════════════════════════════════════════════════════ */
(function () {
  "use strict";

  var root = document.documentElement;
  var reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)");

  function $(sel, ctx) { return (ctx || document).querySelector(sel); }
  function $all(sel, ctx) { return Array.prototype.slice.call((ctx || document).querySelectorAll(sel)); }

  /* Read site-wide values from <meta> tags so content lives in one place */
  function meta(name) {
    var el = document.querySelector('meta[name="' + name + '"]');
    return el ? el.getAttribute("content") || "" : "";
  }
  var EMAIL = meta("contact-email") || "pingpranjalpanta@gmail.com";
  var FORM_KEY = meta("web3forms-key");

  /* ───────────────────────── Loading screen ───────────────────────── */
  var preloader = $("#preloader");
  if (preloader) {
    var loaderDone = false;
    var hidePreloader = function () {
      if (loaderDone) return;
      loaderDone = true;
      preloader.classList.add("is-done");
      root.classList.remove("is-loading");
      window.setTimeout(function () { preloader.setAttribute("hidden", ""); }, 500);
    };
    /* Always keep it visible for 3 seconds so visitors enjoy the wave animation */
    window.setTimeout(hidePreloader, 3000);
  }

  /* ───────────────────────────── Toast ───────────────────────────── */
  var toastEl = $("#toast");
  var toastTimer = null;
  function toast(message) {
    if (!toastEl) return;
    toastEl.textContent = message;
    toastEl.classList.add("is-visible");
    window.clearTimeout(toastTimer);
    toastTimer = window.setTimeout(function () {
      toastEl.classList.remove("is-visible");
    }, 2800);
  }

  /* ───────────────────────────── Theme ───────────────────────────── */
  var themeToggle = $("#themeToggle");
  var themeMeta = document.querySelector('meta[name="theme-color"]:not([media])');

  function applyTheme(theme, persist) {
    root.setAttribute("data-theme", theme);
    if (themeToggle) {
      var label = theme === "dark" ? "Switch to light theme" : "Switch to dark theme";
      themeToggle.setAttribute("aria-label", label);
      themeToggle.setAttribute("title", label);
    }
    if (themeMeta) themeMeta.setAttribute("content", theme === "dark" ? "#0d1117" : "#ffffff");
    if (persist) {
      try { localStorage.setItem("pp-theme", theme); } catch (e) {}
    }
  }

  applyTheme(root.getAttribute("data-theme") === "dark" ? "dark" : "light", false);

  if (themeToggle) {
    themeToggle.addEventListener("click", function () {
      var next = root.getAttribute("data-theme") === "dark" ? "light" : "dark";
      applyTheme(next, true);
    });
  }

  /* ───────────────────────────── Mobile nav ───────────────────────────── */
  var nav = $("#primaryNav");
  var navToggle = $("#navToggle");

  function setNav(open) {
    if (!nav || !navToggle) return;
    nav.classList.toggle("is-open", open);
    navToggle.setAttribute("aria-expanded", open ? "true" : "false");
    navToggle.setAttribute("aria-label", open ? "Close menu" : "Open menu");
    document.body.classList.toggle("nav-open", open);
  }

  if (nav && navToggle) {
    navToggle.addEventListener("click", function () {
      setNav(!nav.classList.contains("is-open"));
    });

    /* Close the menu whenever a link inside it is clicked */
    $all("a", nav).forEach(function (link) {
      link.addEventListener("click", function () { setNav(false); });
    });

    document.addEventListener("keydown", function (e) {
      if (e.key === "Escape" && nav.classList.contains("is-open")) {
        setNav(false);
        navToggle.focus();
      }
    });

    document.addEventListener("click", function (e) {
      if (!nav.classList.contains("is-open")) return;
      if (!nav.contains(e.target) && !navToggle.contains(e.target)) setNav(false);
    });

    var desktop = window.matchMedia("(min-width: 1021px)");
    var onBreakpoint = function (e) { if (e.matches) setNav(false); };
    if (desktop.addEventListener) desktop.addEventListener("change", onBreakpoint);
    else if (desktop.addListener) desktop.addListener(onBreakpoint);
  }

  /* Header border once the page is scrolled */
  var header = $("#siteHeader");
  function onScrollHeader() {
    if (header) header.classList.toggle("is-scrolled", window.scrollY > 8);
  }
  onScrollHeader();
  window.addEventListener("scroll", onScrollHeader, { passive: true });

  /* Active nav link while scrolling (scroll position based – reliable everywhere) */
  var navLinks = $all(".nav-link");
  var sectionIds = navLinks
    .map(function (a) { return a.getAttribute("href"); })
    .filter(function (h) { return h && h.charAt(0) === "#"; });

  function updateActiveNav() {
    if (!navLinks.length) return;
    var marker = window.scrollY + parseFloat(getComputedStyle(root).getPropertyValue("--nav-h") || 68) + 120;
    var current = "";
    sectionIds.forEach(function (id) {
      var el = document.querySelector(id);
      if (el && el.offsetTop <= marker) current = id;
    });
    /* Near the very bottom, highlight the last section */
    if (window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 4) {
      current = sectionIds[sectionIds.length - 1];
    }
    navLinks.forEach(function (a) {
      a.classList.toggle("is-active", a.getAttribute("href") === current);
    });
  }
  var navTick = false;
  window.addEventListener("scroll", function () {
    if (navTick) return;
    navTick = true;
    window.requestAnimationFrame(function () { updateActiveNav(); navTick = false; });
  }, { passive: true });
  window.addEventListener("resize", updateActiveNav);
  updateActiveNav();

  /* ───────────────────────────── Scroll reveal ───────────────────────────── */
  var revealEls = $all(".reveal");
  if ("IntersectionObserver" in window && !reduceMotion.matches) {
    var revealObserver = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          revealObserver.unobserve(entry.target);
        }
      });
    }, { threshold: 0.1, rootMargin: "0px 0px -6% 0px" });
    revealEls.forEach(function (el) { revealObserver.observe(el); });
  } else {
    revealEls.forEach(function (el) { el.classList.add("is-visible"); });
  }

  /* ───────────────────────────── Copy email / Viber ───────────────────────────── */
  function legacyCopy(text) {
    var area = document.createElement("textarea");
    area.value = text;
    area.setAttribute("readonly", "");
    area.style.position = "fixed";
    area.style.opacity = "0";
    document.body.appendChild(area);
    area.select();
    var ok = false;
    try { ok = document.execCommand("copy"); } catch (e) { ok = false; }
    area.remove();
    return ok;
  }

  var copyBtn = $("#copyEmailBtn");
  if (copyBtn) {
    copyBtn.addEventListener("click", function () {
      var text = copyBtn.getAttribute("data-copy") || EMAIL;
      var done = function () {
        toast("Email copied: " + text);
        copyBtn.setAttribute("title", "Copied!");
        window.setTimeout(function () { copyBtn.setAttribute("title", "Copy email"); }, 1800);
      };
      var fallback = function () {
        if (legacyCopy(text)) { done(); return; }
        window.prompt("Copy my email address:", text);
      };
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(text).then(done).catch(fallback);
      } else {
        fallback();
      }
    });
  }

  $all("[data-viber], #viberBtn").forEach(function (viberBtn) {
    viberBtn.addEventListener("click", function (e) {
      var isMobile = /Android|iPhone|iPad|iPod|Mobile/i.test(navigator.userAgent);
      if (!isMobile) {
        e.preventDefault();
        toast("Viber works best on mobile — try WhatsApp instead");
      }
    });
  });

  /* ───────────────────────────── Contact form ───────────────────────────── */
  var form = $("#contactForm");
  if (form) {
    var submitBtn = $("#cf-submit");
    var submitLabel = $(".btn-label", submitBtn);
    var statusEl = $("#formStatus");
    var sending = false;

    var fields = {
      firstName: { el: $("#cf-first"), err: $("#err-first"), test: function (v) { return v.trim().length >= 2; }, msg: "Please enter your first name." },
      lastName: { el: $("#cf-last"), err: $("#err-last"), test: function (v) { return v.trim().length >= 2; }, msg: "Please enter your last name." },
      email: { el: $("#cf-email"), err: $("#err-email"), test: function (v) { return /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v.trim()); }, msg: "Please enter a valid email address." },
      phone: { el: $("#cf-phone"), err: $("#err-phone"), optional: true, test: function (v) { return v.trim() === "" || /^[+\d][\d\s().-]{6,18}$/.test(v.trim()); }, msg: "Please enter a valid phone number, or leave it blank." },
      service: { el: $("#cf-service"), err: $("#err-service"), test: function (v) { return v.trim().length > 0; }, msg: "Please choose a topic." },
      message: { el: $("#cf-message"), err: $("#err-message"), test: function (v) { return v.trim().length >= 10; }, msg: "Please write a short message (at least 10 characters)." }
    };

    function setStatus(message, type) {
      if (!statusEl) return;
      statusEl.textContent = message || "";
      statusEl.className = "form-status" + (type ? " is-" + type : "");
    }

    function validateField(key) {
      var f = fields[key];
      var ok = f.test(f.el.value);
      var wrap = f.el.closest(".field");
      if (wrap) wrap.classList.toggle("has-error", !ok);
      f.el.setAttribute("aria-invalid", ok ? "false" : "true");
      if (f.err) f.err.textContent = ok ? "" : f.msg;
      return ok;
    }

    Object.keys(fields).forEach(function (key) {
      var f = fields[key];
      f.el.addEventListener("blur", function () { if (f.el.value || !f.optional) validateField(key); });
      f.el.addEventListener("input", function () {
        var wrap = f.el.closest(".field");
        if (wrap && wrap.classList.contains("has-error")) validateField(key);
      });
      f.el.addEventListener("change", function () {
        var wrap = f.el.closest(".field");
        if (wrap && wrap.classList.contains("has-error")) validateField(key);
      });
    });

    function setLoading(loading) {
      sending = loading;
      if (!submitBtn) return;
      submitBtn.disabled = loading;
      submitBtn.classList.toggle("is-loading", loading);
      if (submitLabel) submitLabel.textContent = loading ? "Sending…" : "Send Message";
    }

    function openMailFallback(data) {
      var subject = "[Portfolio] " + data.service + " — " + data.name;
      var body = data.message + "\n\n— " + data.name + " (" + data.email + (data.phone ? ", " + data.phone : "") + ")";
      window.location.href = "mailto:" + EMAIL + "?subject=" + encodeURIComponent(subject) + "&body=" + encodeURIComponent(body);
    }

    function handleSubmit(e) {
      if (e && e.preventDefault) e.preventDefault();
      if (sending) return;

      var firstInvalid = null;
      Object.keys(fields).forEach(function (key) {
        var ok = validateField(key);
        if (!ok && !firstInvalid) firstInvalid = fields[key].el;
      });
      if (firstInvalid) {
        firstInvalid.focus();
        setStatus("Please fix the highlighted fields and try again.", "error");
        return;
      }

      var data = {
        firstName: fields.firstName.el.value.trim(),
        lastName: fields.lastName.el.value.trim(),
        email: fields.email.el.value.trim(),
        phone: fields.phone.el.value.trim(),
        service: fields.service.el.value.trim(),
        message: fields.message.el.value.trim()
      };
      data.name = data.firstName + " " + data.lastName;

      /* Not configured yet? Open the visitor's email app instead of pretending to send. */
      if (!FORM_KEY || FORM_KEY.indexOf("YOUR_WEB3FORMS") !== -1) {
        openMailFallback(data);
        setStatus("Opening your email app with the message ready to send. If nothing happens, email me directly at " + EMAIL + ".", "info");
        return;
      }

      setLoading(true);
      setStatus("Sending your message…", "info");

      /* Abort if the network hangs so the button never stays stuck on "Sending…" */
      var controller = typeof AbortController !== "undefined" ? new AbortController() : null;
      var timeoutId = controller ? window.setTimeout(function () { controller.abort(); }, 15000) : null;

      fetch("https://api.web3forms.com/submit", {
        method: "POST",
        headers: { "Content-Type": "application/json", Accept: "application/json" },
        signal: controller ? controller.signal : undefined,
        body: JSON.stringify({
          access_key: FORM_KEY,
          from_name: "Portfolio contact form",
          subject: "[Portfolio] " + data.service + " — " + data.name,
          replyto: data.email,
          name: data.name,
          email: data.email,
          phone: data.phone,
          service: data.service,
          message: data.message,
          botcheck: ""
        })
      })
        .then(function (res) { return res.json(); })
        .then(function (result) {
          if (result && result.success) {
            form.reset();
            Object.keys(fields).forEach(function (key) {
              var wrap = fields[key].el.closest(".field");
              if (wrap) wrap.classList.remove("has-error");
              fields[key].el.setAttribute("aria-invalid", "false");
              if (fields[key].err) fields[key].err.textContent = "";
            });
            setStatus("Thanks, " + data.firstName + "! Your message was sent — I'll get back to you within 24 hours.", "success");
            toast("Message sent — thank you!");
          } else {
            throw new Error((result && result.message) || "Request failed");
          }
        })
        .catch(function () {
          setStatus("Sorry, the message couldn't be sent right now. Please email me at " + EMAIL + " or try WhatsApp.", "error");
        })
        .then(function () {
          if (timeoutId) window.clearTimeout(timeoutId);
          setLoading(false);
        });
    }

    form.addEventListener("submit", handleSubmit);
    /* Clicking the button also runs the handler directly, so the form still
       works inside sandboxed previews where native form submission is blocked */
    if (submitBtn) {
      submitBtn.addEventListener("click", function (e) {
        if (e && e.preventDefault) e.preventDefault();
        handleSubmit(e);
      });
    }
  }

  /* ───────────────────────────── Terminal ───────────────────────────── */
  var termShell = $(".terminal-shell");
  var termOutput = $("#termOutput");
  var termInput = $("#termInput");
  var termForm = $("#termForm");
  var termClear = $("#termClear");

  if (termShell && termOutput && termInput && termForm) {
    var termStart = Date.now();
    var termHistory = [];
    var termHistIdx = -1;
    var termQuiz = null;

    var QUOTES = [
      "“Security is not a product, it's a process.” — Bruce Schneier",
      "“The only secure system is the one that is powered off.” — Unknown",
      "“Amateurs hack systems, professionals hack people.” — Bruce Schneier",
      "“Networks are like puzzles — every subnet has its place.” — Pranjal"
    ];

    var QUIZ = [
      { q: "Which command shows the routing table on a Cisco router?", correct: "show ip route", options: ["show ip route", "show route", "display ip route", "ip route show"] },
      { q: "How do you enter OSPF configuration mode?", correct: "router ospf 1", options: ["router ospf 1", "ospf enable", "configure ospf", "ip ospf"] },
      { q: "Which command sets a switchport as a trunk?", correct: "switchport mode trunk", options: ["switchport mode trunk", "trunk enable", "set port trunk", "interface trunk"] },
      { q: "Which command tests basic IP connectivity?", correct: "ping", options: ["ping", "traceroute", "show ip interface", "debug ip packet"] },
      { q: "Which protocol provides loop-free layer-2 redundancy by blocking redundant ports?", correct: "STP", options: ["STP", "OSPF", "HSRP", "BGP"] },
      { q: "Which address range is private (RFC 1918)?", correct: "172.16.0.0 – 172.31.255.255", options: ["172.16.0.0 – 172.31.255.255", "172.32.0.0 – 172.63.255.255", "192.169.0.0 – 192.169.255.255", "11.0.0.0 – 11.255.255.255"] }
    ];

    function shuffle(list) {
      var a = list.slice();
      for (var i = a.length - 1; i > 0; i--) {
        var j = Math.floor(Math.random() * (i + 1));
        var t = a[i]; a[i] = a[j]; a[j] = t;
      }
      return a;
    }

    function termLine(text, cls) {
      var line = document.createElement("p");
      line.className = "t-line" + (cls ? " " + cls : "");
      line.textContent = text;
      termOutput.appendChild(line);
      termOutput.scrollTop = termOutput.scrollHeight;
      return line;
    }

    /* One line made of styled fragments: [[text, class], ...] */
    function termRich(parts, cls) {
      var line = document.createElement("p");
      line.className = "t-line" + (cls ? " " + cls : "");
      parts.forEach(function (part) {
        if (!part[0]) return;
        if (part[1]) {
          var span = document.createElement("span");
          span.className = part[1];
          span.textContent = part[0];
          line.appendChild(span);
        } else {
          line.appendChild(document.createTextNode(part[0]));
        }
      });
      termOutput.appendChild(line);
      termOutput.scrollTop = termOutput.scrollHeight;
      return line;
    }

    function quizAsk() {
      if (termQuiz.idx >= termQuiz.questions.length) {
        termLine("═══ QUIZ COMPLETE ═══", "t-info");
        termLine("Score: " + termQuiz.score + " / " + termQuiz.questions.length, termQuiz.score === termQuiz.questions.length ? "t-ok" : termQuiz.idx ? "t-warn" : "t-err");
        if (termQuiz.score === termQuiz.questions.length) termLine("Perfect score — you clearly live in the CLI.", "t-ok");
        else termLine("Type 'quiz' to try again anytime.", "t-dim");
        termQuiz = null;
        return;
      }
      var q = termQuiz.questions[termQuiz.idx];
      termRich([["Q" + (termQuiz.idx + 1) + "/" + termQuiz.questions.length + "  ", "t-info"], [q.q, "t-warn"]]);
      q.options.forEach(function (opt, i) {
        termRich([["  " + (i + 1) + ". ", "t-dim"], [opt, ""]]);
      });
      termLine("Answer with a number 1–" + q.options.length + " (or type 'exit' to quit).", "t-dim");
    }

    var COMMANDS = {
      help: function () {
        termLine("Available commands:", "t-ok");
        termRich([["  about     ", "t-cmd"], ["who I am", "t-dim"]]);
        termRich([["  skills    ", "t-cmd"], ["networking & security toolkit", "t-dim"]]);
        termRich([["  projects  ", "t-cmd"], ["featured projects", "t-dim"]]);
        termRich([["  certs     ", "t-cmd"], ["certifications snapshot", "t-dim"]]);
        termRich([["  contact   ", "t-cmd"], ["email, phone and location", "t-dim"]]);
        termRich([["  quiz      ", "t-cmd"], ["test your Cisco CLI knowledge", "t-dim"]]);
        termRich([["  quote     ", "t-cmd"], ["a random security quote", "t-dim"]]);
        termRich([["  uptime    ", "t-cmd"], ["how long you've been here", "t-dim"]]);
        termRich([["  history   ", "t-cmd"], ["commands you've typed", "t-dim"]]);
        termRich([["  clear     ", "t-cmd"], ["clear the screen", "t-dim"]]);
      },
      about: function () {
        termLine("Networking & cybersecurity student in Kathmandu, Nepal — BSc (Hons) Cybersecurity & Ethical Hacking.", "");
        termLine("I design, configure and secure networks: VLANs, OSPF, BGP, firewalls and Python tooling.", "t-dim");
      },
      skills: function () {
        termRich([["routing   ", "t-ok"], ["RIP · OSPF · EIGRP · BGP · IS-IS", ""]]);
        termRich([["switching ", "t-ok"], ["VLANs · STP · SVI · EtherChannel · MPLS", ""]]);
        termRich([["security  ", "t-ok"], ["Cisco ASA · ACLs · VPN · NAT/PAT · Wireshark", ""]]);
        termRich([["tools     ", "t-ok"], ["Packet Tracer · GNS3 · BurpSuite · Kali · FTK · Autopsy", ""]]);
        termRich([["scripting ", "t-ok"], ["Python · C++ · Cryptography", ""]]);
      },
      projects: function () {
        termLine("6 featured projects:", "t-ok");
        termLine("  1. Three-Tier Enterprise Network   — Packet Tracer lab (.pkt)", "");
        termLine("  2. Web Enumeration Tool            — Python recon tool", "");
        termLine("  3. Cisco ASA Firewall              — ACL, NAT & VPN lab (.pkt)", "");
        termLine("  4. Enterprise Networking Mini      — VLANs, DHCP, /26 subnetting (.pkt)", "");
        termLine("  5. File Encryption Tool            — Python + cryptography", "");
        termLine("  6. Password Manager                — Python + encryption", "");
        termLine("Scroll to the Projects section for links and downloads.", "t-dim");
      },
      certs: function () {
        termLine("11 certifications — highlights:", "t-ok");
        termLine("  • Digital Forensics & Incident Investigation — Red Team Leaders (Apr 2026)", "");
        termLine("  • Cisco Certified Technician (CCT) Routing & Switching — LinkedIn Learning (Mar 2026)", "");
        termLine("  • ISO/IEC 27001:2022 Lead Auditor — Mastermind (Nov 2025)", "");
        termLine("  • CCNA track: ICND1 v3, Cisco Networking Foundations, Fundamentals of Cisco Networking", "");
        termLine("See the Certifications section for all 11 with verification links.", "t-dim");
      },
      contact: function () {
        termRich([["email  ", "t-ok"], [EMAIL, ""]]);
        termRich([["phone  ", "t-ok"], ["+977 9861490159 (WhatsApp / Viber)", ""]]);
        termRich([["place  ", "t-ok"], ["Kathmandu, Nepal", ""]]);
        termLine("Or use the contact form below — I usually reply within 24 hours.", "t-dim");
      },
      quote: function () {
        termLine(QUOTES[Math.floor(Math.random() * QUOTES.length)], "t-info");
      },
      uptime: function () {
        var s = Math.floor((Date.now() - termStart) / 1000);
        var m = Math.floor(s / 60);
        termLine("Session uptime: " + (m > 0 ? m + "m " : "") + (s % 60) + "s — thanks for exploring!", "t-ok");
      },
      history: function () {
        if (!termHistory.length) { termLine("No commands yet. Type 'help' to get started.", "t-dim"); return; }
        termHistory.forEach(function (cmd, i) { termLine("  " + (i + 1) + "  " + cmd, ""); });
      },
      clear: function () {
        termOutput.textContent = "";
      },
      quiz: function () {
        termQuiz = { idx: 0, score: 0, questions: shuffle(QUIZ).map(function (item) { return { q: item.q, options: shuffle(item.options), correct: item.correct }; }) };
        termLine("═══ CISCO CLI QUIZ ═══", "t-info");
        termLine("Answer each question by typing its number (1–4).", "t-dim");
        quizAsk();
      }
    };

    function runCommand(raw) {
      var cmd = raw.trim();
      if (!cmd) return;
      var lower = cmd.toLowerCase();

      /* Echo the prompt + command */
      termRich([["visitor@pranjal", "t-ok"], [":~$ ", "t-dim"], [cmd, "t-cmd"]]);

      if (termQuiz) {
        if (lower === "exit" || lower === "quit") {
          termQuiz = null;
          termLine("Quiz ended. Type 'quiz' to start again.", "t-dim");
          return;
        }
        if (lower === "clear") {
          COMMANDS.clear();
          quizAsk();
          return;
        }
        if (Object.prototype.hasOwnProperty.call(COMMANDS, lower)) {
          termQuiz = null;
          termLine("Quiz aborted.", "t-dim");
          COMMANDS[lower]();
          return;
        }
        var q = termQuiz.questions[termQuiz.idx];
        var n = parseInt(cmd, 10);
        if (isNaN(n) || n < 1 || n > q.options.length || String(n) !== cmd.replace(/^0+(?=\d)/, "")) {
          termLine("Please answer with a number between 1 and " + q.options.length + " (or type 'exit').", "t-err");
          return;
        }
        var picked = q.options[n - 1];
        if (picked === q.correct) {
          termQuiz.score++;
          termLine("Correct!", "t-ok");
        } else {
          termLine("Not quite — the answer is: " + q.correct, "t-err");
        }
        termQuiz.idx++;
        quizAsk();
        return;
      }

      if (Object.prototype.hasOwnProperty.call(COMMANDS, lower)) {
        COMMANDS[lower]();
      } else {
        termLine("command not found: " + cmd + " — type 'help' to see available commands", "t-err");
      }
    }

    function submitTerm(raw) {
      var value = raw.trim();
      if (!value) return;
      termHistory.push(value);
      if (termHistory.length > 30) termHistory.shift();
      termHistIdx = -1;
      runCommand(value);
    }

    termForm.addEventListener("submit", function (e) {
      e.preventDefault();
      var value = termInput.value;
      termInput.value = "";
      submitTerm(value);
      termInput.focus();
    });

    termInput.addEventListener("keydown", function (e) {
      if (e.key === "Enter") {
        /* Handle Enter directly so the terminal also works in sandboxed previews */
        e.preventDefault();
        var entered = termInput.value;
        termInput.value = "";
        submitTerm(entered);
        return;
      }
      if (e.key === "ArrowUp") {
        e.preventDefault();
        if (!termHistory.length) return;
        termHistIdx = Math.min(termHistIdx + 1, termHistory.length - 1);
        termInput.value = termHistory[termHistory.length - 1 - termHistIdx];
      } else if (e.key === "ArrowDown") {
        e.preventDefault();
        if (termHistIdx <= 0) { termHistIdx = -1; termInput.value = ""; return; }
        termHistIdx--;
        termInput.value = termHistory[termHistory.length - 1 - termHistIdx];
      }
    });

    /* Clicking anywhere in the terminal focuses the prompt (unless selecting text) */
    termShell.addEventListener("click", function (e) {
      if (e.target.closest("button")) return;
      if (window.getSelection && String(window.getSelection()).length) return;
      termInput.focus();
    });

    /* Quick-command chips run immediately */
    $all("#termHints [data-cmd]").forEach(function (chip) {
      chip.addEventListener("click", function () {
        var cmd = chip.getAttribute("data-cmd");
        submitTerm(cmd);
        termInput.focus();
      });
    });

    if (termClear) {
      termClear.addEventListener("click", function () {
        termOutput.textContent = "";
        termInput.focus();
      });
    }
  }
})();
