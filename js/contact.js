/**
 * Contact Module — Renders configurable contact channels, validates form inputs,
 * and supports future EmailJS integration without fabricating sent status.
 */

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

function renderChannels(container, contactConfig) {
  if (!container) return;
  container.innerHTML = '';

  const channels = [
    { label: 'Email', value: contactConfig.email, type: 'email' },
    { label: 'GitHub', value: contactConfig.github, type: 'url' },
    { label: 'LinkedIn', value: contactConfig.linkedin, type: 'url' },
    { label: 'Instagram', value: contactConfig.instagram, type: 'url' }
  ];

  if (Array.isArray(contactConfig.other)) {
    contactConfig.other.forEach((item) => {
      if (item && item.label) {
        channels.push({ label: item.label, value: item.url || '', type: 'url' });
      }
    });
  }

  channels.forEach(({ label, value, type }) => {
    const li = document.createElement('li');
    li.className = 'channel-row';

    const labelSpan = document.createElement('span');
    labelSpan.className = 'channel-label';
    labelSpan.textContent = label;

    if (value && value.trim()) {
      const link = document.createElement('a');
      link.className = 'channel-value';
      if (type === 'email') {
        link.href = `mailto:${value.trim()}`;
        link.textContent = value.trim();
      } else {
        link.href = value.trim();
        link.target = '_blank';
        link.rel = 'noopener noreferrer';
        link.textContent = value.trim().replace(/^https?:\/\/(www\.)?/, '');
      }
      li.append(labelSpan, link);
    } else {
      const emptySpan = document.createElement('span');
      emptySpan.className = 'channel-value channel-unconfigured';
      emptySpan.textContent = 'Not yet linked (configurable)';
      li.append(labelSpan, emptySpan);
    }

    container.appendChild(li);
  });
}

function setFieldError(input, errorEl, message) {
  if (!input || !errorEl) return;
  if (message) {
    input.setAttribute('aria-invalid', 'true');
    errorEl.textContent = message;
  } else {
    input.removeAttribute('aria-invalid');
    errorEl.textContent = '';
  }
}

function validateForm(fields) {
  let isValid = true;
  let firstInvalid = null;

  const nameVal = fields.name.input.value.trim();
  if (!nameVal) {
    setFieldError(fields.name.input, fields.name.error, 'Please enter your name.');
    isValid = false;
    firstInvalid = firstInvalid || fields.name.input;
  } else if (nameVal.length < 2) {
    setFieldError(fields.name.input, fields.name.error, 'Name must be at least 2 characters.');
    isValid = false;
    firstInvalid = firstInvalid || fields.name.input;
  } else {
    setFieldError(fields.name.input, fields.name.error, '');
  }

  const emailVal = fields.email.input.value.trim();
  if (!emailVal) {
    setFieldError(fields.email.input, fields.email.error, 'Please enter your email address.');
    isValid = false;
    firstInvalid = firstInvalid || fields.email.input;
  } else if (!EMAIL_PATTERN.test(emailVal)) {
    setFieldError(fields.email.input, fields.email.error, 'Please enter a valid email address.');
    isValid = false;
    firstInvalid = firstInvalid || fields.email.input;
  } else {
    setFieldError(fields.email.input, fields.email.error, '');
  }

  const subjectVal = fields.subject.input.value.trim();
  if (!subjectVal) {
    setFieldError(fields.subject.input, fields.subject.error, 'Please enter a subject.');
    isValid = false;
    firstInvalid = firstInvalid || fields.subject.input;
  } else if (subjectVal.length < 3) {
    setFieldError(fields.subject.input, fields.subject.error, 'Subject must be at least 3 characters.');
    isValid = false;
    firstInvalid = firstInvalid || fields.subject.input;
  } else {
    setFieldError(fields.subject.input, fields.subject.error, '');
  }

  const msgVal = fields.message.input.value.trim();
  if (!msgVal) {
    setFieldError(fields.message.input, fields.message.error, 'Please enter your message.');
    isValid = false;
    firstInvalid = firstInvalid || fields.message.input;
  } else if (msgVal.length < 10) {
    setFieldError(fields.message.input, fields.message.error, 'Message should be at least 10 characters.');
    isValid = false;
    firstInvalid = firstInvalid || fields.message.input;
  } else {
    setFieldError(fields.message.input, fields.message.error, '');
  }

  return { isValid, firstInvalid };
}

export function initContact(contactConfig = {}, emailjsConfig = {}) {
  const channelsContainer = document.getElementById('contact-channels');
  renderChannels(channelsContainer, contactConfig);

  const form = document.getElementById('contact-form');
  const statusEl = document.getElementById('form-status');
  const submitBtn = document.getElementById('contact-submit-btn');

  if (!form || !statusEl) return;

  const fields = {
    name: {
      input: document.getElementById('contact-name'),
      error: document.getElementById('error-name')
    },
    email: {
      input: document.getElementById('contact-email'),
      error: document.getElementById('error-email')
    },
    subject: {
      input: document.getElementById('contact-subject'),
      error: document.getElementById('error-subject')
    },
    message: {
      input: document.getElementById('contact-message'),
      error: document.getElementById('error-message')
    }
  };

  Object.values(fields).forEach(({ input, error }) => {
    if (!input) return;
    input.addEventListener('input', () => {
      if (input.getAttribute('aria-invalid') === 'true') {
        setFieldError(input, error, '');
      }
    });
  });

  function showStatus(type, htmlContent) {
    statusEl.className = `form-status is-${type}`;
    statusEl.innerHTML = htmlContent;
    statusEl.hidden = false;
  }

  form.addEventListener('submit', async (event) => {
    event.preventDefault();
    statusEl.hidden = true;

    const { isValid, firstInvalid } = validateForm(fields);
    if (!isValid) {
      if (firstInvalid) firstInvalid.focus();
      return;
    }

    const isEmailConfigured =
      Boolean(emailjsConfig.enabled) &&
      Boolean(emailjsConfig.serviceId) &&
      Boolean(emailjsConfig.templateId) &&
      Boolean(emailjsConfig.publicKey);

    if (!isEmailConfigured) {
      showStatus(
        'info',
        '<strong>Validation passed — Email delivery is not yet configured.</strong><br>' +
          'No message was transmitted because an email service is not connected yet. ' +
          'To activate EmailJS delivery, add your <code>serviceId</code>, <code>templateId</code>, and <code>publicKey</code> in <code>js/main.js</code> and set <code>emailjs.enabled: true</code>.'
      );
      return;
    }

    if (submitBtn) submitBtn.disabled = true;

    try {
      const response = await fetch('https://api.emailjs.com/api/v1.0/email/send', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          service_id: emailjsConfig.serviceId,
          template_id: emailjsConfig.templateId,
          user_id: emailjsConfig.publicKey,
          template_params: {
            from_name: fields.name.input.value.trim(),
            from_email: fields.email.input.value.trim(),
            subject: fields.subject.input.value.trim(),
            message: fields.message.input.value.trim()
          }
        })
      });

      if (!response.ok) {
        throw new Error(`EmailJS request failed with status ${response.status}`);
      }

      showStatus('success', 'Thank you! Your message has been sent successfully.');
      form.reset();
    } catch {
      showStatus(
        'error',
        'Unable to send the message right now. Please verify your EmailJS configuration or try again later.'
      );
    } finally {
      if (submitBtn) submitBtn.disabled = false;
    }
  });
}
