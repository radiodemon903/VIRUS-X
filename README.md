# VIRUS X — ACCESS TERMINAL

A dark red / black / silver themed, mobile-friendly static website.

## What it does
- Displays a stylized VIRUS X contact-request page.
- Allows a visitor to voluntarily enter a phone number.
- Requires an explicit consent checkbox before submitting.
- Shows a cinematic confirmation state after a successful submission.

## Important hosting limitation
GitHub Pages only hosts static files. It does **not** provide a private database, receive form submissions, or create a private owner dashboard by itself.

## Enable voluntary form submissions
1. Create your own account with a form backend such as [Formspree](https://formspree.io/).
2. Create a form there and copy its endpoint.
3. Open `script.js`.
4. Replace the empty `FORM_ENDPOINT` value with your endpoint.
5. Save and upload the files to GitHub.
6. Use the form provider's own dashboard to review submissions.

Only collect a number when the visitor knowingly agrees and you have a clear reason to contact them. Tell visitors who receives the number and why. Do not use this page to impersonate a real security service or claim to access a visitor's device.

## Publish on GitHub Pages
1. Sign in at https://github.com/
2. Create a **Public** repository named `virus-x-terminal` (or another name).
3. Upload `index.html`, `style.css`, `script.js`, and this `README.md` to the repository root.
4. Open **Settings → Pages**.
5. Under **Build and deployment**, choose **Deploy from a branch**.
6. Choose branch `main` and folder `/ (root)`, then save.
7. Wait for GitHub Pages to publish. The URL will appear in the Pages section.

## Test
Open `index.html` locally or visit the published Pages URL. Until `FORM_ENDPOINT` is configured, the form stays in demo mode and does not transmit or store any personal information.
