import { getCountries, getCountryCallingCode, isValidPhoneNumber } from "libphonenumber-js/max";
import "./form-validation-core.js";

let cachedRegions;

function initPhone(form) {
  const countryList = form.querySelector('[data-phone-countries]');
  const codeList = form.querySelector('[data-phone-codes]');
  if (!countryList || !codeList || form.dataset.phoneReady) return;
  form.dataset.phoneReady = 'true';
  if (!cachedRegions) {
    const names = new Intl.DisplayNames(['en'], { type: 'region' });
    cachedRegions = getCountries().map(iso => ({ iso, name: names.of(iso) || iso, code: '+' + getCountryCallingCode(iso) })).sort((a, b) => a.name.localeCompare(b.name));
  }
  const countryFragment = document.createDocumentFragment();
  const codeFragment = document.createDocumentFragment();
  cachedRegions.forEach(region => {
    const countryOption = new Option(region.name);
    countryOption.dataset.iso = region.iso;
    countryOption.dataset.code = region.code;
    countryFragment.append(countryOption);
    const codeOption = new Option(`${region.name} (${region.code})`);
    codeOption.dataset.iso = region.iso;
    codeOption.dataset.code = region.code;
    codeFragment.append(codeOption);
  });
  countryList.append(countryFragment);
  codeList.append(codeFragment);
  const country = form.querySelector('[data-phone-country]');
  const code = form.querySelector('[data-phone-code]');
  const phone = form.querySelector('[data-phone-number]');
  const dialCode = form.querySelector('[data-dial-code]');
  const countries = Array.from(form.querySelectorAll('[data-phone-countries] option'));
  const codes = Array.from(form.querySelectorAll('[data-phone-codes] option'));

  function checkPhone() {
    if (!phone) return;
    const selected = codes.find((option) => option.value === code?.value);
    const iso = selected?.dataset.iso;
    phone.setCustomValidity(phone.value && iso && !isValidPhoneNumber(phone.value, iso) ? 'Please enter a valid phone number for the selected country.' : '');
    phone.dataset.validateInvalid = phone.validationMessage || 'Please enter a valid phone number.';
  }
  function updateSelection(source, options) {
    const selected = options.find((option) => option.value.toLowerCase() === source.value.trim().toLowerCase());
    source.setCustomValidity(source.value && !selected ? 'Please select an option from the list.' : '');
    source.dataset.validateInvalid = 'Please select an option from the list.';
    if (selected && country && code) {
      country.value = countries.find((option) => option.dataset.iso === selected.dataset.iso)?.value || '';
      code.value = codes.find((option) => option.dataset.iso === selected.dataset.iso)?.value || '';
      country.setCustomValidity('');
      code.setCustomValidity('');
      if (dialCode) dialCode.value = selected.dataset.code || '';
    } else if (dialCode) dialCode.value = '';
    checkPhone();
  }
  function setupDropdown(input, options, listId) {
    if (!input) return;
    const list = form.querySelector('[data-phone-options="' + listId + '"]');
    if (!list) return;
    let active = -1;
    function close() { list.hidden = true; input.setAttribute('aria-expanded', 'false'); active = -1; }
    function show(filter = '') {
      const matches = options.filter((option) => option.value.toLowerCase().includes(filter.toLowerCase()));
      const fragment = document.createDocumentFragment();
      matches.forEach((option) => {
        const button = document.createElement('button');
        button.type = 'button';
        button.className = 'contact-example_option';
        button.setAttribute('role', 'option');
        const flag = (option.dataset.iso || '').toUpperCase().replace(/[A-Z]/g, (letter) => String.fromCodePoint(127397 + letter.charCodeAt(0)));
        button.textContent = `${flag}  ${option.value}`;
        button.addEventListener('mousedown', (event) => event.preventDefault());
        button.addEventListener('click', () => {
          input.value = option.value;
          updateSelection(input, options);
          input.dispatchEvent(new Event('change', { bubbles: true }));
          close();
          input.focus();
        });
        fragment.append(button);
      });
      if (!matches.length) {
        const empty = document.createElement('div');
        empty.className = 'contact-example_empty';
        empty.textContent = 'No countries found';
        fragment.append(empty);
      }
      list.replaceChildren(fragment);
      list.hidden = false;
      input.setAttribute('aria-expanded', 'true');
    }
    input.addEventListener('focus', () => show());
    input.addEventListener('click', () => { if (list.hidden) show(); });
    input.addEventListener('input', () => { active = -1; show(input.value); });
    input.addEventListener('blur', () => close());
    input.addEventListener('keydown', (event) => {
      const buttons = Array.from(list.querySelectorAll('button'));
      if (event.key === 'Escape') { close(); return; }
      if (event.key === 'ArrowDown' || event.key === 'ArrowUp') {
        event.preventDefault();
        if (list.hidden) show();
        const items = Array.from(list.querySelectorAll('button'));
        if (!items.length) return;
        active = event.key === 'ArrowDown' ? Math.min(active + 1, items.length - 1) : Math.max(active - 1, 0);
        items.forEach((item, index) => item.classList.toggle('is-active', index === active));
        items[active]?.scrollIntoView({ block: 'nearest' });
      } else if (event.key === 'Enter' && !list.hidden && active >= 0 && buttons[active]) {
        event.preventDefault(); buttons[active].click();
      }
    });
  }
  setupDropdown(country, countries, 'country-options');
  setupDropdown(code, codes, 'code-options');
  country?.addEventListener('input', () => updateSelection(country, countries));
  code?.addEventListener('input', () => updateSelection(code, codes));
  phone?.addEventListener('input', () => { phone.value = phone.value.replace(/\D/g, ''); checkPhone(); });
 }
function scanPhone() { document.querySelectorAll('form[data-validate-form]').forEach(initPhone); }
if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', scanPhone); else scanPhone();
const scanValidation = window.EFFormValidation.scan;
window.EFFormValidation.scan = function () { scanValidation(); scanPhone(); };
