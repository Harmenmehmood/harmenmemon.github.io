# Harmen Mehmood — Developer Portfolio

A modern, responsive, and professional portfolio website for **Harmen Mehmood**, a Full Stack Web Developer. Built entirely with **HTML5, CSS3, and vanilla JavaScript (ES6)** — no frameworks, no libraries, no build tools required.

🔗 **Live Demo:** _Add your GitHub Pages link here after deployment_

---

## ✨ Features

- **Dark theme** with a purple → cyan gradient identity (`#4F46E5` → `#06B6D4`)
- **Glassmorphism cards** across skills, services, projects, timeline and contact
- **Sticky, responsive navbar** with animated mobile hamburger menu
- **Typing animation** in the Hero section (pure vanilla JS, no library)
- **Scroll reveal animations** powered by the Intersection Observer API
- **Animated skill progress bars** that fill in when scrolled into view
- **Active navigation highlighting** that tracks the section currently in view
- **Smooth scrolling** navigation to all page sections
- **Fully responsive** layout for desktop, tablet, and mobile
- **Accessible** — semantic HTML5, ARIA labels, skip-to-content link, visible focus states
- **Contact form validation** written in vanilla JavaScript (name, email format, message length)
- **SEO-ready** — descriptive title, meta description, semantic structure
- **Sections included:** Hero, About, Skills, Services, Projects, Experience (timeline), Education, Contact, Footer with Back-to-Top button

---

## 📁 Folder Structure

```
portfolio/
│
├── index.html          # Main HTML file (all sections)
├── style.css            # All styling (design tokens, layout, responsiveness)
├── script.js             # All interactivity (vanilla JS, no inline scripts)
├── assets/
│   ├── images/           # Add your own project/profile images here
│   └── icons/
│       └── favicon.svg   # Site favicon
└── README.md             # Project documentation (this file)
```

> Note: Project thumbnails currently use [placehold.co](https://placehold.co) placeholder images, and the profile photo uses a styled icon placeholder. Swap these out with real image files inside `assets/images/` and update the `src` attributes in `index.html` when ready.

---

## 📬 Contact Form Setup (Formspree)

The contact form is wired to submit via **[Formspree](https://formspree.io)** — a free service that receives the form POST and forwards it straight to your email inbox. No backend server is required, so it works perfectly on GitHub Pages.

**To activate it:**

1. Go to [formspree.io](https://formspree.io) and sign up for a free account.
2. Create a new form and copy the endpoint it gives you (looks like `https://formspree.io/f/xxxxxxxx`).
3. Open `index.html`, find the `<form>` tag with `id="contactForm"`, and replace:
   ```html
   data-formspree-endpoint="https://formspree.io/f/YOUR_FORM_ID"
   ```
   with your real endpoint URL.
4. Commit and push — the form will now email every submission to you. Formspree's free tier includes 50 submissions/month, which is plenty for a portfolio.

Until you add your real endpoint, the form will validate normally but show a message letting the visitor know it isn't connected yet, instead of silently failing.

---

## 🛠️ Built With

- **HTML5** — semantic markup
- **CSS3** — custom properties, Grid, Flexbox, animations, glassmorphism
- **JavaScript (ES6)** — Intersection Observer, DOM APIs, form validation
- **Google Fonts** — Poppins
- **Font Awesome** — icon library (via CDN)

No frameworks (React/Vue/Angular), no jQuery, no build step — just open and go.

---

## 🚀 How to Run Locally

1. **Download or clone** this repository:
   ```bash
   git clone https://github.com/YOUR_USERNAME/portfolio.git
   cd portfolio
   ```
2. **Open `index.html` directly** in your browser, or serve it locally for the best experience (recommended, so relative paths & fonts behave exactly as in production):
   ```bash
   # Using VS Code: install the "Live Server" extension and click "Go Live"

   # OR using Python 3
   python -m http.server 5500

   # OR using Node.js
   npx serve .
   ```
3. Visit `http://localhost:5500` (or the port shown in your terminal).

No dependencies to install — it's plain HTML/CSS/JS.

---

## ☁️ How to Deploy on GitHub Pages

1. Create a new GitHub repository (e.g. `portfolio`) and push this project to it:
   ```bash
   git init
   git add .
   git commit -m "Initial commit: portfolio website"
   git branch -M main
   git remote add origin https://github.com/YOUR_USERNAME/portfolio.git
   git push -u origin main
   ```
2. On GitHub, open your repository → **Settings** → **Pages**.
3. Under **Build and deployment → Source**, select **Deploy from a branch**.
4. Under **Branch**, choose `main` and folder `/ (root)`, then click **Save**.
5. Wait a minute for GitHub to build the site. Your live URL will appear at the top of the Pages settings, typically:
   ```
   https://YOUR_USERNAME.github.io/portfolio/
   ```
6. Update the placeholder links in `index.html` (GitHub, LinkedIn, email, project demo/code links) with your real URLs, then commit and push again to update the live site.

---

## ✏️ Customization Checklist

- [ ] Add your real Formspree endpoint (see Contact Form Setup above) so messages reach your inbox
- [ ] Replace `YOUR_USERNAME` in GitHub/LinkedIn links (Hero, Contact, Footer)
- [ ] Replace the placeholder email address with your real email
- [ ] Swap project thumbnail placeholders in `assets/images/` with real screenshots
- [ ] Replace the About section avatar placeholder with a real profile photo
- [ ] Update project Demo/Code links (currently `#`) with real URLs
- [ ] Adjust skill percentages in `index.html` to reflect your true proficiency
- [ ] Update Experience & Education timeline content with your real history

---

## 📄 License

Free to use and modify for personal portfolio purposes.
