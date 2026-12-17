# Personal Resume and Bio-data Website

A clean, responsive, multi-page **Personal Resume and Bio-data Website** built as a college web development assignment using **HTML5**, **CSS3**, **JavaScript**, and **jQuery** (without any frontend/backend frameworks).

---

## Folder Structure

```text
Resume-Biodata-Website/
├── index.html          # Home page (welcome banner, profile photo, intro, skills overview)
├── resume.html         # Resume page (objective, education, skills, projects, declaration)
├── biodata.html        # Personal Bio-data page (DOB, nationality, address, hobbies, etc.)
├── contact.html        # Contact details and JS/jQuery validated contact form
├── css/
│   └── style.css       # External CSS3 stylesheet (theme variables, layout, responsive design)
├── js/
│   └── script.js       # External JavaScript & jQuery interactivity and validation
├── images/
│   └── profile.jpg     # Profile photo placeholder (replace with your real photo)
└── README.md           # Documentation, customization guide, and GitHub Pages hosting steps
```

---

## Technologies Used

- **HTML5** – Semantic structure (`<header>`, `<nav>`, `<main>`, `<section>`, `<article>`, `<aside>`, `<footer>`)
- **CSS3** – Responsive grid & flexbox layouts, CSS custom properties, hover effects, entrance animations, and print styles
- **JavaScript (ES5/ES6)** – Dynamic footer year, email regex validation, print button handler
- **jQuery 3.7.1 (CDN)** – Mobile navigation menu toggle, smooth scrolling, animated skill bars, and interactive contact form validation

---

## How Each File Works

1. **`index.html`**: The landing page introducing you with a hero banner, profile photo placeholder (`images/profile.jpg`), About Me cards, Skills Overview, and quick links to all pages.
2. **`resume.html`**: Contains all 9 required resume sections (Career Objective, Educational Qualifications table, Technical Skills with animated meters, Programming Languages, Projects, Certifications, Achievements, Strengths, and Declaration) plus a Print/Save PDF button.
3. **`biodata.html`**: Presents formal personal Bio-data in a clean two-column table (Full Name, Date of Birth, Gender, Nationality, Languages Known, Religion, Marital Status, Address, Hobbies, and Contact Details).
4. **`contact.html`**: Displays Email, Phone, and Address cards alongside a Contact Form with live character counting and JS/jQuery validation.
5. **`css/style.css`**: Controls colors, spacing, typography, cards, tables, responsive breakpoints (`960px`, `768px`, `480px`), and `@media print` formatting.
6. **`js/script.js`**: Handles mobile menu toggling, smooth anchor scrolling, skill bar animation, and real-time + submit-time validation of the contact form.

---

## How to Customize Your Details

1. Open `index.html`, `resume.html`, `biodata.html`, and `contact.html` in a code editor (such as VS Code).
2. Search for `[` or `TODO:` to locate every clearly marked placeholder (such as `[Your Full Name]`, `[your.email@example.com]`, `[Your College Name]`, etc.) and replace them with your real information.
3. Replace `images/profile.jpg` with your own photo (keep the filename `profile.jpg` or update the `src` attribute in `index.html` and `biodata.html`).
4. Update the brand initials `YN` in the `<span class="brand-mark">` tag inside the header of each HTML file.

---

## Running Locally

You can open `index.html` directly in your browser, or run a simple local static server:

```bash
# Inside the Resume-Biodata-Website folder
python -m http.server 8000
```

Then open `http://localhost:8000` in your browser.

---

## Cloud Hosting Guide (GitHub Pages)

All file paths (`css/style.css`, `js/script.js`, `images/profile.jpg`, and page links) are relative and `index.html` is in the root directory, so the project is ready for **GitHub Pages**.

### Step 1: Create a GitHub Repository
1. Sign in to [GitHub](https://github.com).
2. Click the **+** icon in the top-right corner and select **New repository**.
3. Enter a repository name (for example, `resume-biodata-website`).
4. Set visibility to **Public** and click **Create repository**.

### Step 2: Upload the Project Files
**Option A — Upload via Browser (No Git CLI required):**
1. Open your newly created repository on GitHub.
2. Click **uploading an existing file**.
3. Drag and drop all files and folders from inside `Resume-Biodata-Website/` (`index.html`, `resume.html`, `biodata.html`, `contact.html`, `README.md`, `css/`, `js/`, `images/`).
   > **Important:** Make sure `index.html` is at the top root level of the repository, not nested inside another folder.
4. Enter a commit message (e.g., `Initial upload of Resume and Bio-data website`) and click **Commit changes**.

**Option B — Upload via Git Command Line:**
```bash
cd Resume-Biodata-Website
git init
git add .
git commit -m "Initial commit: Personal Resume and Bio-data website"
git branch -M main
git remote add origin https://github.com/<your-username>/resume-biodata-website.git
git push -u origin main
```

### Step 3: Enable GitHub Pages
1. In your GitHub repository, click **Settings** (top tab).
2. In the left sidebar, click **Pages**.
3. Under **Build and deployment** -> **Source**, choose **Deploy from a branch**.
4. Under **Branch**, select `main` and folder `/ (root)`, then click **Save**.

### Step 4: Obtain Your Hosted Website Link
1. Wait 1–2 minutes for GitHub Pages to build and deploy your site, then refresh the **Settings > Pages** page.
2. At the top of the Pages settings, you will see:
   `Your site is live at https://<your-username>.github.io/resume-biodata-website/`
3. Click **Visit site** to verify that all pages (`index.html`, `resume.html`, `biodata.html`, `contact.html`) load properly.

---

## Testing Checklist

- [ ] All four pages (`index.html`, `resume.html`, `biodata.html`, `contact.html`) open without errors
- [ ] All header, hero, card, and footer navigation links work across every page
- [ ] `images/profile.jpg` renders properly on both Home and Bio-data pages
- [ ] `css/style.css` and `js/script.js` load with HTTP 200 (no broken paths)
- [ ] jQuery loads from CDN and works for mobile menu toggle, animations, and form validation
- [ ] Contact form rejects empty fields and invalid email addresses, and shows a success message for valid input
- [ ] Layout adapts cleanly on desktop, tablet, and mobile screen widths
- [ ] Zero console errors in Browser DevTools

---

## Guide for Taking Screenshots (College Assignment Report)

1. Open the website in Google Chrome or Microsoft Edge.
2. Capture full or clean viewport screenshots of:
   - **Home Page (`index.html`)** – Desktop view
   - **Resume Page (`resume.html`)** – Education, Skills, and Projects sections
   - **Bio-data Page (`biodata.html`)** – Complete personal information table
   - **Contact Page (`contact.html`)** – Showing validation error state AND valid submission state
   - **Mobile Responsive View** – Open DevTools (`F12` -> Toggle Device Toolbar `Ctrl+Shift+M` -> select iPhone/Pixel) and capture the mobile navigation menu open
   - **GitHub Pages Live URL** – Browser screenshot showing the `https://<username>.github.io/...` address bar once deployed
