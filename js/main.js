(function () {
  "use strict";

  var D = window.PORTFOLIO_DATA;

  function el(tag, className, html) {
    var node = document.createElement(tag);
    if (className) node.className = className;
    if (html !== undefined) node.innerHTML = html;
    return node;
  }

  function esc(s) {
    return String(s)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  function sectionHeader(parent, tag, title) {
    var head = el("div", "reveal");
    head.appendChild(el("div", "section-tag", esc(tag)));
    head.appendChild(el("h2", "section-title", esc(title)));
    parent.appendChild(head);
  }

  /* ---------- Nav ---------- */
  function renderNav() {
    var nav = document.getElementById("site-nav");
    var inner = el("div", "nav-inner");
    inner.appendChild(el("div", "nav-logo", esc(D.meta.logo)));
    var ul = el("ul", "nav-links");
    D.nav.forEach(function (item) {
      var li = el("li");
      var a = el("a", null, esc(item.label));
      a.href = item.href;
      li.appendChild(a);
      ul.appendChild(li);
    });
    inner.appendChild(ul);
    nav.appendChild(inner);

    var onScroll = function () {
      nav.classList.toggle("scrolled", window.scrollY > 10);
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
  }

  /* ---------- Hero ---------- */
  function renderHero() {
    var root = document.getElementById("about");
    var c = el("div", "container");

    c.appendChild(el("p", "hero-status", esc(D.meta.status) + " · " + esc(D.meta.location)));

    // Last word of the name gets the serif-italic accent.
    var nameParts = D.profile.name.trim().split(" ");
    var lastName = nameParts.pop();
    c.appendChild(
      el("h1", null, esc(nameParts.join(" ")) + " <em>" + esc(lastName) + "</em>")
    );

    c.appendChild(el("p", "hero-role", esc(D.hero.role)));
    c.appendChild(el("p", "hero-intro", esc(D.profile.tagline)));

    var actions = el("div", "hero-actions");
    D.hero.actions.forEach(function (a) {
      var btn = el("a", "btn " + (a.primary ? "btn-primary" : "btn-secondary"), esc(a.label));
      btn.href = a.href;
      actions.appendChild(btn);
    });
    c.appendChild(actions);

    var stats = el("div", "hero-stats");
    D.hero.stats.forEach(function (s) {
      var item = el("div", "stat");
      item.appendChild(el("div", "stat-value", esc(s.value)));
      item.appendChild(el("div", "stat-label", esc(s.label)));
      stats.appendChild(item);
    });
    c.appendChild(stats);

    root.appendChild(c);
  }

  /* ---------- About ---------- */
  function renderAbout() {
    var c = el("div", "container");
    sectionHeader(c, D.about.tag, D.about.title);
    var body = el("div", "about-body reveal");
    D.about.paragraphs.forEach(function (p) {
      body.appendChild(el("p", null, p)); // trusted HTML from data.js (allows <strong>)
    });
    c.appendChild(body);
    document.getElementById("about-section").appendChild(c);
  }

  /* ---------- Experience ---------- */
  function renderExperience() {
    var c = el("div", "container");
    sectionHeader(c, D.experience.tag, D.experience.title);
    var list = el("div", "timeline");
    D.experience.items.forEach(function (job) {
      var item = el("article", "timeline-item reveal");
      item.appendChild(el("div", "timeline-period", esc(job.period)));

      var body = el("div", "timeline-body");
      body.appendChild(el("h3", "timeline-role", esc(job.role)));

      var company = job.companyUrl
        ? '<a href="' + esc(job.companyUrl) + '" target="_blank" rel="noopener">' +
          esc(job.company) + " ↗</a> · " + esc(job.location)
        : esc(job.company) + " · " + esc(job.location);
      body.appendChild(el("p", "timeline-company", company));

      body.appendChild(el("p", "timeline-desc", esc(job.description)));

      var tags = el("div", "timeline-tags");
      job.tags.forEach(function (t) {
        tags.appendChild(el("span", "tag", esc(t)));
      });
      body.appendChild(tags);

      item.appendChild(body);
      list.appendChild(item);
    });
    c.appendChild(list);
    document.getElementById("experience").appendChild(c);
  }

  /* ---------- Expertise ---------- */
  function renderExpertise() {
    var c = el("div", "container");
    sectionHeader(c, D.expertise.tag, D.expertise.title);
    var grid = el("div", "expertise-grid");
    D.expertise.items.forEach(function (item, i) {
      var card = el("div", "expertise-item reveal");
      card.appendChild(el("div", "expertise-num", String(i + 1).padStart(2, "0")));
      card.appendChild(el("h3", null, esc(item.title)));
      card.appendChild(el("p", null, esc(item.description)));
      grid.appendChild(card);
    });
    c.appendChild(grid);
    document.getElementById("expertise").appendChild(c);
  }

  /* ---------- Skills ---------- */
  function renderSkills() {
    var c = el("div", "container");
    sectionHeader(c, D.skills.tag, D.skills.title);
    var grid = el("div", "skills-grid");
    D.skills.groups.forEach(function (group) {
      var col = el("div", "skill-group reveal");
      col.appendChild(el("h4", null, esc(group.category)));
      var ul = el("ul");
      group.items.forEach(function (s) {
        ul.appendChild(el("li", null, esc(s)));
      });
      col.appendChild(ul);
      grid.appendChild(col);
    });
    c.appendChild(grid);
    document.getElementById("skills").appendChild(c);
  }

  /* ---------- Education ---------- */
  function renderEducation() {
    var c = el("div", "container");
    sectionHeader(c, D.education.tag, D.education.title);
    var list = el("div", "edu-list");
    D.education.items.forEach(function (e) {
      var item = el("div", "edu-item reveal");
      item.appendChild(el("div", "edu-badge", esc(e.badge)));
      var info = el("div", "edu-info");
      info.appendChild(el("h3", "edu-degree", esc(e.degree)));
      info.appendChild(el("div", "edu-school", esc(e.school)));
      info.appendChild(el("p", "edu-desc", esc(e.description)));
      item.appendChild(info);
      list.appendChild(item);
    });
    c.appendChild(list);
    document.getElementById("education").appendChild(c);
  }

  /* ---------- Contact ---------- */
  function renderContact() {
    var c = el("div", "container reveal");
    c.appendChild(el("div", "section-tag", esc(D.contact.tag)));
    c.appendChild(el("h2", "section-title", esc(D.contact.title)));
    c.appendChild(el("p", "contact-desc", esc(D.contact.description)));
    var links = el("div", "contact-links");
    D.contact.links.forEach(function (l) {
      var a = el("a", "btn " + (l.primary ? "btn-primary" : "btn-secondary"), esc(l.label));
      a.href = l.href;
      if (l.href.indexOf("http") === 0) {
        a.target = "_blank";
        a.rel = "noopener";
      }
      links.appendChild(a);
    });
    c.appendChild(links);
    document.getElementById("contact").appendChild(c);
  }

  /* ---------- Footer ---------- */
  function renderFooter() {
    var inner = el("div", "footer-inner");
    inner.appendChild(el("div", null, esc(D.footer.left)));
    inner.appendChild(
      el(
        "div",
        null,
        esc(D.footer.right) +
          ' · <a href="' + esc(D.meta.linkedin) + '" target="_blank" rel="noopener">LinkedIn ↗</a>'
      )
    );
    document.getElementById("site-footer").appendChild(inner);
  }

  /* ---------- Scroll reveal ---------- */
  function initReveal() {
    var targets = document.querySelectorAll(".reveal");
    if (!("IntersectionObserver" in window)) {
      targets.forEach(function (t) { t.classList.add("visible"); });
      return;
    }
    var io = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            entry.target.classList.add("visible");
            io.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12, rootMargin: "0px 0px -40px 0px" }
    );
    targets.forEach(function (t) { io.observe(t); });
  }

  document.title = D.profile.name + " — " + D.profile.title;
  document
    .querySelector('meta[name="description"]')
    .setAttribute("content", D.profile.tagline);

  renderNav();
  renderHero();
  renderAbout();
  renderExperience();
  renderExpertise();
  renderSkills();
  renderEducation();
  renderContact();
  renderFooter();
  initReveal();
})();
