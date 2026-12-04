(function () {
  'use strict';
  if (window.EFFormValidation) return;

  function validateField(field) {
    if (field.disabled || field.closest('[hidden]')) return true;
    var container = field.closest('[data-validate-field]') || field.parentElement;
    var error = container && container.querySelector('[data-validate-error]');
    var value = field.value.trim();
    var message = '';
    if (field.type === 'checkbox' || field.type === 'radio') {
      if (!field.checked) message = field.dataset.validateRequired || 'Please complete this required field.';
    } else if (!value) {
      message = field.dataset.validateRequired || 'Please complete this required field.';
    } else if (field.type === 'email' && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value)) {
      message = field.dataset.validateInvalid || 'Please enter a valid email address.';
    } else if (field.dataset.validate === 'business-email' && /^(gmail|googlemail|yahoo|ymail|outlook|hotmail|live|msn|icloud|me|aol|protonmail|proton|mail|zoho)\.(com|net|org|co\.[a-z]{2}|[a-z]{2})$/i.test(value.split('@')[1] || '')) {
      message = field.dataset.validateInvalid || 'Please enter a business email address.';
    } else if (field.type === 'tel' && !field.hasAttribute('data-phone-number') && value.replace(/\D/g, '').length < 7) {
      message = field.dataset.validateInvalid || 'Please enter a valid phone number.';
    } else if (!field.validity.valid) {
      message = field.dataset.validateInvalid || 'Please enter a valid value.';
    }
    field.setAttribute('aria-invalid', message ? 'true' : 'false');
    if (container) container.classList.toggle('is-invalid', !!message);
    if (error) { error.textContent = message; error.hidden = !message; }
    if (container) container.querySelectorAll('[data-validate-icon]').forEach(function (icon) { icon.hidden = !message; });
    return !message;
  }

  function validateCaptcha(captcha) {
    var response = captcha.querySelector('[name="g-recaptcha-response"]');
    var valid = !!(response && response.value.trim());
    var error = captcha.querySelector('[data-validate-error]');
    captcha.classList.toggle('is-invalid', !valid);
    if (error) { error.textContent = valid ? '' : (captcha.dataset.validateRecaptcha || 'Please complete the reCAPTCHA.'); error.hidden = valid; }
    captcha.querySelectorAll('[data-validate-icon]').forEach(function (icon) { icon.hidden = valid; });
    return valid;
  }

  function init(form) {
    if (form.dataset.validationReady) return;
    form.dataset.validationReady = 'true';
    form.noValidate = true;
    form.addEventListener('submit', function (event) {
      var fields = Array.from(form.querySelectorAll('[data-validate]'));
      var captchas = Array.from(form.querySelectorAll('[data-validate-recaptcha]'));
      var firstInvalid = null;
      fields.forEach(function (field) { if (!validateField(field) && !firstInvalid) firstInvalid = field; });
      captchas.forEach(function (captcha) { if (!validateCaptcha(captcha) && !firstInvalid) firstInvalid = captcha; });
      if (firstInvalid) {
        event.preventDefault();
        event.stopImmediatePropagation();
        if (firstInvalid.matches('[data-validate-recaptcha]')) firstInvalid.scrollIntoView({ behavior: 'smooth', block: 'center' });
        else firstInvalid.focus();
      }
    }, true);
    form.addEventListener('focusout', function (event) { if (event.target.matches('[data-validate]')) validateField(event.target); });
    form.addEventListener('input', function (event) { if (event.target.matches('[data-validate]')) validateField(event.target); });
    form.addEventListener('change', function (event) { if (event.target.matches('[data-validate]')) validateField(event.target); });
  }
  function scan() { document.querySelectorAll('form[data-validate-form]').forEach(init); }
  window.EFFormValidation = { init: init, scan: scan, validateCaptcha: validateCaptcha };
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', scan); else scan();
})();
