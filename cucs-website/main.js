// Mailing-list form.
// To collect real sign-ups, set SIGNUP_ENDPOINT to your provider's form URL
// (e.g. a Mailchimp embedded-form action, Formspree, or a Google Apps Script web app).
const SIGNUP_ENDPOINT = "";

document.querySelectorAll("form.signup").forEach((form) => {
  form.addEventListener("submit", async (e) => {
    e.preventDefault();
    const email = form.querySelector('input[name="email"]').value;
    if (SIGNUP_ENDPOINT) {
      try {
        await fetch(SIGNUP_ENDPOINT, { method: "POST", mode: "no-cors", body: new URLSearchParams({ email, EMAIL: email }) });
      } catch (err) { console.error(err); }
    }
    form.querySelector(".signup-fields").hidden = true;
    form.querySelector(".signup-thanks").hidden = false;
  });
});
