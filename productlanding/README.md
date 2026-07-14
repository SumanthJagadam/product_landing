# Aura Ring - Premium Product Landing Page

A premium, modern, and fully responsive Product Landing Page for **Aura Ring**, a state-of-the-art AI-powered smart ring for health, sleep, and heart monitoring. Built from scratch using HTML5, CSS3, and modern JavaScript (ES6+).

## Features

### Visuals & Layout
- **Aerospace Glassmorphic Design**: Futuristic, rich visual styling with subtle gradients and drop shadows.
- **Dark Mode Switch**: Smooth light/dark theme toggle, automatically reading system preferences and caching choice to `localStorage`.
- **Preloader Loading Screen**: Premium SVG loading spinner animation that fades out once page assets load.
- **Scroll Reveal Animations**: Dynamic elements slide up, slide left, or zoom in organically as they enter the viewport.
- **Sticky Glass Header**: Top bar blurs background and scales down on scroll to optimize reading layout.
- **Mobile Drawer Menu**: Clean hamburger menu that rotates into an 'X' and slides a drawer panel for tablet/mobile devices.
- **Back to Top Button**: Floating quick-link button appearing after scrolling 300px, smooth-scrolling you back to the header.

### Interactive Components
- **Auto-play Hero Slider**: Showcases different product angles every 3 seconds. Allows manual navigation via previous/next arrows and indicators, with hover-pause functionality.
- **Image Lightbox Gallery**: Dynamic, clickable overlay lightbox with previous/next controls, keyboard binding (Esc, Arrow keys), and tap-to-close behavior.
- **Interactive Pricing Selector**: Choose Starter, Professional, or Enterprise tiers. Selected plan is visually marked and persists through page reloads via `localStorage`.
- **Animated Statistics Counters**: Intersection Observer triggers interpolating number counters from `0` to targets when scrolled into view.
- **FAQ Accordion**: Clean layout where expanding one panel smoothly collapses any other open panel.
- **Notification Toast System**: Triggers beautiful temporary toast messages in the lower left corner on form submissions or system events.
- **Regex Form Validation**: Real-time error highlight classes (`.has-error`, `.has-success`) on name, email (valid format), phone number (exactly 10 digits), and message boxes. Saves newsletter email to cache on success.

## Technology Stack
- **HTML5**: Semantic tags (`header`, `section`, `nav`, `footer`).
- **CSS3**: CSS Custom Variables (variables for values, margins, shadows), Flexbox, Grid, keyframe animations, media queries.
- **JavaScript (ES6)**: DOM Manipulation, Local Storage API, Intersection Observer API, requestAnimationFrame.

## Folder Structure
```
productlanding/
│
├── index.html
├── style.css
├── script.js
│
├── images/
│   ├── hero.png
│   ├── product1.png
│   ├── product2.png
│   ├── product3.png
│   └── users/
│       ├── user1.png
│       └── user2.png
│
├── icons/ (Optional / Not used; SVGs embedded inline or FontAwesome CDNs used)
└── README.md
```

## How to Run Locally

1. Clone or download the workspace directory.
2. Open `index.html` directly in any web browser, or launch a local web server (like VS Code Live Server or python HTTP server: `python -m http.server 8000`).
3. Enjoy exploring the interactive layouts!
