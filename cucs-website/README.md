# CUCS website

Plain static site: four HTML pages, one stylesheet, one script. No build step.

## Deploy on Vercel
1. Put this folder in a GitHub repo (or drag the folder into vercel.com/new).
2. Framework preset: **Other**. Leave the build command and output directory empty.
3. Deploy. `vercel.json` turns on clean URLs, so `/sponsors` works as well as `/sponsors.html`.

## Before going live
- **Placeholders:** search the HTML for `[` to find every `[Name]`, `[Firm]`, `[DATE]` etc.
- **Instagram:** replace `https://www.instagram.com/` with your profile URL (in all four pages).
- **Photos and logos:** each grey box marked `data-picture-slot` is a picture placeholder.
  Put the image in an `images/` folder and replace the box's label text with
  `<img src="images/your-file.jpg" alt="Description">`. The box keeps its size.
- **Mailing list:** set `SIGNUP_ENDPOINT` at the top of `main.js` to your provider's form URL
  (Mailchimp embedded-form action, Formspree, Google Apps Script, etc.). Until then the
  form only shows the thank-you message.
- **Sponsorship email:** replace `mailto:[sponsorship@email]` in `sponsors.html`.
