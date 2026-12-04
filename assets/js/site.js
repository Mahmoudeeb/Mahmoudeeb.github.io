/* ==========================================================================
   SITE DATA + RENDERING
   ----------------------------------------------------------------------
   HOW TO ADD THINGS (everything on the site is built from the SITE block):
     • New project  -> copy its folder into projects/, add an entry to
                       SITE.projects below.
     • New research -> add an entry to SITE.research.ongoing or .completed.
   The header menus, landing page and the Projects / Research pages update
   automatically. Paths are relative to the site root (the folder that holds
   index.html). Leave "url" empty ("") for an entry without a page yet.
   ========================================================================== */
(function () {
  "use strict";

  var SITE = {
    name: "Mahmoud Eldeeb",
    footer: "\u00A9 2026 Mahmoud Eldeeb",

    projects: [
      {
        title: "Forced-Convection Analysis of a Bonded-Fin Heat Sink",
        summary: "CFD in Ansys Fluent checked against an analytical thermal and hydraulic model.",
        meta: "2026 \u00B7 Ansys Fluent \u00B7 MATLAB",
        url: "projects/heatsink-cfd/index.html",
        image: "projects/heatsink-cfd/images/b-3d.png"
      },
      {
        title: "Thermo-Mechanical SMA Fin Actuation in PCM Storage",
        summary: "Coupled C UDFs and dynamic meshing in Ansys Fluent for thermally actuated annular fins.",
        meta: "2026 \u00B7 Ansys Fluent (C UDFs) \u00B7 MATLAB",
        url: "projects/sma-fin-pcm/index.html",
        image: "projects/sma-fin-pcm/images/cover.svg"
      }
      // , { title: "...", summary: "...", meta: "...", url: "projects/NEW-FOLDER/index.html", image: "projects/NEW-FOLDER/images/cover.png" }
    ],

    research: {
      ongoing: [
        {
          title: "Latent Heat Thermal Energy Storage (LHTES) Optimization",
          summary: "Enthalpy\u2013porosity CFD methodology, independence verification, and Taguchi DoE optimization.",
          meta: "Ongoing \u00B7 Advisor: Prof. Dr. \u00D6zg\u00FCr Bayer (METU)",
          url: "research/lhtes-optimization/index.html"
        }
      ],
      completed: [
        {
          title: "Stay tuned :)",
          summary: "Completed research studies will be posted here soon.",
          meta: "",
          url: ""
        }
      ]
    }
  };

  /* ------------------------------------------------------------------ */
  /* Rendering helpers (no need to edit below this line)                 */
  /* ------------------------------------------------------------------ */
  var ROOT = document.body.getAttribute("data-root") || "";   // "" or "../"
  var PAGE = document.body.getAttribute("data-page") || "";   // home | projects | research | about

  function el(tag, cls, text) {
    var n = document.createElement(tag);
    if (cls) n.className = cls;
    if (text) n.textContent = text;
    return n;
  }
  function anchor(path, cls, text) {
    var a = el("a", cls, text);
    a.href = ROOT + path;
    return a;
  }

  // One list entry: a link when the item has a url, plain text otherwise.
  function entry(item, opts) {
    var node = item.url ? anchor(item.url, "entry") : el("div", "entry");
    node.appendChild(el("span", "entry-title", item.title));
    if (opts.summary && item.summary) node.appendChild(el("span", "entry-sum", item.summary));
    if (opts.meta && item.meta) node.appendChild(el("span", "entry-meta", item.meta));
    return node;
  }
  function entryList(items, opts) {
    var ul = el("ul");
    items.forEach(function (item) {
      var li = el("li");
      li.appendChild(entry(item, opts));
      ul.appendChild(li);
    });
    return ul;
  }

  // Projects as a plain list (menus, landing panel)
  function projectsList(container, opts) {
    if (!SITE.projects.length) { container.appendChild(el("p", "empty", "Nothing here yet.")); return; }
    container.appendChild(entryList(SITE.projects, opts));
  }
  // Projects as image cards (Projects page)
  function projectCards(container) {
    if (!SITE.projects.length) { container.appendChild(el("p", "empty", "Nothing here yet.")); return; }
    SITE.projects.forEach(function (p) {
      var card = anchor(p.url, "card");
      if (p.image) { var img = el("img"); img.src = ROOT + p.image; img.alt = ""; img.loading = "lazy"; card.appendChild(img); }
      var body = el("div", "card-body");
      body.appendChild(el("h3", "", p.title));
      if (p.summary) body.appendChild(el("p", "", p.summary));
      if (p.meta) body.appendChild(el("span", "entry-meta", p.meta));
      card.appendChild(body);
      container.appendChild(card);
    });
  }
  // Research split into Ongoing / Completed
  function researchGroups(container, opts) {
    [["Ongoing", SITE.research.ongoing], ["Completed", SITE.research.completed]].forEach(function (g) {
      var group = el("div", "group");
      group.appendChild(el("h3", "group-title", g[0]));
      if (g[1].length) group.appendChild(entryList(g[1], opts));
      else group.appendChild(el("p", "empty", "Nothing here yet."));
      container.appendChild(group);
    });
  }

  /* Header with hover menus */
  function buildHeader() {
    var host = document.getElementById("site-header");
    if (!host) return;
    var wrap = el("div", "wrap");
    wrap.appendChild(anchor("index.html", "brand", SITE.name));

    var nav = el("nav"); nav.setAttribute("aria-label", "Main");
    var ul = el("ul", "nav");

    // Projects menu
    var liP = el("li", "has-menu");
    liP.appendChild(anchor("projects/index.html", "", "Projects"));
    var menuP = el("div", "menu");
    projectsList(menuP, { summary: false, meta: true });
    menuP.appendChild(anchor("projects/index.html", "menu-all", "All projects \u2192"));
    liP.appendChild(menuP);

    // Research menu
    var liR = el("li", "has-menu");
    liR.appendChild(anchor("research/index.html", "", "Research"));
    var menuR = el("div", "menu");
    researchGroups(menuR, { summary: false, meta: true });
    menuR.appendChild(anchor("research/index.html", "menu-all", "All research \u2192"));
    liR.appendChild(menuR);

    // About (no menu)
    var liA = el("li");
    liA.appendChild(anchor("about/index.html", "", "About"));

    [liP, liR, liA].forEach(function (li) { ul.appendChild(li); });
    ["projects", "research", "about"].forEach(function (name, i) {
      if (PAGE === name) [liP, liR, liA][i].firstChild.setAttribute("aria-current", "page");
    });
    nav.appendChild(ul); wrap.appendChild(nav);
    host.className = "site-header"; host.innerHTML = ""; host.appendChild(wrap);

    // Touch screens: first tap opens the menu, second tap follows the link.
    function closeAll() { document.querySelectorAll(".has-menu.open").forEach(function (n) { n.classList.remove("open"); }); }
    document.querySelectorAll(".has-menu > a").forEach(function (a) {
      a.addEventListener("click", function (e) {
        if (!window.matchMedia("(hover: none)").matches) return;
        var li = a.parentNode;
        if (!li.classList.contains("open")) { e.preventDefault(); closeAll(); li.classList.add("open"); }
      });
    });
    document.addEventListener("click", function (e) { if (!e.target.closest(".has-menu")) closeAll(); });
    document.addEventListener("keydown", function (e) { if (e.key === "Escape") closeAll(); });
  }

  /* Footer */
  function buildFooter() {
    var host = document.getElementById("site-footer");
    if (!host) return;
    host.className = "site-footer";
    var wrap = el("div", "wrap", SITE.footer);
    host.appendChild(wrap);
  }

  /* Fill every <... data-list="projects|research" data-view="..."> placeholder */
  function fillLists() {
    document.querySelectorAll("[data-list]").forEach(function (node) {
      var kind = node.getAttribute("data-list"), view = node.getAttribute("data-view");
      if (kind === "projects" && view === "cards") projectCards(node);
      else if (kind === "projects") projectsList(node, { summary: true, meta: false });
      else if (kind === "research" && view === "full") researchGroups(node, { summary: true, meta: true });
      else if (kind === "research") researchGroups(node, { summary: false, meta: false });
    });
  }

  buildHeader();
  fillLists();
  buildFooter();
})();
