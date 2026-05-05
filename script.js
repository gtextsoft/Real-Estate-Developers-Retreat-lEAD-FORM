const form = document.getElementById("retreatLeadForm");
const statusBox = document.getElementById("formStatus");
const FORMSPREE_ENDPOINT = "https://formspree.io/f/mkoyrkrl";

function validEmail(value) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value);
}

function showStatus(message, ok) {
  statusBox.textContent = message;
  statusBox.style.color = ok ? "#93f5a5" : "#ffb4b4";
}

form.addEventListener("submit", async (event) => {
  event.preventDefault();

  const payload = {
    fullName: form.fullName.value.trim(),
    email: form.email.value.trim(),
    phone: form.phone.value.trim(),
    company: form.company.value.trim(),
    package: form.package.value,
    message: form.message.value.trim(),
    consent: form.consent.checked,
    submittedAt: new Date().toISOString(),
  };

  if (!payload.fullName || !payload.email || !payload.phone || !payload.package) {
    showStatus("Please complete all required fields.", false);
    return;
  }

  if (!validEmail(payload.email)) {
    showStatus("Please enter a valid email address.", false);
    return;
  }

  if (!payload.consent) {
    showStatus("You must agree to be contacted before submitting.", false);
    return;
  }

  try {
    showStatus("Submitting your interest...", true);

    const response = await fetch(FORMSPREE_ENDPOINT, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Accept: "application/json",
      },
      body: JSON.stringify(payload),
    });

    if (!response.ok) {
      throw new Error("Form submission failed.");
    }

    showStatus("Thank you. Your interest has been submitted successfully.", true);
    form.reset();
  } catch (error) {
    showStatus("Submission failed. Please try again in a moment.", false);
  }
});
