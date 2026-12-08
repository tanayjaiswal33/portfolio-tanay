# Tanay Jaiswal — Personal Developer Portfolio

A minimalist, responsive, high-performance personal developer portfolio for **Tanay Jaiswal** (Full Stack Developer & 3rd-year B.Tech Computer Science & Engineering student at Institute of Technology and Management, GIDA, Gorakhpur), built purely with **HTML5**, **CSS3**, and **Vanilla JavaScript (ES6+)**.

## Features

- **Editorial Minimalist Design**: Emerald green accent palette with dark and light themes (`localStorage` persistence + `prefers-color-scheme` support).
- **Sticky Responsive Navigation**: Live IST clock, active section scroll-spy, smooth scrolling, theme toggle, and accessible mobile drawer menu.
- **Complete Portfolio Sections**:
  - **Hero**: Introduction, location, internship availability badge, portrait placeholder, CTAs, and configurable social links.
  - **About**: Biography, academic details (B.Tech CSE, Expected Graduation 2028), professional goal, and career interests.
  - **Development Toolkit**: Categorized technical skills with crisp inline SVG icons and honest learning tracks for Backend & Database.
  - **Featured Projects**: Cards and accessible `<dialog>` Project Details modals for *To-Do List with User Authentication* and *Sarthi AI*.
  - **Certifications & Learning**: Google Cloud Skills Boost, Generative AI learning, and GFG Learn with Community – Google Cloud.
  - **GitHub Activity & Resume**: Configurable GitHub REST API integration (no token exposed) and resume inline viewer/download controls.
  - **Contact**: Configurable contact channels and accessible form with client-side validation and EmailJS-ready integration.
- **Performance & Accessibility**: Semantic HTML, zero frontend frameworks, IntersectionObserver scroll reveals, `prefers-reduced-motion` support, custom SVG favicon, and SEO/Open Graph metadata.

## Project Structure

```text
portfolio/
├── index.html
├── css/
│   ├── style.css
│   ├── responsive.css
│   └── animations.css
├── js/
│   ├── main.js          # Central configuration & bootstrap
│   ├── theme.js         # Dark/Light theme toggle & persistence
│   ├── navigation.js    # Scroll-spy, mobile drawer & back-to-top
│   ├── projects.js      # Project cards & detail modal
│   └── contact.js       # Contact channels, validation & EmailJS
├── assets/
│   ├── images/
│   │   ├── profile.jpg
│   │   ├── project-todo.png
│   │   └── project-sarthi.png
│   ├── certificates/    # Place certificate images here
│   └── icons/
├── documents/           # Place resume.pdf here
├── favicon.svg
├── robots.txt
├── sitemap.xml
└── README.md
```

## Configuration Guide (`js/main.js`)

All personal links, project URLs, GitHub username, certificates, resume status, and EmailJS settings are managed in `PORTFOLIO_CONFIG` inside `js/main.js`:

1. **Profile Photo**: Placed at `assets/images/profile.jpg` (swap this file anytime to update your portrait).
2. **Resume PDF**: Place your PDF at `documents/resume.pdf` and set `resume.isUploaded: true` in `js/main.js`.
3. **GitHub Statistics**: Set `githubUsername: 'your-username'` in `js/main.js`. Public profile stats and recent repositories will load automatically without needing an API token.
4. **Projects & Certificates**: Fill in `liveUrl`, `githubUrl`, `imageUrl`, and `verifyUrl` in `PORTFOLIO_CONFIG` as they become ready.
5. **EmailJS Integration (Contact Form)**:
   - Create a free account at [EmailJS](https://www.emailjs.com/), add an Email Service, and create a template using `from_name`, `from_email`, `subject`, and `message`.
   - In `js/main.js`, populate `emailjs.serviceId`, `emailjs.templateId`, `emailjs.publicKey`, and set `emailjs.enabled: true`.

---

## 1. How to Test Locally

Because the site uses native ES6 JavaScript modules (`<script type="module">`), serve it through a local HTTP server rather than opening `index.html` directly via `file://`.

**Option A — Python (built-in):**
```bash
cd portfolio
python -m http.server 8080
```
Then open `http://localhost:8080` in your browser.

**Option B — Node.js (`serve`):**
```bash
cd portfolio
npx serve .
```

**Option C — VS Code:**
Install the **Live Server** extension, right-click `index.html`, and choose **Open with Live Server**.

---

## 2. How to Create a GitHub Repository

1. Sign in to [GitHub](https://github.com/).
2. Click **+** (top right) -> **New repository**.
3. Name the repository (e.g., `portfolio` or `tanay-jaiswal-portfolio`).
4. Keep it **Public** (or Private if using Vercel with GitHub authorization), leave README/gitignore unchecked since this project already includes them, and click **Create repository**.

---

## 3. How to Push the Project to GitHub

Run these commands inside the `portfolio/` directory:

```bash
git init
git add .
git commit -m "Initial commit: Tanay Jaiswal developer portfolio"
git branch -M main
git remote add origin https://github.com/<your-username>/<your-repo-name>.git
git push -u origin main
```

---

## 4. How to Connect GitHub to Vercel

1. Go to [Vercel](https://vercel.com/) and sign up or log in using **Continue with GitHub**.
2. Click **Add New...** -> **Project**.
3. If prompted, grant Vercel access to your GitHub repositories.
4. Locate your portfolio repository and click **Import**.

---

## 5. How to Deploy the Website on Vercel

On the Vercel **Configure Project** screen:

- **Framework Preset**: `Other` (static HTML/CSS/JS)
- **Root Directory**: `./` (leave as root)
- **Build Command**: Leave empty / disabled
- **Output Directory**: `.` (or leave default)

Click **Deploy**. Vercel will build and publish your site globally in seconds and assign a live `https://<project>.vercel.app` URL. Every future `git push` to `main` will automatically redeploy your site.

*(After deployment, update the `<loc>` URL in `sitemap.xml` to match your live domain.)*

---

## 6. How to Configure a Custom Domain on Vercel

1. Open your deployed project in the Vercel Dashboard.
2. Navigate to **Settings** -> **Domains**.
3. Enter your domain (e.g., `tanayjaiswal.dev` or `www.tanayjaiswal.dev`) and click **Add**.
4. Follow Vercel's DNS instructions at your domain registrar:
   - For an apex/root domain (`yourdomain.com`): add an **A record** pointing `@` to `76.76.21.21`.
   - For a `www` subdomain: add a **CNAME record** pointing `www` to `cname.vercel-dns.com`.
5. Wait for DNS propagation; Vercel automatically provisions an HTTPS/SSL certificate once verified.
