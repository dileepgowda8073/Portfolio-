# Dileep Gowda — Personal Portfolio

> A modern, advanced personal portfolio built with HTML, CSS & JavaScript featuring glassmorphism design, particle backgrounds, physics-based AntiGravity mode, and full interactivity.

## 🌐 Live Demo
[https://dileepgowda8073.github.io](https://dileepgowda8073.github.io)

## ✨ Features
- 🎨 Dark / Light mode toggle with `localStorage` persistence
- ⌨️ Typing animation via **Typed.js** cycling through roles
- 🌌 Interactive particle background via **Particles.js**
- 📊 Scroll-triggered animated skill progress bars
- 🗂️ Project category filtering (Web / Java / Full Stack)
- 🚀 **AntiGravity Mode** — physics simulation using **Matter.js**
- 📧 Contact form powered by **EmailJS**
- 🖱️ Custom animated cursor with hover effects
- 📱 Fully responsive — mobile-first design
- ♿ Accessible — semantic HTML + ARIA labels

## 🛠️ Tech Stack
| Layer | Tech |
|---|---|
| Structure | HTML5 |
| Styling | CSS3 (custom variables, glassmorphism) |
| Logic | Vanilla JavaScript (ES6+) |
| Animations | Typed.js, AOS.js, Particles.js |
| Physics | Matter.js |
| Email | EmailJS |
| Icons | Devicons, Font Awesome 6 |
| Fonts | Google Fonts — Poppins |

## 📁 Folder Structure
```
portfolio/
├── index.html
├── style.css
├── script.js
├── assets/
│   ├── images/
│   │   ├── profile.png
│   │   └── preview.png
│   ├── icons/
│   └── resume.pdf
└── README.md
```

## 🚀 Setup & Run Locally
1. Clone the repo: `git clone https://github.com/dileepgowda8073/portfolio`
2. Open in VS Code
3. Install **Live Server** extension
4. Right-click `index.html` → **Open with Live Server**

## 📧 EmailJS Setup
1. Sign up at [emailjs.com](https://emailjs.com) (free)
2. Create a service and email template
3. In `script.js`, replace:
   - `YOUR_PUBLIC_KEY` → your EmailJS public key
   - `YOUR_SERVICE_ID` → your service ID
   - `YOUR_TEMPLATE_ID` → your template ID
4. Uncomment the `emailjs.sendForm(...)` block

## 📦 Deploy to GitHub Pages
1. Create repo named `yourusername.github.io`
2. Push all files: `git push origin main`
3. Site goes live at `https://yourusername.github.io`

## 📄 License
MIT — free to use and modify.
