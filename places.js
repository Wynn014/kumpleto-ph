/* Kumpleto PH: city/municipality picker (PSA PSGC list), offline reverse lookup, accessible combobox.
 * Data is loaded lazily from data/places.json (search) and data/place-shapes.json (use my location).
 * Location list: PSA PSGC 3Q 2026. Coordinates never leave the device and are never saved. */
(function () {
  "use strict";
  var VER = "20261213d";
  var ALL = null, loadP = null, shapesP = null, SHAPES = null, uid = 0;

  function t(key, vars) { return window.RB && RB.t ? RB.t(key, vars) : key; }

  function fold(s) {
    return String(s || "").toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "")
      .replace(/[^a-z0-9]+/g, " ").replace(/\s+/g, " ").trim();
  }

  function displayName(name, isCity) {
    var m = /^City of (.+)$/.exec(name);
    if (m) return m[1] + " City";
    return name;
  }

  function fetchJson(url) {
    return fetch(url, { credentials: "omit" }).then(function (r) {
      if (!r.ok) throw new Error("http_" + r.status);
      return r.json();
    });
  }

  function load() {
    if (loadP) return loadP;
    loadP = fetchJson("data/places.json?v=" + VER).then(function (d) {
      ALL = d.e.map(function (line, i) {
        var f = line.split("|");
        var isCity = f[3] === "c";
        var city = displayName(f[0], isCity);
        var words = fold(city).split(" ");
        if (isCity && words.indexOf("city") === -1) words.push("city");
        return {
          i: i, name: f[0], city: city, prov: f[1], reg: f[2], isCity: isCity,
          label: city + ", " + f[1],
          nameFold: fold(city),
          words: words,
          provWords: fold(f[1]).split(" ")
        };
      });
      ALL.meta = { src: d.src, q: d.q, regions: d.regions };
      return ALL;
    }).catch(function (e) { loadP = null; throw e; });
    return loadP;
  }

  function search(q, limit) {
    if (!ALL) return [];
    limit = limit || 8;
    var folded = fold(q);
    if (!folded) return [];
    var tokens = folded.split(" ").filter(function (w) { return w !== "of" && w !== "the"; });
    if (!tokens.length) return [];
    var whole = tokens.join(" ");
    var hits = [];
    for (var n = 0; n < ALL.length; n++) {
      var p = ALL[n], score = 0, ok = true;
      for (var k = 0; k < tokens.length && ok; k++) {
        var tk = tokens[k], best = -1;
        for (var w = 0; w < p.words.length; w++) {
          if (p.words[w].indexOf(tk) === 0) { best = w; break; }
        }
        if (best >= 0) { score += best; continue; }
        var inProv = false;
        for (var v = 0; v < p.provWords.length; v++) {
          if (p.provWords[v].indexOf(tk) === 0) { inProv = true; break; }
        }
        if (inProv) score += 50; else ok = false;
      }
      if (!ok) continue;
      var core = p.nameFold.replace(/ city$/, "");
      if (p.nameFold === whole || core === whole) score -= 100;
      else if (p.nameFold.indexOf(whole) === 0) score -= 50;
      else if (p.words[0].indexOf(tokens[0]) === 0) score -= 20;
      if (p.isCity) score -= 5;
      hits.push({ p: p, s: score });
    }
    hits.sort(function (a, b) {
      return a.s - b.s || a.p.nameFold.length - b.p.nameFold.length || (a.p.label < b.p.label ? -1 : 1);
    });
    return hits.slice(0, limit).map(function (h) { return h.p; });
  }

  /* ---- offline reverse lookup (polygons from PSGC 3Q 2026 boundaries, simplified) ---- */
  function loadShapes() {
    if (shapesP) return shapesP;
    shapesP = Promise.all([load(), fetchJson("data/place-shapes.json?v=" + VER)]).then(function (res) {
      var q = res[1].q;
      SHAPES = res[1].s.map(function (rings) {
        return rings.map(function (flat) {
          var xs = [flat[0] / q], ys = [flat[1] / q];
          for (var i = 2; i < flat.length; i += 2) {
            xs.push(xs[xs.length - 1] + flat[i] / q);
            ys.push(ys[ys.length - 1] + flat[i + 1] / q);
          }
          var b = [Infinity, Infinity, -Infinity, -Infinity];
          for (var j = 0; j < xs.length; j++) {
            if (xs[j] < b[0]) b[0] = xs[j]; if (ys[j] < b[1]) b[1] = ys[j];
            if (xs[j] > b[2]) b[2] = xs[j]; if (ys[j] > b[3]) b[3] = ys[j];
          }
          return { xs: xs, ys: ys, b: b };
        });
      });
      return SHAPES;
    }).catch(function (e) { shapesP = null; throw e; });
    return shapesP;
  }

  function inRing(x, y, r) {
    var inside = false, n = r.xs.length;
    for (var i = 0, j = n - 1; i < n; j = i++) {
      var xi = r.xs[i], yi = r.ys[i], xj = r.xs[j], yj = r.ys[j];
      if ((yi > y) !== (yj > y) && x < (xj - xi) * (y - yi) / (yj - yi) + xi) inside = !inside;
    }
    return inside;
  }

  function locate(lat, lng) {
    return loadShapes().then(function () {
      var i, k, r;
      for (i = 0; i < SHAPES.length; i++) {
        for (k = 0; k < SHAPES[i].length; k++) {
          r = SHAPES[i][k];
          if (lng < r.b[0] || lng > r.b[2] || lat < r.b[1] || lat > r.b[3]) continue;
          if (inRing(lng, lat, r)) return ALL[i];
        }
      }
      /* not inside any polygon (coast or simplification gap): nearest vertex within 40 km */
      var best = null, bestD = Infinity, cosLat = Math.cos(lat * Math.PI / 180);
      for (i = 0; i < SHAPES.length; i++) {
        for (k = 0; k < SHAPES[i].length; k++) {
          r = SHAPES[i][k];
          for (var v = 0; v < r.xs.length; v++) {
            var dx = (r.xs[v] - lng) * cosLat * 111.32, dy = (r.ys[v] - lat) * 110.57;
            var d = dx * dx + dy * dy;
            if (d < bestD) { bestD = d; best = ALL[i]; }
          }
        }
      }
      return bestD <= 40 * 40 ? best : null;
    });
  }

  function toSel(p) {
    return { label: p.label, city: p.city, prov: p.prov, reg: p.reg, barangay: "" };
  }

  var CHIPS = [
    { label: "Quezon City, Metro Manila", city: "Quezon City", prov: "Metro Manila", reg: "13", short: "Quezon City" },
    { label: "Manila City, Metro Manila", city: "Manila City", prov: "Metro Manila", reg: "13", short: "Manila" },
    { label: "Cebu City, Cebu", city: "Cebu City", prov: "Cebu", reg: "7", short: "Cebu City" },
    { label: "Davao City, Davao del Sur", city: "Davao City", prov: "Davao del Sur", reg: "11", short: "Davao City" },
    { label: "Makati City, Metro Manila", city: "Makati City", prov: "Metro Manila", reg: "13", short: "Makati" }
  ];

  function el(tag, cls, attrs) {
    var e = document.createElement(tag);
    if (cls) e.className = cls;
    if (attrs) Object.keys(attrs).forEach(function (k) { e.setAttribute(k, attrs[k]); });
    return e;
  }

  /* opts: { chips: true, showContinue: true, heading: bool, initial: {label, barangay}, onSelect(sel), onConfirm(sel) } */
  function mount(root, opts) {
    opts = opts || {};
    var id = ++uid, sel = null, results = [], active = -1, token = 0, geoBusy = false;
    var inputId = "pp-in-" + id, listId = "pp-list-" + id, brgyId = "pp-brgy-" + id;
    root.classList.add("pp");
    root.innerHTML = "";

    var heading = el("h2", "pp-heading");
    var chipsBox = el("div", "pp-chips");
    var chipBtns = CHIPS.map(function (c) {
      var b = el("button", "chip", { type: "button" });
      b.textContent = c.short;
      b.addEventListener("click", function () { choose({ label: c.label, city: c.city, prov: c.prov, reg: c.reg, barangay: "" }); });
      chipsBox.appendChild(b);
      return b;
    });
    var otherBtn = el("button", "chip pp-other", { type: "button", "aria-expanded": "false", "aria-controls": "pp-search-" + id });
    var geoBtn = el("button", "chip pp-geo", { type: "button" });
    chipsBox.appendChild(otherBtn);
    chipsBox.appendChild(geoBtn);

    var searchBox = el("div", "pp-search", { id: "pp-search-" + id });
    searchBox.hidden = true;
    var label = el("label", "pp-label", { "for": inputId });
    var combo = el("div", "pp-combo");
    var input = el("input", "pp-input", {
      type: "text", id: inputId, role: "combobox", "aria-autocomplete": "list", "aria-expanded": "false",
      "aria-controls": listId, autocomplete: "off", autocapitalize: "off", spellcheck: "false", enterkeyhint: "search"
    });
    var list = el("ul", "pp-list", { id: listId, role: "listbox" });
    list.hidden = true;
    combo.appendChild(input);
    combo.appendChild(list);
    var status = el("p", "pp-status", { role: "status", "aria-live": "polite" });
    searchBox.appendChild(label);
    searchBox.appendChild(combo);
    searchBox.appendChild(status);

    var msg = el("p", "pp-msg", { role: "status", "aria-live": "polite" });
    msg.hidden = true;
    var privacy = el("p", "pp-privacy");
    var source = el("p", "pp-source");

    var chosen = el("div", "pp-chosen");
    chosen.hidden = true;
    var chosenLine = el("p", "pp-chosen-line");
    var chosenName = el("strong", "pp-chosen-name");
    var changeBtn = el("button", "btn pp-change", { type: "button" });
    chosenLine.appendChild(chosenName);
    chosenLine.appendChild(document.createTextNode(" "));
    chosenLine.appendChild(changeBtn);
    var brgyLabel = el("label", "pp-label", { "for": brgyId });
    var brgy = el("input", "pp-input", { type: "text", id: brgyId, autocomplete: "off", maxlength: "60" });
    var contBtn = el("button", "btn btn-primary pp-continue", { type: "button" });
    chosen.appendChild(chosenLine);
    chosen.appendChild(brgyLabel);
    chosen.appendChild(brgy);
    if (opts.showContinue !== false) chosen.appendChild(contBtn);

    if (opts.heading !== false) root.appendChild(heading);
    root.appendChild(chipsBox);
    root.appendChild(searchBox);
    root.appendChild(msg);
    root.appendChild(chosen);
    root.appendChild(privacy);
    root.appendChild(source);

    function applyText() {
      heading.textContent = t("place.heading");
      otherBtn.textContent = t("place.chipOther");
      geoBtn.textContent = "📍 " + t("place.useMine");
      label.textContent = t("place.searchLabel");
      input.setAttribute("placeholder", t("place.searchPh"));
      privacy.textContent = t("place.privacy");
      source.textContent = t("place.source", { q: (ALL && ALL.meta && ALL.meta.q) || "3Q 2026" });
      changeBtn.textContent = t("place.change");
      brgyLabel.textContent = t("place.brgyLabel");
      brgy.setAttribute("placeholder", t("place.brgyPh"));
      contBtn.textContent = t("place.continue");
      chipsBox.setAttribute("role", "group");
      chipsBox.setAttribute("aria-label", t("place.heading"));
      if (sel) chosenName.textContent = sel.label;
    }

    function setMsg(text, isError) {
      msg.textContent = text || "";
      msg.hidden = !text;
      msg.className = "pp-msg" + (isError ? " is-error" : "");
    }

    function closeList() {
      list.hidden = true;
      input.setAttribute("aria-expanded", "false");
      input.removeAttribute("aria-activedescendant");
      active = -1;
    }

    function setActive(n) {
      var opts2 = list.children;
      for (var i = 0; i < opts2.length; i++) {
        var on = i === n;
        opts2[i].setAttribute("aria-selected", on ? "true" : "false");
        opts2[i].classList.toggle("is-active", on);
      }
      active = n;
      if (n >= 0 && opts2[n]) {
        input.setAttribute("aria-activedescendant", opts2[n].id);
        if (opts2[n].scrollIntoView) opts2[n].scrollIntoView({ block: "nearest" });
      } else {
        input.removeAttribute("aria-activedescendant");
      }
    }

    function renderResults() {
      list.innerHTML = "";
      if (!results.length) {
        closeList();
        return;
      }
      results.forEach(function (p, i) {
        var li = el("li", "pp-opt", { role: "option", id: listId + "-o" + i, "aria-selected": "false" });
        var strong = el("span", "pp-opt-name");
        strong.textContent = p.city;
        var sub = el("span", "pp-opt-prov");
        sub.textContent = ", " + p.prov;
        li.appendChild(strong);
        li.appendChild(sub);
        li.addEventListener("mousedown", function (e) { e.preventDefault(); });
        li.addEventListener("click", function () { choose(toSel(p)); });
        list.appendChild(li);
      });
      list.hidden = false;
      input.setAttribute("aria-expanded", "true");
      setActive(0);
    }

    function runSearch() {
      var q = input.value;
      if (!fold(q)) {
        results = [];
        renderResults();
        status.textContent = "";
        return;
      }
      var my = ++token;
      load().then(function () {
        if (my !== token) return;
        results = search(q, 8);
        renderResults();
        status.textContent = results.length ? t("place.resultsCount", { n: results.length }) : t("place.noResults");
      }).catch(function () {
        status.textContent = t("place.loadError");
      });
    }

    function choose(s) {
      sel = { label: s.label, city: s.city, prov: s.prov, reg: s.reg, barangay: brgy.value.trim() };
      closeList();
      searchBox.hidden = true;
      otherBtn.setAttribute("aria-expanded", "false");
      chipsBox.hidden = true;
      chosen.hidden = false;
      chosenName.textContent = sel.label;
      if (opts.onSelect) opts.onSelect(sel);
      if (opts.showContinue === false) brgy.focus();
      else contBtn.focus();
    }

    function openSearch() {
      searchBox.hidden = false;
      otherBtn.setAttribute("aria-expanded", "true");
      load().then(function () { applyText(); }).catch(function () { status.textContent = t("place.loadError"); });
      input.focus();
    }

    function reset() {
      sel = null;
      brgy.value = "";
      chosen.hidden = true;
      chipsBox.hidden = false;
      setMsg("");
      if (opts.onSelect) opts.onSelect(null);
    }

    otherBtn.addEventListener("click", function () {
      if (searchBox.hidden) openSearch(); else { searchBox.hidden = true; otherBtn.setAttribute("aria-expanded", "false"); closeList(); }
    });
    changeBtn.addEventListener("click", function () { reset(); openSearch(); });

    input.addEventListener("input", runSearch);
    input.addEventListener("focus", function () { if (input.value && results.length) { list.hidden = false; input.setAttribute("aria-expanded", "true"); } });
    input.addEventListener("blur", function () { setTimeout(closeList, 120); });
    input.addEventListener("keydown", function (e) {
      var open = !list.hidden && results.length;
      if (e.key === "ArrowDown") {
        e.preventDefault();
        if (!open && results.length) { list.hidden = false; input.setAttribute("aria-expanded", "true"); setActive(0); return; }
        if (open) setActive((active + 1) % results.length);
      } else if (e.key === "ArrowUp") {
        e.preventDefault();
        if (open) setActive((active - 1 + results.length) % results.length);
      } else if (e.key === "Home" && open && e.ctrlKey) {
        e.preventDefault(); setActive(0);
      } else if (e.key === "End" && open && e.ctrlKey) {
        e.preventDefault(); setActive(results.length - 1);
      } else if (e.key === "Enter") {
        if (open && active >= 0) { e.preventDefault(); choose(toSel(results[active])); }
        else e.preventDefault();
      } else if (e.key === "Escape") {
        if (open) { e.preventDefault(); closeList(); }
      } else if (e.key === "Tab") {
        closeList();
      }
    });

    geoBtn.addEventListener("click", function () {
      if (geoBusy) return;
      if (!navigator.geolocation) { setMsg(t("place.unsupported"), true); openSearch(); return; }
      geoBusy = true;
      setMsg(t("place.locating"));
      navigator.geolocation.getCurrentPosition(function (pos) {
        var lat = pos.coords.latitude, lng = pos.coords.longitude;
        locate(lat, lng).then(function (p) {
          geoBusy = false;
          lat = lng = null; /* coordinates are never stored */
          if (!p) { setMsg(t("place.outside"), true); openSearch(); return; }
          choose(toSel(p));
          setMsg(t("place.found", { place: p.label }));
        }).catch(function () {
          geoBusy = false;
          setMsg(t("place.loadError"), true);
          openSearch();
        });
      }, function (err) {
        geoBusy = false;
        setMsg(err && err.code === 1 ? t("place.denied") : t("place.unavailable"), true);
        openSearch();
      }, { enableHighAccuracy: false, timeout: 12000, maximumAge: 300000 });
    });

    brgy.addEventListener("input", function () {
      if (sel) { sel.barangay = brgy.value.trim(); if (opts.onSelect) opts.onSelect(sel); }
    });
    brgy.addEventListener("keydown", function (e) {
      if (e.key === "Enter") { e.preventDefault(); if (opts.showContinue !== false) confirm(); }
    });
    function confirm() {
      if (!sel) return;
      sel.barangay = brgy.value.trim();
      if (opts.onConfirm) opts.onConfirm(sel);
    }
    contBtn.addEventListener("click", confirm);

    window.addEventListener("rb:langchange", applyText);
    applyText();

    if (opts.initial && opts.initial.label) {
      sel = { label: opts.initial.label, city: opts.initial.city || opts.initial.label, prov: opts.initial.prov || "", reg: opts.initial.reg || "", barangay: opts.initial.barangay || "" };
      chipsBox.hidden = true;
      chosen.hidden = false;
      chosenName.textContent = sel.label;
      brgy.value = sel.barangay;
    }

    return {
      get selection() { return sel; },
      reset: reset,
      refresh: applyText
    };
  }

  window.RBPlaces = { load: load, search: search, locate: locate, fold: fold, displayName: displayName, mount: mount, CHIPS: CHIPS };
  if (window.RB) window.RB.mountPlacePicker = mount;
  else window.addEventListener("DOMContentLoaded", function () { if (window.RB) window.RB.mountPlacePicker = mount; });
})();
