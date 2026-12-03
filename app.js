/* PumpkinPoll - vanilla JS, no dependencies, localStorage only. */
(function () {
  "use strict";

  var COUNTS_KEY = "pumpkinpoll_counts_v1";
  var VOTED_KEY = "pumpkinpoll_voted_v1";
  var CUSTOM_KEY = "pumpkinpoll_custom_v1";

  var SEED = [
    { id: "zombie-accountant", name: "Zombie Accountant", category: "Funniest", votes: 12, art: "zombie" },
    { id: "haunted-scarecrow", name: "Haunted Scarecrow", category: "Scariest", votes: 9, art: "scarecrow" },
    { id: "galaxy-witch", name: "Galaxy Witch", category: "Most Creative", votes: 15, art: "witch" },
    { id: "pumpkin-king", name: "Pumpkin King", category: "Scariest", votes: 7, art: "pumpkin" },
    { id: "disco-skeleton", name: "Disco Skeleton", category: "Funniest", votes: 11, art: "skeleton" },
    { id: "cyber-vampire", name: "Cyber Vampire", category: "Most Creative", votes: 14, art: "vampire" },
    { id: "tiny-ghost", name: "Tiny Ghost", category: "Funniest", votes: 18, art: "ghost" },
    { id: "shadow-wraith", name: "Shadow Wraith", category: "Scariest", votes: 6, art: "wraith" }
  ];

  function loadJSON(key, fallback) {
    try {
      var raw = localStorage.getItem(key);
      if (!raw) { return fallback; }
      return JSON.parse(raw);
    } catch (e) { return fallback; }
  }
  function saveJSON(key, value) {
    try { localStorage.setItem(key, JSON.stringify(value)); } catch (e) { /* storage full or unavailable */ }
  }

  function getCounts() {
    var counts = loadJSON(COUNTS_KEY, null);
    if (!counts) {
      counts = {};
      SEED.forEach(function (c) { counts[c.id] = c.votes; });
      saveJSON(COUNTS_KEY, counts);
    }
    return counts;
  }
  function getVoted() { return loadJSON(VOTED_KEY, []); }
  function getCustom() { return loadJSON(CUSTOM_KEY, []); }

  function allCostumes() {
    var counts = getCounts();
    var list = SEED.map(function (c) {
      return { id: c.id, name: c.name, category: c.category, votes: counts[c.id] || 0, art: c.art, image: null, custom: false };
    });
    getCustom().forEach(function (c) {
      list.push({ id: c.id, name: c.name, category: c.category, votes: counts[c.id] || 0, art: null, image: c.image || null, custom: true });
    });
    return list;
  }

  function esc(s) {
    return String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
  }
  function badgeClass(cat) {
    if (cat === "Scariest") { return "badge scariest"; }
    if (cat === "Most Creative") { return "badge creative"; }
    return "badge";
  }

  /* Original inline SVG illustrations, one per costume. Simple flat shapes. */
  function svgFor(art) {
    var open = '<svg viewBox="0 0 300 200" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Costume illustration">';
    var close = "</svg>";
    if (art === "zombie") {
      return open + '<rect width="300" height="200" fill="#2f6b3a"/><circle cx="150" cy="95" r="52" fill="#7bc47f"/><rect x="118" y="38" width="64" height="18" rx="6" fill="#3a3a3a"/><rect x="128" y="82" width="10" height="10" fill="#1a1a1a"/><rect x="162" y="82" width="10" height="10" fill="#1a1a1a"/><rect x="132" y="118" width="36" height="6" rx="3" fill="#1a1a1a"/><rect x="105" y="148" width="90" height="34" rx="8" fill="#4a4a4a"/><rect x="142" y="150" width="6" height="30" fill="#ff7518"/>' + close;
    }
    if (art === "scarecrow") {
      return open + '<rect width="300" height="200" fill="#7a4a21"/><circle cx="150" cy="80" r="42" fill="#f2c184"/><path d="M95 62 L205 62 L185 30 L115 30 Z" fill="#8b5a2b"/><rect x="132" y="70" width="8" height="8" fill="#1a1a1a"/><rect x="160" y="70" width="8" height="8" fill="#1a1a1a"/><path d="M135 95 Q150 105 165 95" stroke="#1a1a1a" stroke-width="3" fill="none"/><rect x="145" y="122" width="10" height="50" fill="#5a3a1a"/><rect x="100" y="135" width="100" height="14" rx="7" fill="#5a3a1a"/>' + close;
    }
    if (art === "witch") {
      return open + '<rect width="300" height="200" fill="#1b1035"/><circle cx="60" cy="35" r="4" fill="#fff"/><circle cx="240" cy="30" r="4" fill="#fff"/><circle cx="270" cy="80" r="3" fill="#fff"/><circle cx="150" cy="90" r="46" fill="#f7c8a0"/><path d="M85 78 L150 18 L215 78 Z" fill="#2d1155"/><rect x="78" y="70" width="144" height="14" rx="7" fill="#2d1155"/><circle cx="132" cy="86" r="6" fill="#1a1a1a"/><circle cx="168" cy="86" r="6" fill="#1a1a1a"/><path d="M140 108 Q150 116 160 108" stroke="#1a1a1a" stroke-width="3" fill="none"/><path d="M110 150 L190 150 L175 190 L125 190 Z" fill="#2d1155"/>' + close;
    }
    if (art === "pumpkin") {
      return open + '<rect width="300" height="200" fill="#3d1a6e"/><ellipse cx="150" cy="115" rx="78" ry="62" fill="#ff7518"/><ellipse cx="118" cy="115" rx="26" ry="58" fill="#e05e00"/><ellipse cx="182" cy="115" rx="26" ry="58" fill="#e05e00"/><rect x="142" y="42" width="16" height="22" rx="4" fill="#2f6b3a"/><path d="M120 92 L140 82 L135 102 Z" fill="#1a0b2e"/><path d="M160 82 L180 92 L165 102 Z" fill="#1a0b2e"/><path d="M115 125 Q150 155 185 125 L175 140 Q150 158 125 140 Z" fill="#1a0b2e"/>' + close;
    }
    if (art === "skeleton") {
      return open + '<rect width="300" height="200" fill="#0f2a3d"/><circle cx="150" cy="75" r="42" fill="#f5f5f5"/><circle cx="134" cy="70" r="10" fill="#1a1a1a"/><circle cx="166" cy="70" r="10" fill="#1a1a1a"/><rect x="143" y="88" width="14" height="8" fill="#1a1a1a"/><rect x="132" y="102" width="36" height="5" fill="#1a1a1a"/><rect x="138" y="118" width="24" height="52" rx="8" fill="#f5f5f5"/><circle cx="90" cy="60" r="14" fill="#ff9f1c"/><circle cx="210" cy="60" r="14" fill="#ff9f1c"/><circle cx="90" cy="150" r="12" fill="#2ec4b6"/><circle cx="210" cy="150" r="12" fill="#2ec4b6"/>' + close;
    }
    if (art === "vampire") {
      return open + '<rect width="300" height="200" fill="#20060a"/><circle cx="150" cy="90" r="48" fill="#f7d7c4"/><path d="M100 70 Q150 20 200 70 L190 55 Q150 35 110 55 Z" fill="#1a1a1a"/><circle cx="132" cy="88" r="7" fill="#c1121f"/><circle cx="168" cy="88" r="7" fill="#c1121f"/><path d="M138 118 L146 130 L154 118 Z" fill="#fff"/><path d="M105 150 L195 150 L180 190 L120 190 Z" fill="#1a1a1a"/><path d="M120 152 L150 178 L180 152 Z" fill="#7a0a12"/>' + close;
    }
    if (art === "ghost") {
      return open + '<rect width="300" height="200" fill="#5b3a8a"/><path d="M90 170 L90 95 Q90 45 150 45 Q210 45 210 95 L210 170 L190 152 L170 170 L150 152 L130 170 L110 152 Z" fill="#ffffff"/><circle cx="130" cy="95" r="10" fill="#1a1a1a"/><circle cx="170" cy="95" r="10" fill="#1a1a1a"/><ellipse cx="150" cy="120" rx="10" ry="14" fill="#1a1a1a"/>' + close;
    }
    if (art === "wraith") {
      return open + '<rect width="300" height="200" fill="#0d0d1a"/><path d="M150 30 L185 110 L210 90 L180 175 L150 155 L120 175 L90 90 L115 110 Z" fill="#3d3d6e"/><circle cx="138" cy="88" r="7" fill="#9d4edd"/><circle cx="162" cy="88" r="7" fill="#9d4edd"/><path d="M135 120 Q150 130 165 120" stroke="#9d4edd" stroke-width="3" fill="none"/>' + close;
    }
    return open + '<rect width="300" height="200" fill="#2d1155"/><circle cx="150" cy="100" r="50" fill="#ff7518"/>' + close;
  }

  function artHTML(c) {
    if (c.image) {
      return '<img src="' + esc(c.image) + '" alt="' + esc(c.name) + '" style="display:block;width:100%;height:auto;">';
    }
    return svgFor(c.art);
  }

  function vote(id) {
    var voted = getVoted();
    if (voted.indexOf(id) !== -1) { return false; }
    var counts = getCounts();
    counts[id] = (counts[id] || 0) + 1;
    saveJSON(COUNTS_KEY, counts);
    voted.push(id);
    saveJSON(VOTED_KEY, voted);
    return true;
  }

  var currentFilter = "All";
  function renderGallery() {
    var grid = document.getElementById("gallery");
    if (!grid) { return; }
    var voted = getVoted();
    var list = allCostumes();
    if (currentFilter !== "All") {
      list = list.filter(function (c) { return c.category === currentFilter; });
    }
    if (list.length === 0) {
      grid.innerHTML = "<p>No costumes in this category yet.</p>";
      return;
    }
    grid.innerHTML = list.map(function (c) {
      var hasVoted = voted.indexOf(c.id) !== -1;
      var btn = hasVoted
        ? '<button class="vote-btn" disabled>Voted</button><div class="voted-note">You voted for this costume</div>'
        : '<button class="vote-btn" data-vote="' + esc(c.id) + '">Vote for this costume</button>';
      return '<article class="card"><div class="art">' + artHTML(c) + '</div>' +
        '<div class="body"><h3>' + esc(c.name) + '</h3>' +
        '<span class="' + badgeClass(c.category) + '">' + esc(c.category) + '</span>' +
        '<div class="votes" data-count="' + esc(c.id) + '">' + c.votes + ' votes</div>' + btn + '</div></article>';
    }).join("");
    grid.querySelectorAll("[data-vote]").forEach(function (btn) {
      btn.addEventListener("click", function () {
        var id = btn.getAttribute("data-vote");
        if (vote(id)) { renderGallery(); renderTotal(); }
      });
    });
  }

  function renderTotal() {
    var el = document.getElementById("total-votes");
    if (!el) { return; }
    var counts = getCounts();
    var total = 0;
    Object.keys(counts).forEach(function (k) { total += counts[k]; });
    el.textContent = String(total);
  }

  function renderResults() {
    var listEl = document.getElementById("results-list");
    if (!listEl) { return; }
    var list = allCostumes().sort(function (a, b) { return b.votes - a.votes; });
    var max = list.length ? list[0].votes : 1;
    listEl.innerHTML = list.map(function (c, i) {
      var pct = max ? Math.round((c.votes / max) * 100) : 0;
      return '<li class="rank-item"><div class="rank-num">' + (i + 1) + '</div>' +
        '<div class="rank-info"><h3>' + esc(c.name) + '</h3>' +
        '<div class="meta">' + esc(c.category) + '</div>' +
        '<div class="bar"><span style="width:' + pct + '%"></span></div></div>' +
        '<div class="rank-votes">' + c.votes + ' votes</div></li>';
    }).join("");
    renderTotal();
  }

  function initFilters() {
    document.querySelectorAll(".filters button").forEach(function (btn) {
      btn.addEventListener("click", function () {
        currentFilter = btn.getAttribute("data-filter");
        document.querySelectorAll(".filters button").forEach(function (b) { b.classList.remove("active"); });
        btn.classList.add("active");
        renderGallery();
      });
    });
  }

  function initSubmit() {
    var form = document.getElementById("submit-form");
    if (!form) { return; }
    var fileInput = document.getElementById("costume-image");
    var preview = document.getElementById("image-preview");
    var imageData = null;
    if (fileInput && preview) {
      fileInput.addEventListener("change", function () {
        var file = fileInput.files && fileInput.files[0];
        if (!file) { imageData = null; preview.classList.remove("show"); return; }
        var reader = new FileReader();
        reader.onload = function () {
          imageData = reader.result;
          preview.src = imageData;
          preview.classList.add("show");
        };
        reader.readAsDataURL(file);
      });
    }
    form.addEventListener("submit", function (e) {
      e.preventDefault();
      var name = document.getElementById("costume-name").value.trim();
      var category = document.getElementById("costume-category").value;
      if (!name) { alert("Please enter a costume name."); return; }
      var custom = getCustom();
      var counts = getCounts();
      var id = "custom-" + Date.now();
      custom.push({ id: id, name: name, category: category, image: imageData });
      saveJSON(CUSTOM_KEY, custom);
      counts[id] = 0;
      saveJSON(COUNTS_KEY, counts);
      var ok = document.getElementById("submit-success");
      if (ok) { ok.classList.add("show"); }
      form.reset();
      if (preview) { preview.classList.remove("show"); }
      imageData = null;
    });
  }

  document.addEventListener("DOMContentLoaded", function () {
    renderGallery();
    renderResults();
    renderTotal();
    initFilters();
    initSubmit();
  });
})();
