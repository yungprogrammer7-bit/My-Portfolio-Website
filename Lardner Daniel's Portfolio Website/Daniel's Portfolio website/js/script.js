document.documentElement.classList.add("js-ready");

/* =========================================================
   SITE CONFIG: edit this object to customise the website.
   Values marked PLACEHOLDER have not been supplied yet.
   A link of "#" or "" is treated as "not set" and is shown
   as unavailable instead of pretending to work.
   ========================================================= */
const siteConfig = {
  developer: {
    name: "Lardner Daniel",
    role: "Frontend Developer",
    tagline: "I build responsive, user-friendly web experiences with thoughtful design and clean, maintainable code.",
    email: "yungprogrammer7@gmail.com",
    location: "Abuja, Nigeria",
    about: [
      "I'm a frontend developer who enjoys turning ideas into clear, useful and accessible websites.",
      "I focus on responsive interfaces, practical JavaScript interactions and the small details that make digital experiences easier to use. I keep learning, building and refining my approach with every project."
    ],
    interests: [
      "Responsive web interfaces",
      "Accessible user experiences",
      "JavaScript interactions",
      "Readable, maintainable code"
    ],
    footer: "Frontend developer focused on responsive interfaces, thoughtful details and clean code.",
    cvFile: "assets/cv/lardner-daniel-cv.pdf",
    profileImage: "assets/images/profile-placeholder.svg",
    typedRoles: [
      "Frontend Developer",
      "Web Developer",
      "UI Developer",
      "Creative Problem Solver"
    ]
  },
  links: {
    github: "https://github.com/yungprogrammer7-bit",
    linkedin: "#",
    whatsappNumber: "+2349046370315",
    email: "mailto:yungprogrammer7@gmail.com"
  },
  skills: [
    {
      category: "Frontend development",
      description: "The core languages and UI tools used to build interfaces.",
      icon: "fa-solid fa-code",
      items: [
        { name: "HTML5", icon: "fa-brands fa-html5" },
        { name: "CSS3", icon: "fa-brands fa-css3-alt" },
        { name: "JavaScript", icon: "fa-brands fa-js" },
        { name: "React.js", icon: "fa-brands fa-react" },
        { name: "Tailwind CSS", icon: "fa-solid fa-wind" }
      ]
    },
    {
      category: "Tools and workflow",
      description: "Tools for writing, testing and maintaining code.",
      icon: "fa-solid fa-screwdriver-wrench",
      items: [
        { name: "Git", icon: "fa-brands fa-git-alt" },
        { name: "GitHub", icon: "fa-brands fa-github" },
        { name: "Visual Studio Code", icon: "fa-solid fa-laptop-code" },
        { name: "Browser Developer Tools", icon: "fa-solid fa-bug" }
      ]
    },
    {
      category: "Interface quality",
      description: "Principles that help make websites practical and inclusive.",
      icon: "fa-solid fa-layer-group",
      items: [
        { name: "Responsive Web Design", icon: "fa-solid fa-mobile-screen" },
        { name: "Accessibility", icon: "fa-solid fa-universal-access" },
        { name: "UI Implementation", icon: "fa-solid fa-object-group" },
        { name: "Web Performance Basics", icon: "fa-solid fa-gauge-high" }
      ]
    }
  ],
  projects: [
    {
      title: "Lardner Daniel Portfolio",
      category: "Websites",
      description: "A personal portfolio that brings together a developer profile, selected work, skills and contact information.",
      overview: "A responsive personal portfolio designed to make selected work, technical interests and contact details easy to explore.",
      focus: "Create a clear information structure with straightforward navigation, readable content and useful interactions across screen sizes.",
      features: [
        "Responsive navigation with grouped dropdown menus",
        "Project filtering and case-study details",
        "Light and dark themes",
        "Accessible FAQ accordion and contact form validation"
      ],
      technologies: ["HTML", "CSS", "JavaScript"],
      image: "assets/images/projects/Lardner_Daniel_pic.webp",
      liveDemoUrl: "",
      repositoryUrl: ""
    },
    {
      title: "Echolade — Text to Speech",
      category: "JavaScript Projects",
      description: "A text-to-speech interface concept with voice and playback controls.",
      overview: "A browser-focused text-to-speech project concept for turning written content into spoken audio.",
      focus: "Keep the writing area, voice selection and playback settings together in one clear interface.",
      features: [
        "Text input area with character feedback",
        "Voice selection control",
        "Speech speed, pitch and volume controls",
        "Speak, pause, resume and stop controls"
      ],
      technologies: ["HTML", "CSS", "JavaScript", "Browser Speech APIs"],
      image: "assets/images/projects/Echolade_pic.png",
      liveDemoUrl: "",
      repositoryUrl: ""
    }
  ],
  highlights: [
    {
      icon: "fa-solid fa-code",
      title: "Frontend foundation",
      detail: "HTML, CSS and JavaScript"
    },
    {
      icon: "fa-solid fa-mobile-screen-button",
      title: "Responsive by design",
      detail: "Layouts for different screen sizes"
    },
    {
      icon: "fa-solid fa-universal-access",
      title: "Accessibility-minded",
      detail: "Clear structure and usable controls"
    },
    {
      icon: "fa-solid fa-screwdriver-wrench",
      title: "Continuous improvement",
      detail: "Build, test and refine"
    }
  ],
  services: [
    { icon: "fa-solid fa-mobile-screen-button", title: "Responsive Website Development", description: "Websites that look and work well on every screen size." },
    { icon: "fa-solid fa-laptop-code", title: "Frontend Interface Development", description: "Clean, accessible interfaces built with modern HTML, CSS and JavaScript." },
    { icon: "fa-solid fa-rocket", title: "Landing Page Development", description: "Focused pages that explain an offer clearly and load quickly." },
    { icon: "fa-solid fa-palette", title: "Website Redesign", description: "Give an outdated site a fresh look and a clearer structure." },
    { icon: "fa-solid fa-screwdriver-wrench", title: "Website Maintenance", description: "Updates, fixes and small improvements after launch." },
    { icon: "fa-solid fa-pen-ruler", title: "UI Implementation", description: "Turn finished designs into working interfaces." }
  ],
  // Publish only feedback that was genuinely shared and approved.
  testimonials: [
    {
      quote: "I love the website Lardner Daniel created for me.",
      name: "Ogili Christian E.",
      role: "CEO",
      organization: "Ebube Interiors Ltd",
      relationship: "Client",
      approved: true
    }
  ],
  contact: {
    formEndpoint: "",
    whatsappNumber: "",
    whatsappMessage: "Hello Lardner, I found your portfolio and would like to talk.",
    availability: "Open to new projects and collaborations"
  }
};

/* ===================== SHARED HELPERS ===================== */
const selectElement = (selector, scope = document) => scope.querySelector(selector);
const selectAllElements = (selector, scope = document) => [...scope.querySelectorAll(selector)];
const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

function escapeHTML(value) {
  return String(value ?? "").replace(/[&<>"']/g, (character) => ({
    "&": "&amp;",
    "<": "&lt;",
    ">": "&gt;",
    '"': "&quot;",
    "'": "&#39;"
  })[character]);
}

function hasConfiguredLink(url) {
  return Boolean(url) && url !== "#";
}

function getConfigValue(configPath) {
  return configPath.split(".").reduce(
    (currentValue, propertyName) => currentValue?.[propertyName],
    siteConfig
  );
}

function buildWhatsAppUrl() {
  const configuredNumber = String(
    siteConfig.contact.whatsappNumber || siteConfig.links.whatsappNumber || ""
  ).trim();

  if (!configuredNumber || configuredNumber === "#") return "";
  if (/^https?:\/\//i.test(configuredNumber)) return configuredNumber;

  const internationalDigits = configuredNumber.replace(/\D/g, "");
  if (!internationalDigits) return "";

  return `https://wa.me/${internationalDigits}?text=${encodeURIComponent(siteConfig.contact.whatsappMessage)}`;
}

/** Return a real link when configured, otherwise a clearly disabled button. */
function createLinkElement({
  url,
  className,
  contentMarkup,
  accessibleLabel,
  openInNewTab = true
}) {
  if (!hasConfiguredLink(url)) {
    return `<button class="${className}" type="button" disabled aria-disabled="true" aria-label="${escapeHTML(accessibleLabel)} (not set up yet)" title="Not set up yet">${contentMarkup}</button>`;
  }

  const externalAttributes = openInNewTab && /^https?:/i.test(url)
    ? ' target="_blank" rel="noopener noreferrer"'
    : "";

  return `<a class="${className}" href="${escapeHTML(url)}"${externalAttributes} aria-label="${escapeHTML(accessibleLabel)}">${contentMarkup}</a>`;
}

function createIconMarkup(iconClass) {
  return `<i class="${iconClass}" aria-hidden="true"></i>`;
}

/* ===================== RENDER ===================== */
function renderStaticContent() {
  const developer = siteConfig.developer;
  const socialLinks = siteConfig.links;

  selectAllElements("[data-cfg]").forEach((element) => {
    element.textContent = getConfigValue(element.dataset.cfg) ?? "";
  });

  document.title = `${developer.name} | ${developer.role}`;

  const profileImage = selectElement("#profileImage");
  profileImage.src = developer.profileImage;
  profileImage.loading = "lazy";
  profileImage.decoding = "async";

  selectElement("#aboutCopy").innerHTML = developer.about
    .map((paragraph) => `<p>${escapeHTML(paragraph)}</p>`)
    .join("");

  selectElement("#focusAreas").innerHTML = developer.interests
    .map((interest) => `<li>${escapeHTML(interest)}</li>`)
    .join("");

  selectElement("#downloadCvButton").href = developer.cvFile;

  const socialMarkup = [
    createLinkElement({
      url: socialLinks.github,
      className: "",
      contentMarkup: createIconMarkup("fa-brands fa-github"),
      accessibleLabel: "GitHub"
    }),
    createLinkElement({
      url: socialLinks.linkedin,
      className: "",
      contentMarkup: createIconMarkup("fa-brands fa-linkedin-in"),
      accessibleLabel: "LinkedIn"
    }),
    createLinkElement({
      url: socialLinks.email,
      className: "",
      contentMarkup: createIconMarkup("fa-solid fa-envelope"),
      accessibleLabel: "Email",
      openInNewTab: false
    })
  ].map((linkMarkup) => `<li>${linkMarkup}</li>`).join("");

  selectElement("#heroSocialLinks").innerHTML = socialMarkup;
  const footerSocialLinks = selectElement("#footerSocialLinks");
  if (footerSocialLinks) footerSocialLinks.innerHTML = socialMarkup;
  selectElement("#currentYear").textContent = new Date().getFullYear();

  renderSkills();
  renderHighlights();
  renderServices();
  renderContactDetails();
  renderTestimonialsCarousel();
}

function renderSkills() {
  const skillsGrid = selectElement("#skillsGrid");
  skillsGrid.innerHTML = siteConfig.skills
    .filter((skillGroup) => skillGroup.items.length > 0)
    .map((skillGroup) => `
      <article class="card skill">
        <span class="card__icon">${createIconMarkup(skillGroup.icon)}</span>
        <h3>${escapeHTML(skillGroup.category)}</h3>
        <p class="skill__description">${escapeHTML(skillGroup.description)}</p>
        <ul>
          ${skillGroup.items.map((skill) => `
            <li>${createIconMarkup(skill.icon)}<span>${escapeHTML(skill.name)}</span></li>
          `).join("")}
        </ul>
      </article>
    `).join("");
}

function renderHighlights() {
  const highlightsGrid = selectElement("#highlightsGrid");
  highlightsGrid.innerHTML = siteConfig.highlights.map((highlight) => `
    <article class="highlight-card">
      <span class="card__icon">${createIconMarkup(highlight.icon)}</span>
      <div>
        <h3>${escapeHTML(highlight.title)}</h3>
        <p>${escapeHTML(highlight.detail)}</p>
      </div>
    </article>
  `).join("");
}

function renderServices() {
  const servicesGrid = selectElement("#serviceGrid");
  servicesGrid.innerHTML = siteConfig.services.map((service) => `
    <article class="card service-card">
      <span class="card__icon">${createIconMarkup(service.icon)}</span>
      <h3>${escapeHTML(service.title)}</h3>
      <p>${escapeHTML(service.description)}</p>
    </article>
  `).join("");
}

function renderContactDetails() {
  const developer = siteConfig.developer;
  const socialLinks = siteConfig.links;
  const whatsAppUrl = buildWhatsAppUrl();

  const contactItems = [
    {
      icon: "fa-solid fa-envelope",
      label: "Email",
      value: developer.email,
      action: `<button class="btn btn--sm" id="copyEmailButton" type="button">${createIconMarkup("fa-regular fa-copy")} Copy</button>`
    },
    {
      icon: "fa-brands fa-whatsapp",
      label: "WhatsApp",
      value: siteConfig.contact.whatsappNumber || socialLinks.whatsappNumber || "Not set up yet",
      action: createLinkElement({
        url: whatsAppUrl,
        className: "btn btn--sm",
        contentMarkup: "Chat",
        accessibleLabel: "Start a WhatsApp chat"
      })
    },
    {
      icon: "fa-brands fa-github",
      label: "GitHub",
      value: hasConfiguredLink(socialLinks.github)
        ? socialLinks.github.replace(/^https?:\/\//, "")
        : "Not set up yet",
      action: createLinkElement({
        url: socialLinks.github,
        className: "btn btn--sm",
        contentMarkup: "Open",
        accessibleLabel: "Open GitHub profile"
      })
    },
    {
      icon: "fa-brands fa-linkedin-in",
      label: "LinkedIn",
      value: hasConfiguredLink(socialLinks.linkedin)
        ? socialLinks.linkedin.replace(/^https?:\/\//, "")
        : "Not set up yet",
      action: createLinkElement({
        url: socialLinks.linkedin,
        className: "btn btn--sm",
        contentMarkup: "Open",
        accessibleLabel: "Open LinkedIn profile"
      })
    }
  ];

  const contactItemsMarkup = contactItems.map(({ icon, label, value, action }) => `
    <div class="card contact">
      <span class="card__icon">${createIconMarkup(icon)}</span>
      <div><strong>${escapeHTML(label)}</strong><span>${escapeHTML(value)}</span></div>
      ${action}
    </div>
  `).join("");

  const availabilityMarkup = siteConfig.contact.availability
    ? `<p class="availability-indicator">${escapeHTML(siteConfig.contact.availability)}</p>`
    : "";

  selectElement("#contactDetails").innerHTML = contactItemsMarkup + availabilityMarkup;
}

/* A single-slide carousel. Only genuine, approved feedback is published. */
function renderTestimonialsCarousel() {
  const carouselContainer = selectElement("#testimonialCarouselContainer");
  const approvedTestimonials = siteConfig.testimonials.filter((testimonial) =>
    testimonial.approved === true &&
    testimonial.quote?.trim() &&
    testimonial.name?.trim()
  );

  if (approvedTestimonials.length === 0) {
    carouselContainer.innerHTML = `
      <div class="card testimonial-empty-state">
        <p>Testimonials will appear here when collaborators have shared feedback that is approved for publication.</p>
      </div>
    `;
    return;
  }

  let activeIndex = 0;

  carouselContainer.innerHTML = `
    <div class="testimonial-carousel" role="region" aria-roledescription="carousel" aria-label="Client testimonials">
      <div class="testimonial-viewport" id="testimonialViewport" aria-live="polite" aria-atomic="true"></div>
      <div class="testimonial-navigation" aria-label="Testimonial controls">
        <button class="testimonial-navigation__arrow" id="previousTestimonialButton" type="button" aria-label="Previous testimonial" ${approvedTestimonials.length < 2 ? "disabled" : ""}>
          ${createIconMarkup("fa-solid fa-chevron-left")}
        </button>
        <div class="testimonial-navigation__dots" id="testimonialNavigationDots" aria-label="Choose a testimonial">
          ${approvedTestimonials.map((_, index) => `
            <button type="button" aria-label="Show testimonial ${index + 1}" aria-current="${index === 0 ? "true" : "false"}" ${approvedTestimonials.length < 2 ? "disabled" : ""}></button>
          `).join("")}
        </div>
        <button class="testimonial-navigation__arrow" id="nextTestimonialButton" type="button" aria-label="Next testimonial" ${approvedTestimonials.length < 2 ? "disabled" : ""}>
          ${createIconMarkup("fa-solid fa-chevron-right")}
        </button>
      </div>
      <p class="testimonial-navigation__count" id="testimonialSlideCounter" aria-live="polite">01 / ${String(approvedTestimonials.length).padStart(2, "0")}</p>
    </div>
  `;

  const testimonialViewport = selectElement("#testimonialViewport");
  const navigationDots = selectAllElements("#testimonialNavigationDots button");
  const previousButton = selectElement("#previousTestimonialButton");
  const nextButton = selectElement("#nextTestimonialButton");
  const slideCounter = selectElement("#testimonialSlideCounter");

  function renderActiveTestimonial() {
    const testimonial = approvedTestimonials[activeIndex];
    const authorInitials = testimonial.name.trim().split(/\s+/).slice(0, 2)
      .map((namePart) => namePart.charAt(0)).join("").toUpperCase();
    const authorRole = [testimonial.role, testimonial.organization].filter(Boolean).join(" · ");
    const currentSlide = String(activeIndex + 1).padStart(2, "0");
    const slideTotal = String(approvedTestimonials.length).padStart(2, "0");
    const portraitMarkup = testimonial.image
      ? `<img class="testimonial-card__portrait" src="${escapeHTML(testimonial.image)}" alt="Portrait of ${escapeHTML(testimonial.name)}" loading="lazy" decoding="async">`
      : `<img class="testimonial-card__portrait" src="assets/images/profile-placeholder.svg" alt="Generic profile illustration" loading="lazy" decoding="async">`;

    testimonialViewport.innerHTML = `
      <article class="testimonial-card" aria-label="Testimonial ${activeIndex + 1} of ${approvedTestimonials.length}">
        <div class="testimonial-card__author">
          ${portraitMarkup}
          <h3>${escapeHTML(testimonial.name)}</h3>
          <p>${escapeHTML(authorRole || testimonial.relationship || "Collaborator")}</p>
        </div>
        <blockquote class="testimonial-card__quote">${escapeHTML(testimonial.quote)}</blockquote>
      </article>
    `;

    navigationDots.forEach((button, dotIndex) => {
      button.setAttribute("aria-current", String(dotIndex === activeIndex));
    });
    slideCounter.textContent = `${currentSlide} / ${slideTotal}`;
  }

  function showTestimonial(nextIndex) {
    if (approvedTestimonials.length < 2 || nextIndex === activeIndex) return;
    activeIndex = (nextIndex + approvedTestimonials.length) % approvedTestimonials.length;
    renderActiveTestimonial();
  }

  previousButton.addEventListener("click", () => showTestimonial(activeIndex - 1));
  nextButton.addEventListener("click", () => showTestimonial(activeIndex + 1));
  navigationDots.forEach((button, dotIndex) => {
    button.addEventListener("click", () => showTestimonial(dotIndex));
  });

  renderActiveTestimonial();
}

function initializeThemeToggle() {
  const documentRoot = document.documentElement;
  const themeButton = selectElement("#themeToggleButton");
  const themeColorMeta = selectElement('meta[name="theme-color"]');

  function applyTheme(themeName) {
    documentRoot.dataset.theme = themeName;
    themeColorMeta.content = themeName === "dark" ? "#0B1020" : "#F7F8FD";
    themeButton.innerHTML = createIconMarkup(
      themeName === "dark" ? "fa-solid fa-moon" : "fa-solid fa-sun"
    );
    themeButton.setAttribute(
      "aria-label",
      themeName === "dark" ? "Switch to light theme" : "Switch to dark theme"
    );
  }

  let savedTheme = null;
  try {
    savedTheme = window.localStorage.getItem("theme");
  } catch (error) {
    // The theme still works when browser storage is unavailable.
  }

  // Dark mode is the site default. A previously saved visitor choice is respected.
  applyTheme(savedTheme || "dark");

  themeButton.addEventListener("click", () => {
    const nextTheme = documentRoot.dataset.theme === "dark" ? "light" : "dark";
    applyTheme(nextTheme);

    try {
      window.localStorage.setItem("theme", nextTheme);
    } catch (error) {
      // Ignore storage errors; the selected theme remains active for this page view.
    }
  });
}

/* ===================== SMOOTH SCROLL ===================== */
function initializeNavigation() {
  const siteHeader = selectElement("#header");
  const backToTopButton = selectElement("#backToTopButton");
  const mobileNavigation = selectElement("#mobileNavigation");
  const scrollProgress = selectElement("#scrollProgress");
  let scrollFrameRequested = false;

  // The navigation links are written in HTML. JavaScript only handles smooth scrolling and scroll feedback.
  const navigationDropdowns = selectAllElements(".mobile-nav-group");
  const mobileMenuButton = mobileNavigation?.querySelector(":scope > summary");
  const mobileMenuPanel = mobileNavigation?.querySelector(":scope > .menu--mobile");
  let mobileCloseTimer = null;

  const finishMobileMenuClose = () => {
    if (!mobileNavigation) return;
    mobileNavigation.open = false;
    mobileNavigation.classList.remove("is-closing");
    mobileNavigation.querySelectorAll(".mobile-nav-group[open]").forEach((group) => {
      group.open = false;
    });
  };

  const closeMobileMenu = () => {
    if (!mobileNavigation?.open || mobileNavigation.classList.contains("is-closing")) return;
    mobileNavigation.classList.add("is-closing");
    mobileMenuButton?.setAttribute("aria-expanded", "false");
    mobileMenuButton?.setAttribute("aria-label", "Open navigation menu");
    window.clearTimeout(mobileCloseTimer);
    mobileCloseTimer = window.setTimeout(finishMobileMenuClose, prefersReducedMotion ? 0 : 380);
  };

  const openMobileMenu = () => {
    if (!mobileNavigation) return;
    window.clearTimeout(mobileCloseTimer);
    mobileNavigation.classList.remove("is-closing");
    mobileNavigation.open = true;
    mobileMenuButton?.setAttribute("aria-expanded", "true");
    mobileMenuButton?.setAttribute("aria-label", "Close navigation menu");
  };

  // Keep the semantic details/summary control, but delay closing the drawer
  // until its transform transition finishes so the exit motion is visible.
  mobileMenuButton?.addEventListener("click", (event) => {
    event.preventDefault();
    if (mobileNavigation?.open && !mobileNavigation.classList.contains("is-closing")) {
      closeMobileMenu();
    } else {
      openMobileMenu();
    }
  });

  mobileMenuPanel?.addEventListener("transitionend", (event) => {
    if (event.target === mobileMenuPanel && event.propertyName === "transform" && mobileNavigation?.classList.contains("is-closing")) {
      window.clearTimeout(mobileCloseTimer);
      finishMobileMenuClose();
    }
  });

  // Desktop dropdowns are CSS-driven on hover and keyboard focus. Mobile groups retain native details behavior.

  document.addEventListener("click", (event) => {
    const clickedDropdown = event.target.closest(".nav-dropdown, .mobile-nav-group");
    navigationDropdowns.forEach((dropdown) => {
      if (dropdown !== clickedDropdown) dropdown.open = false;
    });

    // The fixed dimmed backdrop is a pseudo-element on the details wrapper.
    if (mobileNavigation?.open && (event.target === mobileNavigation || !mobileNavigation.contains(event.target))) {
      closeMobileMenu();
    }
  });

  const desktopNavigationQuery = window.matchMedia("(min-width: 960px)");
  desktopNavigationQuery.addEventListener?.("change", (event) => {
    if (event.matches && mobileNavigation?.open) finishMobileMenuClose();
  });

  document.addEventListener("keydown", (event) => {
    if (event.key !== "Escape") return;

    const openDropdown = navigationDropdowns.find((dropdown) => dropdown.open);
    if (openDropdown) {
      openDropdown.open = false;
      openDropdown.querySelector("summary")?.focus();
    }
    if (mobileNavigation?.open) {
      closeMobileMenu();
      mobileMenuButton?.focus();
    }
  });

  document.addEventListener("click", (event) => {
    const navigationLink = event.target.closest('a[href^="#"]');
    if (!navigationLink) return;

    const destinationHash = navigationLink.getAttribute("href");
    if (!destinationHash || destinationHash === "#" || destinationHash.length < 2) return;

    let destinationElement;
    try {
      destinationElement = document.querySelector(destinationHash);
    } catch (error) {
      return;
    }
    if (!destinationElement) return;

    event.preventDefault();
    const headerHeight = siteHeader?.getBoundingClientRect().height ?? 0;
    const targetTop = destinationElement.getBoundingClientRect().top + window.scrollY;
    const scrollDestination = Math.max(0, targetTop - headerHeight);

    window.scrollTo({
      top: scrollDestination,
      behavior: prefersReducedMotion ? "auto" : "smooth"
    });

    if (mobileNavigation?.open) closeMobileMenu();
    document.querySelectorAll(".mobile-nav-group[open]")
      .forEach((dropdown) => { dropdown.open = false; });

    if (window.location.hash !== destinationHash && /^https?:$/.test(window.location.protocol)) {
      window.history.pushState(null, "", destinationHash);
    }
  });

  const updateScrollInterface = () => {
    const documentHeight = document.documentElement.scrollHeight - window.innerHeight;
    const scrollPercentage = documentHeight > 0
      ? (window.scrollY / documentHeight) * 100
      : 0;

    siteHeader?.classList.toggle("scrolled", window.scrollY > 20);
    if (backToTopButton) backToTopButton.hidden = window.scrollY < 600;
    if (scrollProgress) {
      scrollProgress.querySelector("span").style.width = `${Math.min(100, scrollPercentage)}%`;
    }
    scrollFrameRequested = false;
  };

  window.addEventListener("scroll", () => {
    if (scrollFrameRequested) return;
    scrollFrameRequested = true;
    window.requestAnimationFrame(updateScrollInterface);
  }, { passive: true });

  backToTopButton?.addEventListener("click", () => {
    window.scrollTo({
      top: 0,
      behavior: prefersReducedMotion ? "auto" : "smooth"
    });
  });

  updateScrollInterface();
}

/* ===================== HERO ===================== */
function initializeTypingEffect() {
  const roleTextElement = selectElement("#rotatingRoleText");
  const roleDescriptions = siteConfig.developer.typedRoles;

  if (!roleTextElement || roleDescriptions.length === 0) return;
  if (prefersReducedMotion) {
    roleTextElement.textContent = roleDescriptions[0];
    return;
  }

  let roleIndex = 0;
  let characterIndex = 0;
  let isDeleting = false;

  function updateTypewriter() {
    const activeRole = roleDescriptions[roleIndex];
    roleTextElement.textContent = activeRole.slice(0, characterIndex);

    if (!isDeleting && characterIndex === activeRole.length) {
      isDeleting = true;
      window.setTimeout(updateTypewriter, 1400);
      return;
    }

    if (isDeleting && characterIndex === 0) {
      isDeleting = false;
      roleIndex = (roleIndex + 1) % roleDescriptions.length;
    }

    characterIndex += isDeleting ? -1 : 1;
    window.setTimeout(updateTypewriter, isDeleting ? 35 : 78);
  }

  updateTypewriter();
}

function initializeParticleBackground() {
  const particleCanvas = selectElement("#heroParticleCanvas");
  if (!particleCanvas || prefersReducedMotion || typeof particleCanvas.getContext !== "function") return;

  const canvasContext = particleCanvas.getContext("2d");
  if (!canvasContext) return;

  let canvasWidth = 0;
  let canvasHeight = 0;
  let particleNodes = [];
  let animationFrameId = 0;

  function resizeParticleCanvas() {
    const pixelRatio = Math.min(window.devicePixelRatio || 1, 2);
    canvasWidth = Math.max(1, particleCanvas.clientWidth);
    canvasHeight = Math.max(1, particleCanvas.clientHeight);
    particleCanvas.width = Math.round(canvasWidth * pixelRatio);
    particleCanvas.height = Math.round(canvasHeight * pixelRatio);
    canvasContext.setTransform(pixelRatio, 0, 0, pixelRatio, 0, 0);

    const particleCount = Math.min(40, Math.max(12, Math.floor(canvasWidth / 28)));
    particleNodes = Array.from({ length: particleCount }, () => ({
      x: Math.random() * canvasWidth,
      y: Math.random() * canvasHeight,
      radius: Math.random() * 1.6 + 0.5,
      speed: Math.random() * 0.3 + 0.08
    }));
  }

  function drawParticles() {
    canvasContext.clearRect(0, 0, canvasWidth, canvasHeight);
    canvasContext.fillStyle = "rgba(160,150,255,.55)";

    particleNodes.forEach((particle) => {
      particle.y -= particle.speed;
      if (particle.y < -4) {
        particle.y = canvasHeight + 4;
        particle.x = Math.random() * canvasWidth;
      }

      canvasContext.beginPath();
      canvasContext.arc(particle.x, particle.y, particle.radius, 0, Math.PI * 2);
      canvasContext.fill();
    });

    animationFrameId = window.requestAnimationFrame(drawParticles);
  }

  function startParticleAnimation() {
    if (animationFrameId) return;
    animationFrameId = window.requestAnimationFrame(drawParticles);
  }

  function stopParticleAnimation() {
    if (!animationFrameId) return;
    window.cancelAnimationFrame(animationFrameId);
    animationFrameId = 0;
  }

  resizeParticleCanvas();
  window.addEventListener("resize", resizeParticleCanvas, { passive: true });

  if ("IntersectionObserver" in window) {
    const visibilityObserver = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) startParticleAnimation();
      else stopParticleAnimation();
    });
    visibilityObserver.observe(particleCanvas);
  } else {
    startParticleAnimation();
  }
}

/* ===================== SCROLL REVEAL ===================== */
function initializeScrollReveal() {
  const revealSections = selectAllElements(".reveal");

  if (!("IntersectionObserver" in window)) {
    revealSections.forEach((section) => section.classList.add("in"));
    return;
  }

  const revealObserver = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (!entry.isIntersecting) return;
      entry.target.classList.add("in");
      revealObserver.unobserve(entry.target);
    });
  }, { threshold: 0.1 });

  revealSections.forEach((section) => revealObserver.observe(section));
}

/* ===================== PROJECTS AND CASE STUDIES ===================== */
function renderProjectLinks(project) {
  const availableProjectLinks = [];

  if (hasConfiguredLink(project.liveDemoUrl)) {
    availableProjectLinks.push(createLinkElement({
      url: project.liveDemoUrl,
      className: "btn btn--sm btn--primary",
      contentMarkup: `Live demo ${createIconMarkup("fa-solid fa-arrow-up-right-from-square")}`,
      accessibleLabel: `Live demo of ${project.title}`
    }));
  }

  if (hasConfiguredLink(project.repositoryUrl)) {
    availableProjectLinks.push(createLinkElement({
      url: project.repositoryUrl,
      className: "btn btn--sm",
      contentMarkup: `${createIconMarkup("fa-brands fa-github")} Code`,
      accessibleLabel: `GitHub repository for ${project.title}`
    }));
  }

  return availableProjectLinks.length > 0
    ? availableProjectLinks.join("")
    : '<span class="project-links-note">Public demo and repository links have not been added yet.</span>';
}

let lastFocusedProjectTrigger = null;

function openProjectCaseStudy(project, triggerElement) {
  lastFocusedProjectTrigger = triggerElement;

  selectElement("#caseStudyTitle").textContent = project.title;
  selectElement("#caseStudyDescription").textContent = project.overview || project.description;
  selectElement("#caseStudyFocus").textContent = project.focus || "Project details will be added soon.";
  selectElement("#caseStudyImage").src = project.image;
  selectElement("#caseStudyImage").alt = `${project.title} interface preview`;
  selectElement("#caseStudyTechnologies").innerHTML = project.technologies
    .map((technology) => `<span>${escapeHTML(technology)}</span>`)
    .join("");
  selectElement("#caseStudyFeatures").innerHTML = (project.features || [])
    .map((feature) => `<li>${escapeHTML(feature)}</li>`)
    .join("");
  selectElement("#caseStudyLinks").innerHTML = renderProjectLinks(project);

  const dialog = selectElement("#caseStudyDialog");
  dialog.hidden = false;
  document.body.classList.add("lock");
  selectElement("#closeCaseStudyButton").focus();
}

function closeProjectCaseStudy() {
  const dialog = selectElement("#caseStudyDialog");
  if (dialog.hidden) return;

  dialog.hidden = true;
  document.body.classList.remove("lock");
  lastFocusedProjectTrigger?.focus();
}

function initializeProjects() {
  const projectsGrid = selectElement("#projectsGrid");
  const projectFilters = selectElement("#projectFilters");
  const projects = siteConfig.projects;
  const categories = ["All", ...new Set(projects.map((project) => project.category))];

  projectsGrid.innerHTML = projects.map((project, projectIndex) => `
    <article class="card project-card" data-category="${escapeHTML(project.category)}">
      <div class="project-preview__toolbar" aria-hidden="true"><i></i><i></i><i></i><span>${hasConfiguredLink(project.liveDemoUrl) ? escapeHTML(project.liveDemoUrl.replace(/^https?:\/\//, "")) : "Project preview"}</span></div>
      <div class="project-card__preview">
        <img src="${escapeHTML(project.image)}" alt="Preview of ${escapeHTML(project.title)}" width="640" height="400" loading="lazy" decoding="async">
      </div>
      <div class="project-card__body">
        <div class="project-card__metadata"><span class="tag">${escapeHTML(project.category)}</span></div>
        <h3>${escapeHTML(project.title)}</h3>
        <p>${escapeHTML(project.description)}</p>
        <div class="technology-tags">${project.technologies.map((technology) => `<span>${escapeHTML(technology)}</span>`).join("")}</div>
        <div class="row">
          ${renderProjectLinks(project)}
          <button class="btn btn--sm" type="button" data-project-index="${projectIndex}">Case study</button>
        </div>
      </div>
    </article>
  `).join("");

  projectFilters.innerHTML = categories.map((category, index) => `
    <button type="button" aria-pressed="${index === 0}">${escapeHTML(category)}</button>
  `).join("");

  projectFilters.addEventListener("click", (event) => {
    const selectedButton = event.target.closest("button");
    if (!selectedButton) return;

    selectAllElements("button", projectFilters).forEach((button) => {
      button.setAttribute("aria-pressed", String(button === selectedButton));
    });

    selectAllElements(".project-card", projectsGrid).forEach((projectCard) => {
      const shouldHide = selectedButton.textContent !== "All" &&
        projectCard.dataset.category !== selectedButton.textContent;
      projectCard.classList.toggle("is-hidden", shouldHide);
    });
  });

  projectsGrid.addEventListener("click", (event) => {
    const detailsButton = event.target.closest("[data-project-index]");
    if (!detailsButton) return;

    const project = projects[Number(detailsButton.dataset.projectIndex)];
    if (project) openProjectCaseStudy(project, detailsButton);
  });

  selectElement("#closeCaseStudyButton").addEventListener("click", closeProjectCaseStudy);
  selectElement("#caseStudyDialog").addEventListener("click", (event) => {
    if (event.target.id === "caseStudyDialog") closeProjectCaseStudy();
  });
  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape") closeProjectCaseStudy();
  });

  selectElement("#caseStudyDialog").addEventListener("keydown", (event) => {
    if (event.key !== "Tab") return;

    const dialog = selectElement("#caseStudyDialog");
    const focusableElements = selectAllElements("button, a[href]", dialog)
      .filter((element) => element.offsetParent !== null && !element.disabled);
    if (focusableElements.length === 0) return;

    const firstElement = focusableElements[0];
    const lastElement = focusableElements[focusableElements.length - 1];

    if (event.shiftKey && document.activeElement === firstElement) {
      event.preventDefault();
      lastElement.focus();
    } else if (!event.shiftKey && document.activeElement === lastElement) {
      event.preventDefault();
      firstElement.focus();
    }
  });
}

/* ===================== CONTACT FORM ===================== */
function initializeContactForm() {
  const contactForm = selectElement("#contactForm");
  const formStatus = selectElement("#formStatus");
  const sendButton = selectElement("#sendMessageButton");
  const sendButtonLabel = selectElement("#sendMessageLabel");
  const contactConfig = siteConfig.contact;

  function showFormStatus(statusType, message) {
    formStatus.className = `status show ${statusType}`;
    formStatus.textContent = message;
  }

  function validateField(inputId, errorId, message) {
    const fieldInput = selectElement(`#${inputId}`);
    const errorElement = selectElement(`#${errorId}`);
    errorElement.textContent = message;
    fieldInput.closest(".field").classList.toggle("bad", Boolean(message));
    fieldInput.setAttribute("aria-invalid", String(Boolean(message)));

    if (message) {
      fieldInput.setAttribute("aria-describedby", errorId);
    } else {
      fieldInput.removeAttribute("aria-describedby");
    }

    return message === "";
  }

  function validateContactForm() {
    const contactName = selectElement("#contactName").value.trim();
    const contactEmail = selectElement("#contactEmail").value.trim();
    const contactSubject = selectElement("#contactSubject").value.trim();
    const contactMessage = selectElement("#contactMessage").value.trim();

    return [
      validateField("contactName", "contactNameError",
        contactName.length >= 2 ? "" : "Enter your full name."),
      validateField("contactEmail", "contactEmailError",
        /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(contactEmail)
          ? ""
          : "Enter a valid email address, like name@example.com."),
      validateField("contactSubject", "contactSubjectError",
        contactSubject.length >= 3 ? "" : "Enter a subject."),
      validateField("contactMessage", "contactMessageError",
        contactMessage.length >= 10 ? "" : "Write at least 10 characters.")
    ].every(Boolean);
  }

  contactForm.addEventListener("submit", async (event) => {
    event.preventDefault();

    if (!validateContactForm()) {
      contactForm.querySelector('[aria-invalid="true"]')?.focus();
      return;
    }

    if (!contactConfig.formEndpoint) {
      showFormStatus(
        "info",
        `This form isn't connected to a service yet, so no message was sent. Email ${siteConfig.developer.email} or use WhatsApp instead.`
      );
      return;
    }

    sendButton.classList.add("loading");
    sendButton.disabled = true;
    sendButtonLabel.textContent = "Sending…";

    try {
      const response = await fetch(contactConfig.formEndpoint, {
        method: "POST",
        headers: { Accept: "application/json" },
        body: new FormData(contactForm)
      });

      if (!response.ok) throw new Error(`Request failed: ${response.status}`);
      showFormStatus("ok", "Message sent. Thank you, I'll reply by email.");
      contactForm.reset();
    } catch (error) {
      showFormStatus("fail", `Your message could not be sent. Please email ${siteConfig.developer.email} instead.`);
    } finally {
      sendButton.classList.remove("loading");
      sendButton.disabled = false;
      sendButtonLabel.textContent = "Send message";
    }
  });

  selectElement("#copyEmailButton").addEventListener("click", async (event) => {
    const copyButton = event.currentTarget;
    const originalButtonMarkup = copyButton.innerHTML;

    try {
      await navigator.clipboard.writeText(siteConfig.developer.email);
      copyButton.innerHTML = `${createIconMarkup("fa-solid fa-check")} Copied`;
    } catch (error) {
      const temporaryInput = Object.assign(document.createElement("textarea"), {
        value: siteConfig.developer.email
      });
      document.body.appendChild(temporaryInput);
      temporaryInput.select();
      const copied = document.execCommand("copy");
      temporaryInput.remove();
      copyButton.textContent = copied ? "Copied" : "Copy failed";
    }

    window.setTimeout(() => {
      copyButton.innerHTML = originalButtonMarkup;
    }, 1800);
  });
}

/* ===================== INIT ===================== */
document.addEventListener("DOMContentLoaded", () => {
  renderStaticContent();
  initializeThemeToggle();
  initializeNavigation();
  initializeTypingEffect();
  initializeParticleBackground();
  initializeScrollReveal();
  initializeProjects();
  initializeContactForm();
});