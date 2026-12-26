(() => {
  const form = document.querySelector("#enquiry-form");
  const statusEl = document.querySelector("#form-status");
  if (!form || !statusEl) return;

  const RECIPIENT = "gaddigetools2026@gmail.com";

  const setStatus = (message, type) => {
    statusEl.textContent = message;
    statusEl.className = `form-status${type ? ` is-${type}` : ""}`;
  };

  form.addEventListener("submit", (event) => {
    event.preventDefault();

    const nameField = form.elements.namedItem("name");
    const companyField = form.elements.namedItem("company");
    const phoneField = form.elements.namedItem("phone");
    const emailField = form.elements.namedItem("email");
    const serviceField = form.elements.namedItem("service");
    const messageField = form.elements.namedItem("message");

    const requiredFields = [nameField, emailField, messageField];
    let firstInvalid = null;

    requiredFields.forEach((field) => {
      const value = field.value.trim();
      const valid =
        field === emailField
          ? /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value)
          : value.length > 0;

      field.classList.toggle("is-invalid", !valid);
      if (!valid && !firstInvalid) firstInvalid = field;
    });

    if (firstInvalid) {
      setStatus("Please complete your name, a valid email address, and project details.", "error");
      firstInvalid.focus();
      return;
    }

    const name = nameField.value.trim();
    const company = companyField.value.trim();
    const phone = phoneField.value.trim();
    const email = emailField.value.trim();
    const service = serviceField.value;
    const message = messageField.value.trim();

    const subject = `Website Enquiry: ${service} - ${name}`;
    const bodyLines = [
      `Name: ${name}`,
      company ? `Company: ${company}` : null,
      phone ? `Phone: ${phone}` : null,
      `Email: ${email}`,
      `Area of Interest: ${service}`,
      "",
      "Project Details:",
      message,
    ].filter((line) => line !== null);

    const mailtoUrl =
      `mailto:${RECIPIENT}` +
      `?subject=${encodeURIComponent(subject)}` +
      `&body=${encodeURIComponent(bodyLines.join("\n"))}`;

    setStatus("Opening your email app with a pre-filled enquiry...", "success");
    window.location.href = mailtoUrl;
  });
})();
