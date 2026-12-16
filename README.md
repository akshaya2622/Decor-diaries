# Decor Diaries — Interior Design Website

A responsive static interior design showcase and consultation booking website built with **HTML5**, **CSS3**, and **Vanilla JavaScript**. Users can explore interior design categories, browse 80+ curated room designs with estimated pricing, view the experience centre location, and submit an online consultation/quote request.

---

## Features

- **Home Page (`index.html`)**: Hero banner, company achievements, interactive 5-step design process slider (`Meet designer` → `Move in!`), and call-to-action sections.
- **Design Ideas (`design.html`)**: 8 interior design categories — Living Room, Kitchen, Master Bedroom, Dining Room, Kids Bedroom, Bathroom, Wardrobe, and Pooja Room.
- **Dynamic Design Gallery (`show.html`)**: Loads 10 curated designs with prices and full-size image previews for any selected category via URL query parameters (e.g., `show.html?topic=kitchen`). Defaults to `living-room` if opened directly without a query parameter.
- **Visit Us (`visit.html`)**: Embedded Google Map, Experience Centre address, and opening hours.
- **Get Quote / Book Consultation (`book.html`)**: Interactive consultation form with client-side validation (name, email, 10-digit mobile number, WhatsApp updates toggle, and auto-populated design selection when coming from `show.html`).
- **Back-to-Top Button & Consistent Navigation/Footer**: Shared across all pages.

---

## Project Structure

```text
.
├── index.html          # Home page
├── design.html         # Design categories overview
├── show.html           # Dynamic category gallery (10 designs per category)
├── visit.html          # Experience Centre location & timings
├── book.html           # Consultation & quote request form
├── common-style.css    # Shared navbar, banner, buttons, scroll-to-top, and footer styles
├── home-style.css      # Home page styles
├── design-style.css    # Design Ideas page styles
├── show-style.css      # Gallery page styles
├── visit-style.css     # Visit Us page styles
├── book-style.css      # Quote form page styles
├── code.js             # Shared navigation, scroll-to-top, and helper functions
├── home-code.js        # 5-step interactive slider logic
├── show-code.js        # Dynamic gallery loader for all 8 design categories
├── book-code.js        # Form prefill & client-side validation
├── icons/              # Local Font Awesome CSS & webfonts
└── source/             # Background images, category thumbnails, icons, and 80 gallery images
```

---

## How to Start & Run Locally

Because this is a pure static frontend project (no build step, database, or backend server required), you can run it in any of the following ways:

### Option 1: Open Directly in Browser (Fastest)
1. Navigate to the project folder.
2. Double-click **`index.html`** to open it in Chrome, Edge, Firefox, or Safari.

### Option 2: VS Code Live Server (Recommended for Development)
1. Open the project folder in **Visual Studio Code**.
2. Install the **Live Server** extension (`ritwickdey.LiveServer`).
3. Right-click `index.html` and select **"Open with Live Server"**.
4. The site will open at `http://127.0.0.1:5500/index.html` with live reload on file changes.

### Option 3: Python Built-in HTTP Server
If you have Python installed, run from the project root:
```bash
# Python 3
python -m http.server 8000
```
Then open `http://localhost:8000` in your browser.

### Option 4: Node.js Static Server
If you have Node.js installed, run from the project root:
```bash
npx serve .
```
Then open the local URL printed in the terminal (typically `http://localhost:3000`).

---

## Deploying to GitHub & GitHub Pages

To push this project to GitHub (`https://github.com/akshaya2622/Decor-diaries.git`):

1. Ensure [Git](https://git-scm.com/downloads) is installed.
2. Run the following commands in the project root:
   ```bash
   git init
   git add .
   git commit -m "Initial commit: Decor Diaries website"
   git branch -M main
   git remote add origin https://github.com/akshaya2622/Decor-diaries.git
   git push -u origin main
   ```
3. *(Optional)* Enable **GitHub Pages**:
   - Go to your repository on GitHub → **Settings** → **Pages**.
   - Under **Build and deployment**, select **Deploy from a branch**, choose **`main`** and **`/ (root)`**, then click **Save**.
   - Your site will be live at `https://akshaya2622.github.io/Decor-diaries/`.

---

## Notes & Troubleshooting

- **Fonts & Map**: The site loads Google Fonts (`Poppins`) and an embedded Google Map on `visit.html`, which require an internet connection. All icons (`icons/`) and images (`source/`) are bundled locally.
- **Form Submission (`book.html`)**: Consultation form submission is handled client-side via `book-code.js` (no backend PHP/server endpoint is required).
- **Gallery URL Parameters (`show.html`)**: Supported `topic` values are `living-room`, `kitchen`, `master-bedroom`, `dining-room`, `kids-bedroom`, `bathroom`, `wardrobe`, and `pooja-room`.
