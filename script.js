// VIRUS X — voluntary contact request and fictional visual confirmation.
const FORM_ENDPOINT = "https://formspree.io/f/mbgylajq";
const form = document.getElementById("access-form");
const entryScreen = document.getElementById("entry-screen");
const successScreen = document.getElementById("success-screen");
const errorBox = document.getElementById("error");
const submitButton = document.getElementById("submit-btn");
const returnButton = document.getElementById("return-btn");

form.addEventListener("submit", async (event) => {
  event.preventDefault();
  errorBox.hidden = true;
  if (!form.reportValidity()) return;

  const phone = document.getElementById("phone").value.trim();
  const consent = document.getElementById("consent").checked;
  if (!phone || !consent) {
    errorBox.textContent = "Enter your own number and confirm the consent checkbox.";
    errorBox.hidden = false;
    return;
  }

  submitButton.disabled = true;
  submitButton.textContent = "SENDING REQUEST...";
  try {
    const response = await fetch(FORM_ENDPOINT, {
      method: "POST",
      headers: {"Content-Type":"application/json","Accept":"application/json"},
      body: JSON.stringify({
        phone_number: phone,
        consent: "Visitor explicitly agreed to share their own phone number for contact",
        submitted_at: new Date().toISOString()
      })
    });
    const data = await response.json().catch(() => ({}));
    if (!response.ok) {
      const detail = data.errors?.map(item => item.message).join(" ") || "Form submission failed.";
      throw new Error(detail);
    }
    entryScreen.hidden = true;
    successScreen.hidden = false;
    window.scrollTo({top:0,behavior:"smooth"});
  } catch (error) {
    errorBox.textContent = error.message || "Could not send the request. Please try again.";
    errorBox.hidden = false;
  } finally {
    submitButton.disabled = false;
    submitButton.innerHTML = 'SUBMIT REQUEST <span>↗</span>';
  }
});

returnButton.addEventListener("click", () => {
  successScreen.hidden = true;
  entryScreen.hidden = false;
  form.reset();
  window.scrollTo({top:0,behavior:"smooth"});
});
