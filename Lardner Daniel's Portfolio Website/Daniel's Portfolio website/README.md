# Lardner Daniel Portfolio

A lightweight, static portfolio built with semantic **HTML**, **CSS** and **vanilla JavaScript**. React.js and Tailwind CSS are presented in the skills section only; they are not dependencies used to build this website.

## Run locally

Open `index.html` in a browser, or use VS Code Live Server (right-click `index.html` and choose **Open with Live Server**).

## Project structure

- `index.html` — homepage, grouped dropdown navigation, project case studies, development timeline, testimonials, FAQ and contact form.
- `faq.html` — standalone frequently asked questions page.
- `privacy-policy.html` — privacy policy starting template.
- `terms-and-conditions.html` — terms and conditions starting template.
- `css/style.css` — design tokens, layout, compact FAQ/testimonial sections, responsive styles, transitions and reduced-motion support.
- `js/script.js` — configuration, content rendering, theme switch, smooth scrolling, project case studies, testimonial carousel and contact validation.
- `js/faq.js` — accessible one-question-at-a-time FAQ accordion.
- `assets/` — screenshots and downloadable CV files.

## Update your content

Edit the `siteConfig` object near the top of `js/script.js`:

- `developer` — name, role, introduction, profile image and `cvFile` path.
- `links` — public GitHub and LinkedIn URLs, WhatsApp number and email link.
- `skills` — skill groups and the technologies displayed in each group.
- `projects` — project descriptions, screenshots, overview, design focus, `technologies`, `liveDemoUrl` and `repositoryUrl`.
- `testimonials` — publish only genuine feedback that the person has approved. The carousel is designed to show one testimonial at a time.
- `highlights` — factual development principles shown below the hero.
- `contact.formEndpoint` — set this to a real form-service endpoint before expecting the form to send messages.

The additional testimonial entries from earlier drafts were intentionally removed. Do not add invented client names, quotes, ratings or endorsements.

## Navigation

The desktop and mobile navigation links are static HTML. Related destinations are grouped into native HTML `<details>` dropdowns. Desktop dropdowns reveal on hover and keyboard focus; the mobile drawer slides in and out with an accessible hamburger control. JavaScript preserves the drawer exit animation, supplies smooth in-page scrolling and scroll progress feedback, and closes the drawer after a destination is selected.

## Skills and website technology

React.js and Tailwind CSS appear in the portfolio's skills display only. The website itself remains a no-build static project using HTML, CSS and vanilla JavaScript.

## Contact form

The contact form validates fields in the browser. It does not send or store messages until a real endpoint is configured in `siteConfig.contact.formEndpoint`. Visitors can use the direct email and WhatsApp links in the meantime.

## Before publishing

Verify the profile details, CV, social links, project URLs, project descriptions and all contact information. Replace the profile illustration with a suitable portrait if you want a personal photo. Keep the Privacy Policy and Terms and Conditions aligned with the services, form provider, analytics and third-party scripts you actually use; the included pages are starting templates, not legal advice.

## Code conventions

- Use descriptive component names such as `content-section`, `project-card`, `testimonial-card` and `site-footer`.

- Use descriptive BEM-style names for layout and component classes, IDs, variables, functions and configuration properties.
- Keep navigation links in HTML rather than creating them at runtime.
- Keep content data in `siteConfig` and rendering logic in named functions.
- Escape dynamic text before placing it into HTML.
- Respect reduced-motion preferences and preserve keyboard navigation.

## Deploy

Upload the project folder to a static host such as Netlify, GitHub Pages, Vercel or Cloudflare Pages. After choosing your real domain, add the canonical URL and matching `og:url` metadata to `index.html`. These were intentionally left unset so the project does not point search engines to an unconfirmed domain.
