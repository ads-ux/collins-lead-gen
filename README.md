# Collins Lead Generation Company — Website

**collinsleadgen.ca** · Grant specialists for nonprofits & small businesses in the GTA and Golden Horseshoe · Based in Waterloo, Ontario.

---

## Site Structure

```
collins-lead-gen/
├── index.html          ← Home page
├── services.html       ← Services page (with anchor IDs per service)
├── about.html          ← About Us / Team page
├── testimonials.html   ← Client testimonials
├── blog.html           ← Grant resources & articles
├── contact.html        ← Contact form + booking
├── 404.html            ← Custom 404 page
├── css/
│   └── style.css       ← All styles (edit here for visual changes)
├── js/
│   └── main.js         ← Navigation toggle, form handling, scroll animations
├── netlify.toml        ← Netlify deploy config, headers, redirects
└── .gitignore
```

---

## Deploying to GitHub + Netlify (first time)

### Step 1 — Create a GitHub repository

1. Go to [github.com/new](https://github.com/new)
2. Name it `collins-lead-gen` (or whatever you prefer)
3. Keep it **Public** or **Private** — both work with Netlify
4. Click **Create repository**

### Step 2 — Push this folder to GitHub

Open **Terminal** (Mac) or **Git Bash** (Windows) and run:

```bash
# Navigate to this folder (adjust path as needed)
cd "/Users/markhurson/Documents/Claude/Projects/Lead Generation Grants/collins-lead-gen"

# Initialize git
git init
git add .
git commit -m "Initial site launch — Collins Lead Generation"

# Connect to your GitHub repo (replace YOUR_USERNAME)
git remote add origin https://github.com/YOUR_USERNAME/collins-lead-gen.git
git branch -M main
git push -u origin main
```

### Step 3 — Connect to Netlify

1. Go to [app.netlify.com](https://app.netlify.com) and log in
2. Click **Add new site → Import an existing project**
3. Choose **GitHub** and authorize Netlify
4. Select your `collins-lead-gen` repository
5. **Build settings** — leave everything blank (no build command, publish dir is `/`)
6. Click **Deploy site**

Netlify will give you a random URL like `quirky-beaver-123.netlify.app`. Your site is live!

### Step 4 — Add your custom domain

1. In Netlify, go to **Domain management → Add domain**
2. Enter `collinsleadgen.ca` (or your actual domain)
3. Follow Netlify's DNS instructions — you'll update your domain registrar's DNS records to point to Netlify
4. Netlify provides a **free SSL certificate** automatically (HTTPS)

---

## Making Updates to the Site

### To update text/content:
1. Open the relevant `.html` file in any text editor (VS Code, Notepad++, etc.)
2. Find the text you want to change and edit it
3. Save the file
4. Run these commands to push the update live:

```bash
cd "/Users/markhurson/Documents/Claude/Projects/Lead Generation Grants/collins-lead-gen"
git add .
git commit -m "Updated [describe what you changed]"
git push
```

Netlify will automatically detect the push and redeploy within 30–60 seconds.

### To update styles (colors, fonts, spacing):
- Edit `css/style.css`
- Colors are defined as CSS variables at the top of the file under `:root {}`
- To change the blue, update `--blue-500` and related variables

### To add a new blog article:
1. Open `blog.html`
2. Copy one of the existing `<div class="card blog-card">` blocks
3. Paste it and update the emoji, tag, title, and description
4. Save, commit, and push

---

## Netlify Forms Setup

The contact and lead-capture forms use **Netlify Forms** — they work automatically with zero backend code.

To view submissions:
1. Go to [app.netlify.com](https://app.netlify.com)
2. Select your site
3. Go to **Forms** in the top menu
4. You'll see all submissions organized by form name

To get email notifications for new submissions:
1. In your site dashboard, go to **Forms → Form notifications**
2. Add your email address

Forms included:
- `hero-assessment` — quick assessment form on the home page
- `contact` — full contact form on the contact page
- `newsletter` — newsletter signup on the blog page

---

## Phone Number & Contact Details

Update these in every `.html` file's footer and contact page:

| Placeholder | Replace with |
|---|---|
| `(519) 123-4567` | Your real phone number |
| `info@collinsleadgen.ca` | Your real email |
| `collinsleadgen.ca` | Your actual domain |

Quick find-and-replace: In VS Code, press `Ctrl+Shift+H` (Windows) or `Cmd+Shift+H` (Mac) to find and replace across all files at once.

---

## SEO Notes

- Each page has a unique `<title>` and `<meta name="description">` — update these to match any content changes
- The site targets keywords like "grants for nonprofits Ontario," "GTA grant funding," "Golden Horseshoe grants," and "Waterloo nonprofit grants"
- Add your Google Analytics or other tracking by pasting the script tag before `</body>` in each page, or use Netlify's built-in analytics

---

*Built with plain HTML, CSS, and JavaScript — no frameworks, no build tools. Easy to edit by anyone.*
