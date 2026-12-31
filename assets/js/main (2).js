/* EverGreen — interactions
   No dependencies. Everything degrades to a readable page without JS. */

(function () {
  "use strict";

  var reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  /* ------------------------------------------------------------ header */
  var header = document.getElementById("header");
  var solidHeader = header && header.classList.contains("site-header--solid");

  function onScroll() {
    if (!header) return;
    var stuck = window.scrollY > 24;
    if (solidHeader) {
      header.classList.toggle("is-stuck", stuck);
    } else {
      header.classList.toggle("is-stuck", stuck);
    }
  }
  if (!solidHeader) {
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
  }

  /* ------------------------------------------------------------ mobile nav */
  var navToggle = document.getElementById("navToggle");
  var navPanel = document.getElementById("navPanel");
  var navClose = document.getElementById("navClose");

  function openNav() {
    if (!navPanel) return;
    navPanel.classList.add("is-open");
    navToggle.setAttribute("aria-expanded", "true");
    document.body.style.overflow = "hidden";
    var first = navPanel.querySelector("a, button");
    if (first) first.focus();
  }
  function closeNav() {
    if (!navPanel) return;
    navPanel.classList.remove("is-open");
    navToggle.setAttribute("aria-expanded", "false");
    document.body.style.overflow = "";
    navToggle.focus();
  }
  if (navToggle) navToggle.addEventListener("click", openNav);
  if (navClose) navClose.addEventListener("click", closeNav);
  if (navPanel) {
    navPanel.querySelectorAll("a").forEach(function (a) {
      a.addEventListener("click", function () {
        navPanel.classList.remove("is-open");
        document.body.style.overflow = "";
      });
    });
  }

  /* ------------------------------------------------------------ faq */
  document.querySelectorAll(".faq__question").forEach(function (btn) {
    btn.addEventListener("click", function () {
      var item = btn.closest(".faq__item");
      var isOpen = item.classList.contains("is-open");
      document.querySelectorAll(".faq__item").forEach(function (other) {
        other.classList.remove("is-open");
        var q = other.querySelector(".faq__question");
        if (q) q.setAttribute("aria-expanded", "false");
      });
      if (!isOpen) {
        item.classList.add("is-open");
        btn.setAttribute("aria-expanded", "true");
      }
    });
  });

  /* ------------------------------------------------------------ reveal on scroll */
  var revealEls = document.querySelectorAll(".reveal");
  if ("IntersectionObserver" in window && !reduceMotion) {
    var io = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-in");
            io.unobserve(entry.target);
          }
        });
      },
      { rootMargin: "0px 0px -8% 0px", threshold: 0.05 }
    );
    revealEls.forEach(function (el) { io.observe(el); });
  } else {
    revealEls.forEach(function (el) { el.classList.add("is-in"); });
  }

  /* ------------------------------------------------------------ counters */
  var counters = document.querySelectorAll(".stat__value[data-count]");
  function runCounter(el) {
    var target = parseFloat(el.getAttribute("data-count"));
    var decimals = parseInt(el.getAttribute("data-decimals") || "0", 10);
    var suffix = el.getAttribute("data-suffix") || "";
    var duration = 1100;
    var start = null;
    var plain = el.getAttribute("data-plain") === "true";
    var prefix = el.getAttribute("data-prefix") || "";
    function fmt(v) {
      /* years and other plain figures never take a thousands separator */
      if (plain) return prefix + Math.round(v).toString() + suffix;
      return prefix + v.toLocaleString("en-US", { minimumFractionDigits: decimals, maximumFractionDigits: decimals }) + suffix;
    }

    function frame(ts) {
      if (!start) start = ts;
      var p = Math.min((ts - start) / duration, 1);
      var eased = 1 - Math.pow(1 - p, 3);
      var value = target * eased;
      el.textContent = fmt(value);
      if (p < 1) requestAnimationFrame(frame);
      else el.textContent = fmt(target);
    }
    if (reduceMotion) {
      el.textContent = fmt(target);
    } else {
      requestAnimationFrame(frame);
    }
  }
  if (counters.length) {
    if ("IntersectionObserver" in window) {
      var cio = new IntersectionObserver(
        function (entries) {
          entries.forEach(function (entry) {
            if (entry.isIntersecting) {
              runCounter(entry.target);
              cio.unobserve(entry.target);
            }
          });
        },
        { threshold: 0.4 }
      );
      counters.forEach(function (c) { cio.observe(c); });
    } else {
      counters.forEach(runCounter);
    }
  }

  /* ------------------------------------------------------------ listings filter */
  var form = document.getElementById("searchForm");
  var grid = document.getElementById("listingGrid");
  var resultLine = document.getElementById("searchResult");
  var emptyState = document.getElementById("listingEmpty");

  var ranges = {
    under: [0, 1000000],
    "1000-3000": [1000000, 3000000],
    "3000-5000": [3000000, 5000000],
    "5000-99999": [5000000, Infinity]
  };

  function applyFilters(values) {
    if (!grid) return;
    var cards = Array.prototype.slice.call(grid.querySelectorAll(".card"));
    var shown = 0;

    cards.forEach(function (card) {
      var price = parseInt(card.getAttribute("data-price"), 10);
      var type = card.getAttribute("data-type");
      var location = card.getAttribute("data-location");
      var rooms = parseInt(card.getAttribute("data-rooms"), 10);
      var ok = true;

      if (values.type && type !== values.type) ok = false;
      if (values.location && location !== values.location) ok = false;
      if (values.rooms && rooms < parseInt(values.rooms, 10)) ok = false;
      if (values.price && ranges[values.price]) {
        if (price < ranges[values.price][0] || price > ranges[values.price][1]) ok = false;
      }
      card.hidden = !ok;
      if (ok) shown++;
    });

    if (grid) {
      Array.prototype.slice.call(grid.querySelectorAll(".tier")).forEach(function (tier) {
        var any = Array.prototype.slice.call(tier.querySelectorAll(".card")).some(function (c) { return !c.hidden; });
        tier.hidden = !any;
      });
    }

    if (emptyState) emptyState.hidden = shown !== 0;

    if (resultLine) {
      var active = Object.keys(values).filter(function (k) { return values[k]; });
      if (!active.length) {
        resultLine.textContent = "";
      } else {
        resultLine.innerHTML =
          shown + (shown === 1 ? " property matches" : " properties match") +
          ' · <button type="button" id="clearInline">Clear filters</button>';
        var clear = document.getElementById("clearInline");
        if (clear) {
          clear.addEventListener("click", function () {
            if (form) form.reset();
            applyFilters({});
            if (resultLine) resultLine.textContent = "";
          });
        }
      }
    }
    return shown;
  }

  function readForm() {
    if (!form) return {};
    return {
      type: form.type.value,
      price: form.price.value,
      location: form.location.value,
      rooms: form.rooms ? form.rooms.value : ""
    };
  }

  if (form) {
    form.addEventListener("submit", function (e) {
      e.preventDefault();
      applyFilters(readForm());
      var target = document.getElementById("listings");
      if (target) target.scrollIntoView({ behavior: reduceMotion ? "auto" : "smooth", block: "start" });
    });
  }

  var resetFilters = document.getElementById("resetFilters");
  if (resetFilters) {
    resetFilters.addEventListener("click", function () {
      if (form) form.reset();
      applyFilters({});
      if (resultLine) resultLine.textContent = "";
    });
  }

  /* map pins filter by city */
  document.querySelectorAll(".map-pin").forEach(function (pin) {
    pin.addEventListener("click", function () {
      var city = pin.getAttribute("data-city");
      var map = { "Highland Park": "Texas", "Malibu": "California", "Greenwich": "Connecticut" };
      var location = map[city] || "";
      if (form && form.location) form.location.value = location;
      applyFilters({ location: location });
      var target = document.getElementById("listings");
      if (target) target.scrollIntoView({ behavior: reduceMotion ? "auto" : "smooth", block: "start" });
    });
  });

  /* ------------------------------------------------------------ map modal */
  var mapModal = document.getElementById("mapModal");
  var openMap = document.getElementById("openMap");
  var lastFocus = null;

  function openModal() {
    if (!mapModal) return;
    lastFocus = document.activeElement;
    mapModal.classList.add("is-open");
    document.body.style.overflow = "hidden";
    var closeBtn = mapModal.querySelector(".modal__close");
    if (closeBtn) closeBtn.focus();
  }
  function closeModal() {
    if (!mapModal) return;
    mapModal.classList.remove("is-open");
    document.body.style.overflow = "";
    if (lastFocus) lastFocus.focus();
  }
  if (openMap) openMap.addEventListener("click", openModal);
  if (mapModal) {
    mapModal.querySelectorAll("[data-close]").forEach(function (el) {
      el.addEventListener("click", closeModal);
    });
  }
  document.addEventListener("keydown", function (e) {
    if (e.key === "Escape") {
      if (mapModal && mapModal.classList.contains("is-open")) closeModal();
      if (navPanel && navPanel.classList.contains("is-open")) closeNav();
    }
  });

  /* ------------------------------------------------------------ inquiry form */
  var inquireForm = document.getElementById("inquireForm");
  if (inquireForm) {
    var success = document.getElementById("formSuccess");

    function setError(input, on) {
      var field = input.closest(".field");
      if (field) field.classList.toggle("has-error", on);
    }

    inquireForm.addEventListener("submit", function (e) {
      e.preventDefault();
      var name = inquireForm.querySelector("#name");
      var email = inquireForm.querySelector("#email");
      var ok = true;

      if (!name.value.trim()) { setError(name, true); ok = false; } else setError(name, false);
      var emailOk = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email.value.trim());
      if (!emailOk) { setError(email, true); ok = false; } else setError(email, false);

      if (!ok) {
        var firstError = inquireForm.querySelector(".field.has-error input");
        if (firstError) firstError.focus();
        return;
      }

      /* Demo only: no backend. The request is recorded locally so the
         interaction can be reviewed; wire this to a form endpoint to go live. */
      try {
        var requests = JSON.parse(localStorage.getItem("evergreen:inquiries") || "[]");
        requests.push({
          name: name.value.trim(),
          email: email.value.trim(),
          message: inquireForm.querySelector("#message").value.trim(),
          property: "Oakwood Manor",
          at: new Date().toISOString()
        });
        localStorage.setItem("evergreen:inquiries", JSON.stringify(requests));
      } catch (err) { /* storage may be unavailable; the confirmation still shows */ }

      inquireForm.reset();
      if (success) {
        success.classList.add("is-visible");
        success.scrollIntoView({ behavior: reduceMotion ? "auto" : "smooth", block: "center" });
      }
    });
  }

  /* ------------------------------------------------------------ year */
  var year = document.getElementById("year");
  if (year) year.textContent = String(new Date().getFullYear());

  /* ------------------------------------------------------------ map pins */
  function closeMapIfOpen() {
    var modal = document.getElementById("mapModal");
    if (!modal) return;
    var open = modal.classList.contains("is-open") || getComputedStyle(modal).display !== "none";
    if (!open) return;
    var closer = modal.querySelector("[data-close]");
    if (closer) closer.click();
  }

  function focusHouse(slug) {
    var card = document.getElementById("house-" + slug);
    if (!card) return;
    if (card.hidden && form) {
      form.reset();
      applyFilters({});
      if (resultLine) resultLine.textContent = "";
    }
    Array.prototype.slice.call(document.querySelectorAll(".card.is-target")).forEach(function (c) {
      c.classList.remove("is-target");
    });
    card.classList.add("is-target");
    card.scrollIntoView({ behavior: "smooth", block: "center" });
    window.setTimeout(function () { card.classList.remove("is-target"); }, 2800);
  }

  Array.prototype.slice.call(document.querySelectorAll(".pin")).forEach(function (pin) {
    var slug = pin.getAttribute("data-house");
    pin.addEventListener("click", function (e) {
      e.preventDefault();
      closeMapIfOpen();
      focusHouse(slug);
    });
    pin.addEventListener("keydown", function (e) {
      if (e.key === "Enter" || e.key === " " || e.key === "Spacebar") {
        e.preventDefault();
        closeMapIfOpen();
        focusHouse(slug);
      }
    });
  });

  Array.prototype.slice.call(document.querySelectorAll(".card[data-house]")).forEach(function (card) {
    var slug = card.getAttribute("data-house");
    card.addEventListener("mouseenter", function () {
      Array.prototype.slice.call(document.querySelectorAll('.pin[data-house="' + slug + '"]')).forEach(function (p) {
        p.classList.add("is-active");
      });
    });
    card.addEventListener("mouseleave", function () {
      Array.prototype.slice.call(document.querySelectorAll('.pin[data-house="' + slug + '"]')).forEach(function (p) {
        p.classList.remove("is-active");
      });
    });
  });

})();
