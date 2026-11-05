# 🚀 Nishitha - Personal Portfolio Website

A modern, responsive, high-performance personal portfolio website built with **HTML5**, **Tailwind CSS**, and **Vanilla JavaScript**.

---

## 🌟 Key Features

- **Modern Glassmorphic UI**: Sleek dark mode by default with light/dark theme toggle.
- **Dynamic Typing Animation**: Interactive hero title rotator ("Software Engineer", "Full Stack Developer", etc.).
- **Interactive Code Window**: Developer profile card with live syntax styling.
- **Category Project Filtering**: Smooth filter buttons for Full Stack, Frontend, and Backend projects.
- **Milestone Timeline**: Clean visual representation of work experience and academic background.
- **Mobile Responsive**: Fully responsive navbar with mobile drawer menu.
- **Working Interactive Contact Form**: With simulated send state and success toast alert.
- **SEO & Social Share Ready**: Pre-configured OpenGraph metadata.
- **Zero Heavy Build Dependencies**: Opens instantly in any browser without requiring `npm install` or complex build steps.

---

## 📁 File Structure

```text
Nishitha Personal Web/
├── index.html            # Main HTML file containing all sections
├── README.md             # Guide & documentation
└── assets/
    ├── css/
    │   └── style.css     # Custom animations, glassmorphism, glowing effects
    ├── js/
    │   └── main.js       # Theme switcher, mobile menu, typing effect, filters
    └── img/
        └── resume.pdf    # Placeholder CV file (replace with your actual CV)
```

---

## 🖥️ How to Run Locally (ඔබේ පරිගණකයේ preview කර බලන ආකාරය)

### Method 1: Direct Open (හරිම ලේසියි)
Simply double-click on `index.html` to open it directly in Chrome, Edge, Brave, or Firefox.

### Method 2: Local Server (Recommended)
You can run a local test server using Python or VS Code:

**Using Python:**
```bash
python -m http.server 3000
```
Then visit `http://localhost:3000` in your web browser.

**Using VS Code:**
Install the **Live Server** extension, right-click on `index.html`, and click **"Open with Live Server"**.

---

## ✏️ How to Customize (තොරතුරු වෙනස් කරගන්නේ කෙසේද)

1. **Profile Photo / Avatar**:
   - In `index.html`, search for `<!-- About Left: Avatar / Bio card -->`. You can place your image inside `assets/img/profile.jpg` and replace the SVG icon with:
     ```html
     <img src="assets/img/profile.jpg" alt="Nishitha" class="w-full h-full object-cover">
     ```
2. **Resume / CV**:
   - Save your actual CV as `assets/img/resume.pdf` (or update the filename in `index.html`).
3. **Social Media & Contact Links**:
   - Search for `https://github.com`, `https://linkedin.com`, and `mailto:contact@nishitha.dev` in `index.html` and replace them with your actual profiles.
4. **Projects & Skills**:
   - Update project titles, descriptions, and tags in the `#projects` section of `index.html`.

---

## 🌐 How to Host for FREE on GitHub Pages (නොමිලේ අන්තර්ජාලයට දාන්නේ කෙසේද)

### Option 1: GitHub Pages (100% Free & Custom Domain Support)
1. Go to [GitHub.com](https://github.com) and create a new public repository named `portfolio` (or `<your-username>.github.io`).
2. Upload all the files from this folder (`index.html`, `assets/`, etc.) to the repository.
3. Go to the repository **Settings** -> **Pages**.
4. Under **Branch**, select `main` (or `master`), select folder `/ (root)`, and click **Save**.
5. Within 1-2 minutes, your website will be live at:
   `https://<your-username>.github.io/<repository-name>/`!

### Option 2: Vercel / Netlify (Drop and Deploy)
1. Go to [Netlify Drop](https://app.netlify.com/drop) or [Vercel](https://vercel.com).
2. Drag and drop the `Nishitha Personal Web` folder.
3. Your site is deployed live in under 15 seconds with free SSL/HTTPS!

