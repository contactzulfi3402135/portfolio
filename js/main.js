/* The Index — one synced system.
   Number, list, preview and progress all read the same scroll position:
   ScrollTrigger (on the Lenis clock) decides which entry is active;
   setActive() rolls the clip-masked number, swaps the film, moves the
   count. If the CDN libraries fail, an IntersectionObserver fallback
   drives the same setActive(). Films only load and play near the
   viewport, and never autoplay under prefers-reduced-motion. */
(function () {
  "use strict";

  var reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  var email = (window.SITE && window.SITE.email) || "hello@zulfiqarali.tech";
  var contra = (window.SITE && window.SITE.contra) || "https://contra.com/zulfiqar_ali_z0afwtvh";
  var projects = window.PROJECTS || [];

  /* ---- Config: contact identity from the one spot ---- */
  document.querySelectorAll("[data-email]").forEach(function (el) { el.textContent = email; });
  document.querySelectorAll("[data-email-link]").forEach(function (el) { el.href = "mailto:" + email; });
  document.querySelectorAll("[data-contra-link]").forEach(function (el) { el.href = contra; });

  /* ---- Render the index from the data file ---- */
  var entriesEl = document.getElementById("entries");
  var stageFilm = document.getElementById("stageFilm");
  var numberCol = document.getElementById("numberCol");
  var stageNow = document.getElementById("stageNow");
  var progressFill = document.getElementById("progressFill");
  var grid = document.querySelector(".index-grid");
  var pad2 = function (n) { return (n < 10 ? "0" : "") + n; };

  numberCol.innerHTML = projects.map(function (_, i) {
    return "<span>" + pad2(i + 1) + "</span>";
  }).join("");
  document.querySelector(".stage-count").lastChild.textContent = " / " + pad2(projects.length);

  var stageMedia = []; // {poster, video} per project
  projects.forEach(function (p, i) {
    // Entry
    var article = document.createElement("article");
    article.className = "entry";
    article.id = "project-" + (i + 1);
    article.innerHTML =
      '<div class="entry-inner">' +
        '<span class="entry-num">' + pad2(i + 1) + "</span>" +
        '<p class="entry-meta"><strong>' + p.kind + "</strong> · " + p.place + "</p>" +
        '<h3 class="entry-name">' + p.name + "</h3>" +
        '<figure class="entry-media">' +
          '<img src="' + p.still + '" alt="' + p.stillAlt + '" loading="lazy">' +
          '<video muted loop playsinline preload="none" poster="' + p.still +
            '" data-src="' + p.film + '" aria-label="' + p.name + ' — silent cover film"></video>' +
        "</figure>" +
        '<p class="entry-claim">' + p.claim + "</p>" +
        '<p class="entry-story">' + p.story + "</p>" +
        '<p class="entry-links">' +
          '<a href="' + p.live + '" target="_blank" rel="noopener">Visit the live site</a>' +
          '<a class="secondary" href="' + p.study + '" target="_blank" rel="noopener">Read the case study</a>' +
        "</p>" +
      "</div>";
    entriesEl.appendChild(article);

    // Stage media (desktop)
    var poster = document.createElement("img");
    poster.className = "poster";
    poster.src = p.still;
    poster.alt = "";
    var video = document.createElement("video");
    video.muted = true; video.loop = true; video.playsInline = true;
    video.preload = "none"; video.poster = p.still;
    video.dataset.src = p.film;
    video.setAttribute("aria-hidden", "true");
    stageFilm.appendChild(poster);
    stageFilm.appendChild(video);
    stageMedia.push({ poster: poster, video: video });
  });

  var entries = Array.prototype.slice.call(entriesEl.querySelectorAll(".entry"));

  /* ---- Film loading: only when near, only the mode in use ---- */
  function loadVideo(v) {
    if (v.dataset.src && !v.src) { v.src = v.dataset.src; v.load(); }
  }
  var stageMode = function () { return window.innerWidth >= 1024; };

  /* ---- The sync ---- */
  var active = -1;
  function setActive(i) {
    if (i === active) return;
    active = i;
    grid.classList.add("has-active");
    numberCol.style.transform = "translateY(-" + i + "em)";
    stageNow.textContent = pad2(i + 1);
    entries.forEach(function (e, j) { e.classList.toggle("is-active", j === i); });
    stageMedia.forEach(function (m, j) {
      var on = j === i;
      m.poster.classList.toggle("is-on", on);
      if (on && !reduced && stageMode()) {
        loadVideo(m.video);
        var tryPlay = function () { m.video.classList.add("is-on"); var pr = m.video.play(); if (pr) pr.catch(function () {}); };
        if (m.video.readyState >= 2) tryPlay();
        else m.video.addEventListener("loadeddata", tryPlay, { once: true });
      } else {
        m.video.classList.remove("is-on");
        m.video.pause();
      }
    });
  }

  function setProgress(p) {
    progressFill.style.transform = "scaleX(" + Math.max(0, Math.min(1, p)) + ")";
  }

  var indexSection = document.querySelector(".index-section");
  var hasGsap = typeof window.gsap !== "undefined" && typeof window.ScrollTrigger !== "undefined";

  /* Lenis on the GSAP clock — one clock for the whole page */
  var lenis = null;
  if (!reduced && typeof window.Lenis !== "undefined") {
    lenis = new window.Lenis({ lerp: 0.1, syncTouch: false });
    if (hasGsap) {
      lenis.on("scroll", window.ScrollTrigger.update);
      window.gsap.ticker.add(function (t) { lenis.raf(t * 1000); });
      window.gsap.ticker.lagSmoothing(0);
    } else {
      var rafLenis = function (t) { lenis.raf(t); requestAnimationFrame(rafLenis); };
      requestAnimationFrame(rafLenis);
    }
  }

  if (hasGsap && !reduced) {
    window.gsap.registerPlugin(window.ScrollTrigger);
    entries.forEach(function (entry, i) {
      window.ScrollTrigger.create({
        trigger: entry,
        start: "top center",
        end: "bottom center",
        onToggle: function (self) { if (self.isActive) setActive(i); }
      });
    });
    window.ScrollTrigger.create({
      trigger: indexSection,
      start: "top bottom",
      end: "bottom top",
      onUpdate: function (self) { setProgress(self.progress); }
    });
  } else {
    /* Fallback: same sync, observer-driven */
    var io = new IntersectionObserver(function (obs) {
      obs.forEach(function (o) {
        if (o.isIntersecting) setActive(entries.indexOf(o.target));
      });
    }, { rootMargin: "-42% 0px -42% 0px" });
    entries.forEach(function (e) { io.observe(e); });

    var ticking = false;
    window.addEventListener("scroll", function () {
      if (ticking) return; ticking = true;
      requestAnimationFrame(function () {
        var r = indexSection.getBoundingClientRect();
        var total = r.height - window.innerHeight * 0.4;
        var done = Math.min(Math.max(-r.top + window.innerHeight * 0.6, 0), total);
        setProgress(total > 0 ? done / total : 0);
        ticking = false;
      });
    }, { passive: true });
  }
  setActive(0);
  setProgress(0);

  /* ---- Inline films (narrow screens): play on screen, pause off ---- */
  var inlineVideos = entriesEl.querySelectorAll(".entry-media video");
  if (reduced) {
    inlineVideos.forEach(function (v) { v.controls = true; v.preload = "metadata"; });
    stageMedia.forEach(function (m) { m.video.remove(); });
  } else {
    var vio = new IntersectionObserver(function (obs) {
      obs.forEach(function (o) {
        var v = o.target;
        if (o.isIntersecting) {
          if (stageMode()) return; // stage carries the film on desktop
          loadVideo(v);
          var img = v.parentNode.querySelector("img");
          v.addEventListener("loadeddata", function () {
            v.classList.add("ready");
            if (img) img.style.display = "none";
          }, { once: true });
          var pr = v.play(); if (pr) pr.catch(function () {});
        } else { v.pause(); }
      });
    }, { rootMargin: "20% 0px", threshold: 0.15 });
    inlineVideos.forEach(function (v) { vio.observe(v); });
  }

  /* ---- Enquiry form: real validation, then a composed email ---- */
  var form = document.getElementById("enquiryForm");
  function check(id, errId, ok) {
    var field = document.getElementById(id);
    var err = document.getElementById(errId);
    field.setAttribute("aria-invalid", ok ? "false" : "true");
    err.hidden = ok;
    return ok;
  }
  form.addEventListener("submit", function (ev) {
    ev.preventDefault();
    var name = document.getElementById("fName").value.trim();
    var from = document.getElementById("fEmail").value.trim();
    var project = document.getElementById("fProject").value.trim();
    var budget = document.getElementById("fBudget").value;
    var ok = true;
    ok = check("fName", "eName", name.length > 1) && ok;
    ok = check("fEmail", "eEmail", /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(from)) && ok;
    ok = check("fProject", "eProject", project.length > 3) && ok;
    if (!ok) return;
    var body =
      project + "\n\nBudget: " + budget + "\n\n— " + name + " (" + from + ")";
    window.location.href =
      "mailto:" + email +
      "?subject=" + encodeURIComponent("Project enquiry — " + name) +
      "&body=" + encodeURIComponent(body);
  });
})();
