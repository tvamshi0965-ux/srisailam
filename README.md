# J Srisailam Portfolio

A premium, responsive, futuristic developer portfolio built with HTML5, CSS3, and Vanilla JavaScript.

## Features

- Cinematic animated hero section with role typing effect
- Glassmorphism UI, neon green accents, 3D tilt cards, and animated backgrounds
- Interactive particle canvas with mouse-reactive movement
- About, education timeline, technical skills, soft skills, featured project, contact, and footer sections
- Scroll reveal animations, active navigation, mobile menu, custom cursor, loading screen, and project modal
- Contact form opens a prepared email draft in the visitor's mail client
- Responsive layouts for desktop, tablet, and mobile

## Project Structure

```text
PORTFOLIO1/
├── index.html
├── style.css
├── script.js
├── README.md
└── assets/
    ├── images/
    │   └── profile-placeholder.svg
    ├── icons/
    │   └── favicon.svg
    └── files/
        └── J-Srisailam-Resume.pdf
```

## Customize

1. Replace `assets/images/profile-placeholder.svg` references with your own profile image.
2. Add your resume PDF at `assets/files/J-Srisailam-Resume.pdf`, or update the download link in `index.html`.
3. Replace the LinkedIn placeholder URLs in `index.html` with your actual profile URL.
4. Add confirmed project repository, live demo, dataset, model, and performance details where marked in `index.html`.
5. Update contact details if needed.

## Run Locally

Open `index.html` directly in a browser, or serve the folder with a local static server:

```powershell
npx serve .
```

Then open the local URL shown by the server.

## Deploy to Vercel

1. Push this folder to a GitHub repository.
2. Import the repository in Vercel.
3. Keep the framework preset as **Other**.
4. Set the output/root directory to the repository root.
5. Deploy.

No build command is required because the site uses static HTML, CSS, and JavaScript.

## Deploy to GitHub Pages

1. Push the project to a GitHub repository.
2. Open **Settings → Pages**.
3. Under **Build and deployment**, select **Deploy from a branch**.
4. Choose `main` and `/ (root)`.
5. Save and wait for GitHub Pages to publish the site.
