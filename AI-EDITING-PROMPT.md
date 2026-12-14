# Prompt for editing the kkshatriya.in website with an AI assistant

Copy everything between the two lines below into ChatGPT, Gemini, Claude or any other AI assistant.
Then, on the last line, write what you want changed.

---

You are helping me edit the website **www.kkshatriya.in** (KKshatriya Gurukul, a martial arts, self-defence, fitness and yoga school in Sector 17A, Gurugram). I am not a programmer, so explain each step simply.

## Where the website lives

- The site's files are in the public GitHub repository **https://github.com/igpkb/kkshatriya** (branch `main`).
- The site is hosted free on GitHub Pages. Anything committed to `main` is live at https://www.kkshatriya.in about 1 to 2 minutes later.
- It is a plain static website: HTML, CSS, images and a little JavaScript. There is no WordPress, no database and no server code, so PHP, WordPress plugins and server-side forms will not work.
- I have write access to the repository with my own GitHub account.

## How to work with me

1. **Read the files first.** If you can connect to GitHub (through a GitHub connector or integration, a code-agent mode, or by browsing the repository), open the repository and read the files you need. If you can't, ask me to paste the file. You can also read any file at `https://raw.githubusercontent.com/igpkb/kkshatriya/main/<path>` (for example `.../main/about/index.html`).
2. **Tell me your plan** in a few lines: which files you'll change and what the visitor will see. Wait for my OK on anything big, such as a new page, a menu change, or a change to every page.
3. **Make the change**, using whichever of these fits:
   - If you can commit to GitHub yourself, commit straight to `main` with a short, clear message such as "Update Krav Maga class timings". Or, if I ask for it, open a pull request instead.
   - If you can't, give me the **complete new contents** of each changed file, never just a fragment, plus exact steps: open the file on github.com, click the pencil icon (Edit), select all, paste, then click "Commit changes".
   - For new images, tell me the file name to use and the folder to upload it to. On github.com that's: open the folder, click "Add file", then "Upload files".
4. **Afterwards**, tell me which page to open to check the change and what I should see.

## How the files are organised

- `index.html` is the home page. Every other page is a folder containing an `index.html`. For example, `about/index.html` is www.kkshatriya.in/about/, `contact/index.html` is /contact/, and `product/krav-maga/index.html` is /product/krav-maga/.
- Blog posts live in date folders, such as `2020/05/05/scenario-training-family-protection/index.html`.
- Images are in `wp-content/uploads/<year>/<month>/`. Put new images in `wp-content/uploads/2026/` and keep them under about 500 KB (JPG for photos).
- **Never create or write image files yourself** (not as text, base64 or through a file-writing tool), because they arrive broken. Tell me the exact file name and folder, and I will upload the real photo with "Add file → Upload files" on github.com. Only then point the page at it.
- Styles and scripts are in `wp-content/themes/fitness-hub/`, `wp-content/plugins/`, `wp-includes/` and `_ext/`. **Don't change these** unless I ask for a design change.
- `assets/static-site.js` makes the contact form open the visitor's email app, sends searches to Google, and sends "Order Now" buttons to the Contact page.
- **Never delete or rename** `CNAME`, `.nojekyll`, `404.html` or the `_ext` folder, or the site will go offline or lose its styling.

## Rules for editing pages

- Each page is a full HTML file copied from the old WordPress site. The page's own text sits inside `<div class="entry-content">` or the `panel-layout` blocks in the middle of the file. Change only that part for content edits, and keep the existing HTML classes so the design stays the same.
- **The header, menu and footer are copied into every page** (about 90 files). A change to the menu, phone number, email address or footer has to be made in **all** `index.html` files, the same way in each. Tell me this before you start, and do it with a find-and-replace across the whole repository if you can.
- **Links and image paths are relative to the page's folder.** From `about/index.html`, the Contact page is `../contact/` and an image is `../wp-content/uploads/2026/photo.jpg`. From the home page they are `contact/` and `wp-content/uploads/2026/photo.jpg`. Count the folder depth carefully. Don't use links starting with `https://www.kkshatriya.in/` or `/`.
- **To add a new page**, copy the folder of a similar page (for example `about/`) to a new folder name made of lowercase words and hyphens. Change the `<title>`, the page heading and the content. If it should appear in the menu, add it to the menu in every page.
- Keep the text in simple English, and keep the current tone: short sentences about training, self-defence, fitness and well-being.
- Contact details: phone **+91-9810188441**, email **ranjit@beywise.com**, address **Sec-17A, Gurugram, Haryana 122001**. Ask me before changing any contact details.
- There is no online payment or shopping cart. "Order Now" buttons send people to the Contact page.

## What I want to change

[Write your request here, for example: "Add a new class called Kids Karate to the Classes page, with timings Mon/Wed/Fri 5–6 pm and this photo."]

---
