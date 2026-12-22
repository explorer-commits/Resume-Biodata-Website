# Resume and Bio-data Website

A responsive, multi-page static website built with **HTML5**, **CSS3**, **JavaScript**, and **jQuery** for the **Web Technology Lab** assignment.

## Pages

- **`index.html`**: Home page introducing **Athira** with direct navigation to the Resume and Bio-data pages.
- **`resume.html`**: Professional Resume featuring profile photo, contact details, career objective, education table, technical skills, projects, achievements & certifications, hobbies, and declaration.
- **`biodata.html`**: Formal Bio-data document with two-column tables for Personal Details, Family Details, Educational Qualifications, Other Information, and a Declaration section.

## Folder Structure

```text
Resume_Biodata_Website/
├── index.html          # Home page
├── resume.html         # Professional Resume page
├── biodata.html        # Formal Bio-data page
├── css/
│   └── style.css       # Navy/white theme, responsive layout, A4 @media print rules
├── js/
│   └── script.js       # jQuery mobile menu, smooth scroll, back-to-top, print trigger
├── images/
│   └── profile.jpg     # Profile photograph
└── README.md           # Documentation, local testing, and Render deployment guide
```

## How to Run Locally

```bash
cd Resume_Biodata_Website
python -m http.server 5500
```

Open `http://localhost:5500/` in your browser and test:
1. Navigation between **Home**, **Resume**, and **Bio-data** on desktop and mobile viewports.
2. **Print / Save as PDF** (`Ctrl + P` or the button) on both `resume.html` and `biodata.html` to verify clean A4 portrait output without navigation bars or footers.

## How to Deploy on Render (Static Site)

1. Push the contents of `Resume_Biodata_Website/` to a GitHub repository (`index.html` at the repository root).
2. In [Render](https://dashboard.render.com/), click **New +** → **Static Site** and connect your GitHub repository.
3. Set **Build Command** to empty and **Publish Directory** to `.`.
4. Click **Create Static Site**.
