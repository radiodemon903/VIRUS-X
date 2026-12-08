/*
  IMPORTANT:
  GitHub Pages hosts static files; it cannot store form submissions by itself.
  To receive voluntary submissions, create a form at https://formspree.io/
  and replace the value below with your own Formspree endpoint.
  Keep this endpoint private to your project and review the provider's privacy terms.
*/
const FORM_ENDPOINT = "https://formspree.io/f/mbgylajq"; // Example format: https://formspree.io/f/xxxxxxxx

const form = document.getElementById("access-form");
const result = document.getElementById("result");
const errorBox = document.getElementById("error");
const submitButton = document.getElementById("submit-btn");

form.addEventListener("submit", async (event) => {
  event.preventDefault();
  errorBox.hidden = true;

  const phone = document.getElementById("phone").value.trim();
  const consent = document.getElementById("consent").checked;

  if (!phone || !consent) {
    errorBox.textContent = "Enter your phone number and confirm your consent.";
    errorBox.hidden = false;
    return;
  }

  if (!FORM_ENDPOINT) {
    errorBox.textContent =
      "Demo mode: no information was sent. The page owner must configure a form endpoint before submissions can be received.";
    errorBox.hidden = false;
    return;
  }

  submitButton.disabled = true;
  submitButton.textContent = "TRANSMITTING...";

  try {
    const response = await fetch(FORM_ENDPOINT, {
      method: "POST",
      headers: { "Content-Type": "application/json", "Accept": "application/json" },
      body: JSON.stringify({
        phone,
        consent: "Yes — visitor agreed to share this number for contact",
        submitted_at: new Date().toISOString()
      })
    });

    if (!response.ok) throw new Error("Submission failed");
    form.hidden = true;
form.style.display = "none";
result.hidden = false;
result.style.display = "block";
  } catch (_) {
    errorBox.textContent = "The request could not be sent. Please try again later.";
    errorBox.hidden = false;
  } finally {
    submitButton.disabled = false;
    submitButton.innerHTML = 'SUBMIT REQUEST <span>↗</span>';
  }
});
