/**
 * DHRI Research — Contact Form Validation, Spam Protection & Real Submission
 * Integrates with Formspree, Web3Forms, or a custom backend (/api/contact or
 * backend/contact.php). Never displays a fake success message without an
 * actual server response.
 */
(function () {
  const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

  function normalizePhoneDigits(value) {
    return (value || '').replace(/[\s\-().]/g, '');
  }

  function isValidInternationalPhone(value) {
    const cleaned = normalizePhoneDigits(value);
    return /^\+[1-9]\d{6,14}$/.test(cleaned);
  }

  function prefillFromQuery(form) {
    const params = new URLSearchParams(window.location.search);
    const serviceParam = params.get('service');
    const countryParam = params.get('country');

    if (serviceParam) {
      const select = form.querySelector('#serviceRequired');
      if (select) {
        const match = Array.from(select.options).find(
          (opt) => opt.value.toLowerCase() === serviceParam.toLowerCase()
        );
        if (match) select.value = match.value;
      }
    }

    if (countryParam) {
      const select = form.querySelector('#country');
      if (select) {
        const match = Array.from(select.options).find(
          (opt) => opt.value.toLowerCase() === countryParam.toLowerCase()
        );
        if (match) select.value = match.value;
      }
    }
  }

  function setFieldError(form, fieldId, message) {
    const input = form.querySelector(`#${fieldId}`);
    const errEl = form.querySelector(`#error-${fieldId}`);
    if (input) {
      if (message) {
        input.setAttribute('aria-invalid', 'true');
      } else {
        input.removeAttribute('aria-invalid');
      }
    }
    if (errEl) {
      errEl.textContent = message || '';
    }
  }

  function clearAllErrors(form) {
    form.querySelectorAll('.field-error').forEach((el) => {
      el.textContent = '';
    });
    form.querySelectorAll('[aria-invalid]').forEach((el) => {
      el.removeAttribute('aria-invalid');
    });
  }

  function showStatus(statusEl, type, htmlContent) {
    statusEl.className = `form-status is-visible form-status--${type}`;
    statusEl.innerHTML = htmlContent;
  }

  function resolveSubmissionTarget(formCfg) {
    if (!formCfg) return null;
    if (formCfg.provider === 'formspree' && formCfg.formspreeId) {
      return {
        provider: 'formspree',
        url: `https://formspree.io/f/${encodeURIComponent(formCfg.formspreeId)}`
      };
    }
    if (formCfg.provider === 'web3forms' && formCfg.web3formsAccessKey) {
      return {
        provider: 'web3forms',
        url: 'https://api.web3forms.com/submit',
        accessKey: formCfg.web3formsAccessKey
      };
    }
    if (formCfg.endpoint && formCfg.endpoint.trim()) {
      return {
        provider: 'custom',
        url: formCfg.endpoint.trim()
      };
    }
    return null;
  }

  function validateForm(form) {
    clearAllErrors(form);
    let firstInvalid = null;

    function fail(id, msg) {
      setFieldError(form, id, msg);
      if (!firstInvalid) {
        firstInvalid = form.querySelector(`#${id}`);
      }
    }

    const fullName = form.fullName.value.trim();
    const email = form.email.value.trim();
    const whatsapp = form.whatsappNumber.value.trim();
    const country = form.country.value.trim();
    const subjectArea = form.subjectArea.value.trim();
    const serviceRequired = form.serviceRequired.value.trim();
    const message = form.message.value.trim();
    const consent = form.privacyConsent.checked;

    if (fullName.length < 2) {
      fail('fullName', 'Please enter your full name (at least 2 characters).');
    }
    if (!EMAIL_REGEX.test(email)) {
      fail('email', 'Please enter a valid email address.');
    }
    if (!isValidInternationalPhone(whatsapp)) {
      fail(
        'whatsappNumber',
        'Please include your country code and valid WhatsApp number (e.g. +44 7700 900123).'
      );
    }
    if (!country) {
      fail('country', 'Please select your country of study.');
    }
    if (!subjectArea) {
      fail('subjectArea', 'Please select your subject area.');
    }
    if (!serviceRequired) {
      fail('serviceRequired', 'Please select the service you require.');
    }
    if (message.length < 15) {
      fail('message', 'Please provide a brief description of your enquiry (at least 15 characters).');
    }
    if (!consent) {
      fail('privacyConsent', 'Please confirm consent to our Privacy Policy before submitting.');
    }

    if (firstInvalid) {
      firstInvalid.focus();
      return false;
    }
    return true;
  }

  document.addEventListener('DOMContentLoaded', () => {
    const form = document.getElementById('contact-enquiry-form');
    if (!form) return;

    const statusEl = document.getElementById('form-status');
    const submitBtn = document.getElementById('contact-submit-btn');
    const loadedAtInput = document.getElementById('form-loaded-at');
    const loadedAt = Date.now();

    if (loadedAtInput) {
      loadedAtInput.value = String(loadedAt);
    }

    prefillFromQuery(form);

    // Clear individual field errors as user edits
    form.querySelectorAll('input, select, textarea').forEach((el) => {
      el.addEventListener('input', () => {
        if (el.id) setFieldError(form, el.id, '');
      });
      el.addEventListener('change', () => {
        if (el.id) setFieldError(form, el.id, '');
      });
    });

    form.addEventListener('submit', async (e) => {
      e.preventDefault();
      statusEl.className = 'form-status';
      statusEl.innerHTML = '';

      // Spam trap 1: Honeypot filled
      const honeypot = form.querySelector('#_website_url');
      if (honeypot && honeypot.value.trim() !== '') {
        showStatus(
          statusEl,
          'error',
          '<strong>Submission blocked:</strong> Automated spam detected. Please reload the page and try again.'
        );
        return;
      }

      // Spam trap 2: Too-fast submission (< 2 seconds after load)
      if (Date.now() - loadedAt < 2000) {
        showStatus(
          statusEl,
          'error',
          '<strong>Please wait a moment:</strong> Review your enquiry details and try submitting again.'
        );
        return;
      }

      if (!validateForm(form)) {
        showStatus(
          statusEl,
          'error',
          '<strong>Please review the highlighted fields</strong> and correct the errors above.'
        );
        return;
      }

      const cfg = window.DHRI_CONFIG || {};
      const target = resolveSubmissionTarget(cfg.form);

      const payload = {
        fullName: form.fullName.value.trim(),
        email: form.email.value.trim(),
        whatsappNumber: form.whatsappNumber.value.trim(),
        country: form.country.value.trim(),
        university: form.university.value.trim() || 'Not specified',
        subjectArea: form.subjectArea.value.trim(),
        serviceRequired: form.serviceRequired.value.trim(),
        preferredContact: (form.querySelector('input[name="preferredContact"]:checked') || {}).value || 'Email',
        message: form.message.value.trim(),
        privacyConsent: true,
        _gotcha: honeypot ? honeypot.value : '',
        formLoadedAt: loadedAt
      };

      if (!target) {
        const officialEmail = cfg.contact && cfg.contact.email && !cfg.contact.email.includes('[INSERT')
          ? cfg.contact.email
          : null;
        const mailtoBody = encodeURIComponent(
          `Full Name: ${payload.fullName}\nEmail: ${payload.email}\nWhatsApp: ${payload.whatsappNumber}\nCountry of Study: ${payload.country}\nUniversity: ${payload.university}\nSubject Area: ${payload.subjectArea}\nService Required: ${payload.serviceRequired}\nPreferred Contact: ${payload.preferredContact}\n\nMessage:\n${payload.message}`
        );
        const mailtoNote = officialEmail
          ? `<div style="margin-top: 10px;"><a class="btn btn--secondary btn--sm" href="mailto:${officialEmail}?subject=${encodeURIComponent('DHRI Research Academic Enquiry - ' + payload.serviceRequired)}&body=${mailtoBody}">Send via Your Email Client</a></div>`
          : '';

        showStatus(
          statusEl,
          'warning',
          `<strong>Form endpoint not yet configured:</strong> Your details passed validation, but live backend delivery is not yet connected in <code>assets/js/site-config.js</code> (configure a custom endpoint, Formspree ID, or Web3Forms key to enable automatic submission).${mailtoNote}`
        );
        return;
      }

      if (target.provider === 'web3forms') {
        payload.access_key = target.accessKey;
        payload.subject = `DHRI Research Enquiry: ${payload.serviceRequired} (${payload.country})`;
        payload.from_name = payload.fullName;
      }

      const originalBtnHtml = submitBtn.innerHTML;
      submitBtn.disabled = true;
      submitBtn.textContent = 'Sending Your Enquiry...';

      try {
        const response = await fetch(target.url, {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            Accept: 'application/json'
          },
          body: JSON.stringify(payload)
        });

        let data = {};
        try {
          data = await response.json();
        } catch {
          data = {};
        }

        if (!response.ok || data.success === false || data.ok === false) {
          throw new Error(data.message || data.error || `Server responded with status ${response.status}`);
        }

        form.reset();
        prefillFromQuery(form);
        showStatus(
          statusEl,
          'success',
          '<strong>Enquiry Sent Successfully:</strong> Thank you for contacting DHRI Research. Our team has received your enquiry and will review your academic support requirements.'
        );
      } catch (err) {
        showStatus(
          statusEl,
          'error',
          `<strong>Unable to submit enquiry:</strong> ${err.message || 'A network or server error occurred.'} Please check your connection or reach us directly using our official contact information.`
        );
      } finally {
        submitBtn.disabled = false;
        submitBtn.innerHTML = originalBtnHtml;
      }
    });
  });
})();
