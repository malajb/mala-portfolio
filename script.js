(() => {
  "use strict";

  const data = window.PORTFOLIO_DATA || {};

  /* -------------------------------------------
   * 1. Mobile Navigation Toggle (Accessible)
   * ------------------------------------------- */
  const menuToggle = document.querySelector(".menu-toggle");
  const mobileMenu = document.getElementById("mobile-menu");

  if (menuToggle && mobileMenu) {
    menuToggle.addEventListener("click", () => {
      const expanded = menuToggle.getAttribute("aria-expanded") === "true";
      menuToggle.setAttribute("aria-expanded", String(!expanded));
      mobileMenu.hidden = expanded;
    });

    mobileMenu.querySelectorAll("a").forEach((link) => {
      link.addEventListener("click", () => {
        menuToggle.setAttribute("aria-expanded", "false");
        mobileMenu.hidden = true;
      });
    });

    document.addEventListener("keydown", (event) => {
      if (event.key === "Escape" && menuToggle.getAttribute("aria-expanded") === "true") {
        menuToggle.setAttribute("aria-expanded", "false");
        mobileMenu.hidden = true;
        menuToggle.focus();
      }
    });
  }

  /* -------------------------------------------
   * 2. Hydrate Sections from portfolio-data.js
   * ------------------------------------------- */
  function createEl(tag, className, text) {
    const el = document.createElement(tag);
    if (className) el.className = className;
    if (text !== undefined) el.textContent = text;
    return el;
  }

  // About section
  if (data.about) {
    const aboutHeading = document.getElementById("about-heading");
    const aboutIntro = document.getElementById("about-intro");
    const aboutStyle = document.getElementById("about-style");
    const aboutExploring = document.getElementById("about-exploring");
    if (aboutHeading) aboutHeading.textContent = data.about.heading;
    if (aboutIntro) aboutIntro.textContent = data.about.intro;
    if (aboutStyle) aboutStyle.textContent = data.about.workingStyle;
    if (aboutExploring) aboutExploring.textContent = data.about.currentlyExploring;
  }

  // Selected Work (Problem / Approach / Contribution / Outcome)
  const workGrid = document.getElementById("selected-work-grid");
  if (workGrid && Array.isArray(data.selectedWork)) {
    const cards = data.selectedWork.map((item) => {
      const article = createEl("article", "work-card");

      const head = createEl("div", "work-head");
      head.append(
        createEl("span", "work-domain", item.domain),
        createEl("span", "work-year", item.year)
      );

      const title = createEl("h3", "", item.title);
      const venue = createEl("p", "work-venue", item.venue);

      // Schematic placeholder diagram
      const diagram = createEl("div", "work-diagram");
      diagram.setAttribute("aria-label", item.visualLabel);
      const nodesRow = createEl("div", "work-diagram-nodes");
      item.visualNodes.forEach((nodeText, idx) => {
        nodesRow.appendChild(createEl("span", "diagram-node", nodeText));
        if (idx < item.visualNodes.length - 1) {
          nodesRow.appendChild(createEl("span", "diagram-arrow", "→"));
        }
      });
      diagram.append(nodesRow, createEl("p", "work-diagram-caption", item.visualLabel));

      // Narrative definition list
      const narrative = createEl("dl", "work-narrative");
      const pairs = [
        ["Problem:", item.problem],
        ["Approach:", item.approach],
        ["Contribution:", item.contribution],
        ["Outcome:", item.outcome],
      ];
      pairs.forEach(([label, copy]) => {
        const row = document.createElement("div");
        row.append(createEl("dt", "", label), createEl("dd", "", copy));
        narrative.appendChild(row);
      });

      article.append(head, title, venue, diagram, narrative);
      return article;
    });

    workGrid.replaceChildren(...cards);
  }

  // Skill Groups (No arbitrary bars)
  const skillsGrid = document.getElementById("skills-grid");
  if (skillsGrid && Array.isArray(data.skillGroups)) {
    const cards = data.skillGroups.map((group) => {
      const card = createEl("article", "skill-card");
      card.append(
        createEl("h3", "", group.category),
        createEl("p", "skill-summary", group.summary)
      );
      const list = createEl("ul", "skill-list");
      group.items.forEach((skill) => list.appendChild(createEl("li", "", skill)));
      card.appendChild(list);
      return card;
    });
    skillsGrid.replaceChildren(...cards);
  }

  // Publications & Filter Pills
  const pubGrid = document.getElementById("pub-grid");
  if (pubGrid && Array.isArray(data.publications)) {
    const cards = data.publications.map((pub) => {
      const card = createEl("article", "pub-card");
      card.dataset.category = pub.filterTags.join(" ");

      const meta = createEl("div", "pub-meta");
      const isJournal = pub.filterTags.includes("journal");
      meta.append(
        createEl("span", isJournal ? "pub-badge pub-badge-journal" : "pub-badge", pub.categoryLabel),
        createEl("span", "pub-year", pub.year)
      );

      card.append(
        meta,
        createEl("h3", "", pub.title),
        createEl("p", "pub-venue", `${pub.venue} · ${pub.affiliationNote}`)
      );
      return card;
    });
    pubGrid.replaceChildren(...cards);
  }

  const filterPills = document.querySelectorAll(".filter-pill");
  filterPills.forEach((pill) => {
    pill.addEventListener("click", () => {
      const selected = pill.dataset.filter || "all";
      filterPills.forEach((btn) => btn.classList.toggle("is-active", btn === pill));

      if (!pubGrid) return;
      pubGrid.querySelectorAll(".pub-card").forEach((card) => {
        const categories = (card.dataset.category || "").split(/\s+/);
        card.hidden = !(selected === "all" || categories.includes(selected));
      });
    });
  });

  // Experience Timeline
  const expList = document.getElementById("experience-list");
  if (expList && Array.isArray(data.experience)) {
    const items = data.experience.map((exp) => {
      const li = createEl("li", exp.current ? "timeline-item is-current" : "timeline-item");
      li.append(
        createEl("span", "time-pill", exp.period),
        createEl("h4", "", exp.role),
        createEl("p", "", exp.organization)
      );
      return li;
    });
    expList.replaceChildren(...items);
  }

  // Education Stack
  const eduList = document.getElementById("education-list");
  if (eduList && Array.isArray(data.education)) {
    const cards = data.education.map((edu) => {
      const card = createEl("article", edu.highlight ? "degree-card degree-card-accent" : "degree-card");
      const info = document.createElement("div");
      info.append(createEl("h4", "", edu.degree), createEl("p", "", edu.institution));
      card.append(createEl("span", "degree-year", edu.year), info);
      return card;
    });
    eduList.replaceChildren(...cards);
  }

  // Campus Responsibilities
  const respList = document.getElementById("responsibilities-list");
  if (respList && Array.isArray(data.responsibilities)) {
    const cards = data.responsibilities.map((resp) => {
      const card = createEl("div", "role-card");
      card.append(
        createEl("span", "role-tag", resp.period),
        createEl("strong", "", resp.role),
        createEl("small", "", resp.institution)
      );
      return card;
    });
    respList.replaceChildren(...cards);
  }

  /* -------------------------------------------
   * 3. Coding Study Modules (Tabs)
   * ------------------------------------------- */
  const CODING_MODULES = data.codingLessons || {};
  const tabButtons = document.querySelectorAll(".topic-tab");
  const topicStage = document.getElementById("topic-stage");
  const stageLabel = document.getElementById("stage-label");
  const stageTitle = document.getElementById("stage-title");
  const stageDesc = document.getElementById("stage-desc");
  const stagePoints = document.getElementById("stage-points");
  const stageFile = document.getElementById("stage-file");
  const stageCode = document.getElementById("stage-code");
  const stageTip = document.getElementById("stage-tip");

  function renderCodingModule(topicKey) {
    const mod = CODING_MODULES[topicKey];
    if (!mod || !topicStage) return;

    tabButtons.forEach((btn) => {
      const active = btn.dataset.topic === topicKey;
      btn.classList.toggle("is-active", active);
      btn.setAttribute("aria-selected", String(active));
    });

    topicStage.setAttribute("aria-labelledby", mod.tabId);
    stageLabel.textContent = mod.label;
    stageTitle.textContent = mod.title;
    stageDesc.textContent = mod.desc;
    stageFile.textContent = mod.file;

    stagePoints.replaceChildren(
      ...mod.points.map((point) => createEl("li", "", point))
    );

    const codeEl = document.createElement("code");
    codeEl.textContent = mod.code;
    stageCode.replaceChildren(codeEl);

    const tipStrong = createEl("strong", "", mod.tipPrefix + " ");
    stageTip.replaceChildren(tipStrong, document.createTextNode(mod.tipBody));
  }

  tabButtons.forEach((btn) => {
    btn.addEventListener("click", () => renderCodingModule(btn.dataset.topic));
  });
  renderCodingModule("logic");

  /* -------------------------------------------
   * 4. Live NLP Sentence Workshop
   * ------------------------------------------- */
  const STOP_WORDS = new Set([
    "a", "an", "and", "are", "as", "at", "be", "but", "by", "every", "for",
    "from", "has", "have", "he", "her", "his", "how", "i", "if", "in", "into",
    "is", "it", "its", "made", "makes", "make", "more", "my", "of", "on", "or",
    "our", "she", "so", "that", "the", "their", "them", "there", "these",
    "they", "this", "to", "turn", "up", "was", "we", "were", "what", "when",
    "where", "which", "who", "with", "yet", "you", "your",
  ]);

  const POSITIVE_WORDS = new Set([
    "bright", "clear", "clearer", "clarity", "creative", "curious", "curiosity",
    "discoveries", "discovery", "enjoy", "friendly", "good", "great", "grow",
    "helpful", "joy", "kind", "learn", "meaning", "patient", "patience",
    "pleasant", "progress", "refine", "shine", "smart", "subtle", "warm",
    "welcome", "wonder",
  ]);

  const REFLECTIVE_WORDS = new Set([
    "bug", "challenge", "complex", "confused", "difficult", "error", "fear",
    "hard", "problem", "question", "stuck", "tricky", "uncertain",
  ]);

  const nlpInput = document.getElementById("nlp-input");
  const presetBtns = document.querySelectorAll(".preset-btn");
  const metricWords = document.getElementById("metric-words");
  const metricKeywords = document.getElementById("metric-keywords");
  const metricUnique = document.getElementById("metric-unique");
  const metricTone = document.getElementById("metric-tone");
  const tokensContainer = document.getElementById("nlp-tokens");
  const keywordsContainer = document.getElementById("nlp-keywords");
  const bigramsContainer = document.getElementById("nlp-bigrams");

  function makeChip(text, extraClass = "") {
    return createEl("span", extraClass ? `token-chip ${extraClass}` : "token-chip", text);
  }

  function analyzeSentence(rawText) {
    const text = rawText.trim();
    if (!text) {
      metricWords.textContent = "0";
      metricKeywords.textContent = "0";
      metricUnique.textContent = "0%";
      metricTone.textContent = "Waiting…";
      tokensContainer.replaceChildren(createEl("span", "empty-note", "Type a sentence above to see its tokens."));
      keywordsContainer.replaceChildren(createEl("span", "empty-note", "Core concepts will appear here."));
      bigramsContainer.replaceChildren(createEl("span", "empty-note", "Word pairs will appear here."));
      return;
    }

    const rawTokens = text.match(/[A-Za-z0-9]+(?:['’-][A-Za-z0-9]+)*|[.,!?;:]/g) || [];
    const wordTokens = rawTokens
      .filter((t) => /^[A-Za-z0-9]/.test(t))
      .map((t) => t.toLowerCase());

    const keywords = wordTokens.filter((w) => !STOP_WORDS.has(w) && w.length > 1);
    const uniqueKeywords = [...new Set(keywords)];
    const uniqueRatio = wordTokens.length
      ? Math.round((new Set(wordTokens).size / wordTokens.length) * 100)
      : 0;

    const bigrams = [];
    for (let i = 0; i < wordTokens.length - 1; i += 1) {
      bigrams.push(`${wordTokens[i]} → ${wordTokens[i + 1]}`);
    }

    let posScore = 0;
    let refScore = 0;
    wordTokens.forEach((w) => {
      if (POSITIVE_WORDS.has(w)) posScore += 1;
      if (REFLECTIVE_WORDS.has(w)) refScore += 1;
    });

    let toneLabel = "Neutral / Descriptive";
    if (posScore > refScore && posScore > 0) {
      toneLabel = "Constructive";
    } else if (refScore > posScore) {
      toneLabel = "Analytical / Questioning";
    } else if (posScore > 0 && refScore > 0) {
      toneLabel = "Balanced Inquiry";
    }

    metricWords.textContent = String(wordTokens.length);
    metricKeywords.textContent = String(uniqueKeywords.length);
    metricUnique.textContent = `${uniqueRatio}%`;
    metricTone.textContent = toneLabel;

    tokensContainer.replaceChildren(...rawTokens.map((tok, idx) => makeChip(`${idx + 1}: ${tok}`)));

    if (uniqueKeywords.length) {
      keywordsContainer.replaceChildren(...uniqueKeywords.map((kw) => makeChip(kw, "is-keyword")));
    } else {
      keywordsContainer.replaceChildren(createEl("span", "empty-note", "Try adding a few content words."));
    }

    if (bigrams.length) {
      bigramsContainer.replaceChildren(...bigrams.map((bg) => makeChip(bg, "is-bigram")));
    } else {
      bigramsContainer.replaceChildren(createEl("span", "empty-note", "Add at least two words to form a bigram."));
    }
  }

  if (nlpInput) {
    nlpInput.addEventListener("input", () => analyzeSentence(nlpInput.value));
    presetBtns.forEach((btn) => {
      btn.addEventListener("click", () => {
        nlpInput.value = btn.dataset.sample || "";
        analyzeSentence(nlpInput.value);
      });
    });
    analyzeSentence(nlpInput.value);
  }

  /* -------------------------------------------
   * 5. Clipboard & Honest Mailto Draft Composer
   * ------------------------------------------- */
  async function copyText(text) {
    if (navigator.clipboard && window.isSecureContext) {
      await navigator.clipboard.writeText(text);
      return true;
    }
    const helper = document.createElement("textarea");
    helper.value = text;
    helper.setAttribute("readonly", "");
    helper.style.position = "fixed";
    helper.style.opacity = "0";
    document.body.appendChild(helper);
    helper.select();
    const ok = document.execCommand("copy");
    document.body.removeChild(helper);
    return ok;
  }

  const officialEmail = (data.profile && data.profile.email) || "mala.jb@gecbh.ac.in";
  const copyEmailBtn = document.getElementById("copy-email-btn");
  const copyFeedback = document.getElementById("copy-feedback");

  if (copyEmailBtn && copyFeedback) {
    copyEmailBtn.addEventListener("click", async () => {
      try {
        await copyText(officialEmail);
        copyFeedback.textContent = `Copied ${officialEmail} to clipboard.`;
      } catch {
        copyFeedback.textContent = `Academic email: ${officialEmail}`;
      }
    });
  }

  const noteComposer = document.getElementById("note-composer");
  const copyNoteBtn = document.getElementById("copy-note-btn");
  const studentTopic = document.getElementById("student-topic");
  const studentQuestion = document.getElementById("student-question");
  const composerStatus = document.getElementById("composer-status");

  function buildDraftText() {
    const question = studentQuestion ? studentQuestion.value.trim() : "";
    const topic = studentTopic ? studentTopic.value : "Academic Inquiry";
    return {
      topic,
      question,
      body: `Respected Mrs. Mala J B,\n\nTopic: ${topic}\n\n${question}\n\nRegards,`,
    };
  }

  if (noteComposer && composerStatus) {
    noteComposer.addEventListener("submit", (event) => {
      event.preventDefault();
      const draft = buildDraftText();
      if (!draft.question) {
        composerStatus.textContent = "Please write a brief message before opening an email draft.";
        if (studentQuestion) studentQuestion.focus();
        return;
      }

      const mailtoUrl = `mailto:${encodeURIComponent(officialEmail)}?subject=${encodeURIComponent(draft.topic)}&body=${encodeURIComponent(draft.body)}`;
      window.location.href = mailtoUrl;
      composerStatus.textContent = "Opening your email client with this draft…";
    });
  }

  if (copyNoteBtn && composerStatus) {
    copyNoteBtn.addEventListener("click", async () => {
      const draft = buildDraftText();
      if (!draft.question) {
        composerStatus.textContent = "Write a brief message first to copy it.";
        if (studentQuestion) studentQuestion.focus();
        return;
      }
      try {
        await copyText(`To: ${officialEmail}\nSubject: ${draft.topic}\n\n${draft.body}`);
        composerStatus.textContent = "Draft copied to clipboard—paste into your email app.";
      } catch {
        composerStatus.textContent = `Please email ${officialEmail} directly.`;
      }
    });
  }

  /* -------------------------------------------
   * 6. Gentle Scroll Reveal
   * ------------------------------------------- */
  const revealItems = document.querySelectorAll(".reveal");
  if ("IntersectionObserver" in window && revealItems.length) {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.1 }
    );
    revealItems.forEach((el) => observer.observe(el));
  } else {
    revealItems.forEach((el) => el.classList.add("is-visible"));
  }
})();
