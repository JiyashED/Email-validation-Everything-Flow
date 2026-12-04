# Form Validation — Everything Flow

An attribute-based form validator for Webflow, Astro, and other websites. It provides inline validation, searchable country and calling-code dropdowns, country-specific phone number checks, optional error icons, and a reCAPTCHA v2 checkbox check.

- [Live form example](https://email-validation-everything-flow.vercel.app/)
- [Complete Notion-ready setup and attribute guide](FORM-VALIDATION-NOTION.md)
- [Short integration notes](FORM-VALIDATION.md)
- [Hosted JavaScript](https://cdn.jsdelivr.net/gh/JiyashED/everything-flow-form-validation@01322e08a649467d45d4eabe656dbbd2725c8154/form-validation.js)
- [Hosted stylesheet](https://cdn.jsdelivr.net/gh/JiyashED/everything-flow-form-validation@01322e08a649467d45d4eabe656dbbd2725c8154/form-validation.css)

## Add it to a site

Load the stylesheet and deferred script on a page that contains the form:

```html
<link rel="stylesheet" href="https://cdn.jsdelivr.net/gh/JiyashED/everything-flow-form-validation@01322e08a649467d45d4eabe656dbbd2725c8154/form-validation.css">
<script src="https://cdn.jsdelivr.net/gh/JiyashED/everything-flow-form-validation@01322e08a649467d45d4eabe656dbbd2725c8154/form-validation.js" defer></script>
```

Add `data-validate-form` to the form, `data-validate` to each required field, and an error element inside each `data-validate-field` wrapper:

```html
<form data-validate-form>
  <div data-validate-field>
    <label for="email">Email address</label>
    <input id="email" name="email" type="email" data-validate
      aria-describedby="email-error">
    <span data-validate-icon hidden aria-hidden="true">⚠</span>
    <span id="email-error" data-validate-error hidden></span>
  </div>
  <button type="submit">Submit</button>
</form>
```

Use `data-validate="business-email"` for a business-email field. The [complete guide](FORM-VALIDATION-NOTION.md) explains every attribute, messages, Webflow setup, country and phone markup, icons, and reCAPTCHA.

The script blocks invalid submissions and leaves valid submissions to the existing form handler. The live example is a demo and does not send messages. Validate submitted data on the server. A production reCAPTCHA integration must use its own site key and verify the token on the server or through the form provider.

## Development

Requires Node.js 22.23.4 or newer.

```sh
npm install
npm run dev
npm run check
npm run build
```

The portable validator source lives in `src/scripts/`. After changing it, regenerate the distributable before committing:

```sh
npm run build:validator
```

This writes `public/form-validation.js`. The portable stylesheet is `public/form-validation.css`. The demo form is in `src/components/content/ContactExample.astro`.

## Performance

The hosted script is minified and loaded with `defer`, so downloading it does not block HTML parsing. The country dataset is built once per page, country options are inserted in batches, and dropdown options are rendered when a user interacts with a dropdown. The full phone metadata is bundled to support country-specific checks, so the script still has a download and execution cost; load it only on pages that need form validation. Google reCAPTCHA is a separate third-party script and has its own performance cost. Actual impact depends on the page, device, network, and other scripts.

---

# Form Validation V2

A reusable, attribute-based form validator for Webflow, Astro, and other websites. It displays inline errors and prevents submission until the marked fields are valid.

## Live example

Open the live example at [https://email-validation-everything-flow.vercel.app/](https://email-validation-everything-flow.vercel.app/).

The example demonstrates a regular email field, business email field, searchable country and country-code dropdowns, phone number validation, a consent checkbox, and reCAPTCHA.

- **Live example:** [Open the form](https://email-validation-everything-flow.vercel.app/)
- **JavaScript:** [form-validation.js](https://cdn.jsdelivr.net/gh/JiyashED/everything-flow-form-validation@01322e08a649467d45d4eabe656dbbd2725c8154/form-validation.js)
- **Stylesheet:** [form-validation.css](https://cdn.jsdelivr.net/gh/JiyashED/everything-flow-form-validation@01322e08a649467d45d4eabe656dbbd2725c8154/form-validation.css)
- **Source and documentation:** [GitHub repository](https://github.com/JiyashED/Email-validation-Everything-Flow)

Use the two hosted asset URLs in the Webflow instructions below. The production deployment currently serves the logo and the latest validation script.

## Current availability

| Feature | Standalone script | Astro example |
| --- | --- | --- |
| Required text, select, textarea, and checkbox | Yes | Yes |
| Email format | Yes | Yes |
| Business email check | Yes | Yes |
| Phone format and native HTML constraints | Yes | Yes |
| reCAPTCHA v2 checkbox presence | Yes | Yes |
| Searchable country and calling-code dropdowns | Yes | Yes |
| Country-specific phone number validation | Yes | Yes |

**Webflow:** The standalone validation features can be used in Webflow today. The same standalone script also provides searchable country and country-code dropdowns and country-specific phone validation. Use the complete country and phone markup below and load the accompanying stylesheet.

## How it works

1. Add `data-validate-form` to the form.
2. Add `data-validate` to each field you want to make required and validate.
3. Place each field inside a wrapper with `data-validate-field`.
4. Add an element with `data-validate-error` inside that wrapper to display the error.
5. Load `form-validation.js` once on the page.

When a field is invalid, the script adds `aria-invalid="true"` to the field and `is-invalid` to its wrapper. It validates as the user types, on blur or change, and when the form is submitted (including by pressing Enter). Invalid submissions are blocked; valid submissions continue to the form's existing submission handler.

## Attributes

| Attribute | Add to | Purpose |
| --- | --- | --- |
| `data-validate-form` | Form | Enables the validator for that form. |
| `data-validate` | Input, select, textarea, or checkbox | Makes the field required and validates it. Fields without this attribute are ignored. |
| `data-validate="business-email"` | Email input | Requires an email and rejects a list of common personal email providers. |
| `data-validate-field` | Field wrapper | Receives the `is-invalid` class when its field is invalid. |
| `data-validate-error` | Error element inside the wrapper | Displays the validation message. |
| `data-validate-icon` | Icon element inside the field or reCAPTCHA wrapper | Optionally displays an icon when the field or reCAPTCHA is invalid. |
| `data-validate-required="Your message"` | Validated field | Overrides the empty-field error. |
| `data-validate-invalid="Your message"` | Validated field | Overrides the invalid-format error. |
| `data-validate-recaptcha="Your message"` | reCAPTCHA wrapper | Requires a reCAPTCHA v2 response and sets the error message. |

Use an `id` on the error element and connect it to the input with `aria-describedby`. The error can start with the `hidden` attribute; the script shows it when needed.

## Basic example

```html
<form data-validate-form>
  <div data-validate-field>
    <label for="name">Name</label>
    <input id="name" name="name" type="text" data-validate
      aria-describedby="name-error">
    <p id="name-error" data-validate-error hidden></p>
  </div>

  <div data-validate-field>
    <label for="email">Email</label>
    <input id="email" name="email" type="email" data-validate
      aria-describedby="email-error">
    <p id="email-error" data-validate-error hidden></p>
  </div>

  <div data-validate-field>
    <label for="business-email">Business email</label>
    <input id="business-email" name="business-email" type="email"
      data-validate="business-email" aria-describedby="business-email-error">
    <p id="business-email-error" data-validate-error hidden></p>
  </div>

  <button type="submit">Submit</button>
</form>

<script src="/form-validation.js" defer></script>
```

Give every field and error a unique ID, including when you have multiple forms on a page.

## Validation rules

- **Text and textarea:** A value containing more than whitespace is required.
- **Email:** A value and a basic email format are required. Use `type="email"`.
- **Business email:** Use `type="email"` with `data-validate="business-email"`. Common personal email domains are rejected. The domain list is a convenience check and cannot prove that an address belongs to a business.
- **Phone:** Use `type="tel"`. The standalone script requires at least seven digits and also respects applicable native HTML constraints, such as `pattern`, `minlength`, and `maxlength`. Add the country and phone attributes described below to enable country-specific validation.
- **Select:** An option with a nonempty value must be selected.
- **Checkbox:** It must be checked. Add `data-validate` only to checkboxes that are required.
- **Other constraints:** The script checks the browser's validity state for applicable constraints. Use `data-validate-invalid` for a helpful custom message.

## Webflow setup

1. Add a Webflow Form Block and build your fields.
2. Select the form element and add the custom attribute `data-validate-form` with an empty value.
3. For every required field, add `data-validate` with an empty value. For a business email field, set its value to `business-email` and set the input type to Email.
4. Wrap each field and its error text in a div with `data-validate-field`.
5. Add a text element in that wrapper with `data-validate-error`. Give it a unique ID and add `aria-describedby` to its corresponding input. Hide the error initially using the `hidden` attribute.
6. Upload or host `form-validation.js` at a public HTTPS URL. In Webflow's page or site custom code, add the script before `</body>`:

```html
<script src="https://cdn.jsdelivr.net/gh/JiyashED/everything-flow-form-validation@01322e08a649467d45d4eabe656dbbd2725c8154/form-validation.js" defer></script>
```

7. Style the error element and the `is-invalid` wrapper state to match your design. Publish the Webflow site and test the form on its published domain.

The script leaves valid submissions to Webflow's existing form handler. Test the integration with the site's actual form settings and any other scripts that handle submission.

## reCAPTCHA v2 checkbox

Add Google's checkbox widget and its error element inside a wrapper marked with `data-validate-recaptcha`:

```html
<div data-validate-recaptcha="Please complete the reCAPTCHA.">
  <div class="g-recaptcha" data-sitekey="YOUR_SITE_KEY"></div>
  <p data-validate-error hidden></p>
</div>

<script src="https://www.google.com/recaptcha/api.js" async defer></script>
```

Put the wrapper inside the form. The validator checks for a nonempty `g-recaptcha-response` inside the wrapper and blocks submission if it is missing. It checks again on the next submit. To clear an error immediately after verification, configure the widget's `data-callback` to call `window.EFFormValidation.validateCaptcha(wrapper)` with its wrapper element.

The example uses Google's public **test key**. Replace it with your own site key in production. Your server or form provider must verify the token with Google; the client-side check alone does not verify that the response is genuine. Confirm your form provider supports the chosen reCAPTCHA setup.

## Astro and other websites

Copy `public/form-validation.js` to the public assets folder and load it once:

```html
<script src="/form-validation.js" defer></script>
```

Use the attributes above in your form markup. The script supports multiple independent marked forms. If a form is added after the page loads, call:

```js
window.EFFormValidation.scan();
```

## Example behavior and limitations

- The live form is a demonstration. A successful submission displays a message and does not send data.
- The standalone script includes `libphonenumber-js` metadata for the searchable country dropdowns and country-specific phone validation.
- The script validates individual marked checkboxes. Radio button groups are not implemented as a group-validation feature.
- Browser-side validation improves usability. Your form handler must also validate submitted data on the server.

## Project files

- `public/form-validation.js` — portable validator.
- `src/components/content/ContactExample.astro` — example form and markup.
- `public/form-validation.css` — portable dropdown and error styles.
- `src/scripts/form-validation.js` and `src/scripts/form-validation-core.js` — source for the standalone script.
- `FORM-VALIDATION.md` — concise integration notes.

---

# Attribute reference and field recipes

This section is intended as a step-by-step reference for anyone building a form. The custom attribute name goes in Webflow's **Name** box and its value goes in the **Value** box. For attributes shown without a value, leave the value empty. In HTML, `data-validate` and `data-validate=""` are equivalent.

## 1. Enable a form: `data-validate-form`

**Where:** The actual `<form>` element, not the outer Form Block wrapper.

**Value:** Empty.

**What it does:** Initializes the validator on that form. The script disables the browser's default validation popup for the form and displays the custom errors you provide instead.

```html
<form data-validate-form> ... </form>
```

Each form needs this attribute independently. Load the script once per page, even if the page contains several forms.

## 2. Make a field required: `data-validate`

**Where:** The input, select, textarea, or required checkbox itself.

**Value:** Empty for ordinary required validation; use `business-email` for a business email input.

**What it does:** Requires a value and checks the field's type and applicable HTML constraints. A field without this attribute is ignored by the validator.

```html
<input name="name" type="text" data-validate>
<textarea name="message" data-validate></textarea>
```

The check treats whitespace-only text as empty. Do not add `data-validate` to optional fields.

## 3. Define the error container: `data-validate-field`

**Where:** A wrapper containing one validated field and its error element.

**Value:** Empty.

**What it does:** The validator finds the closest marked wrapper and toggles `is-invalid` on it. You can use that class to style the invalid field.

```html
<div data-validate-field>
  <input name="name" data-validate aria-describedby="name-error">
  <p id="name-error" data-validate-error hidden></p>
</div>
```

Use a separate wrapper for each field. If this attribute is omitted, the script falls back to the field's immediate parent; using an explicit wrapper is more predictable.

## 4. Show a message: `data-validate-error`

**Where:** A text element inside the field wrapper.

**Value:** Empty.

**What it does:** The script writes the error message into this element and toggles its `hidden` attribute. The same attribute is used inside a reCAPTCHA wrapper.

```html
<p id="name-error" data-validate-error hidden></p>
```

Connect the field to the error using `aria-describedby="name-error"`. The field and message can then be associated by assistive technology. The script also updates `aria-invalid` on the field.

## 5. Customize an empty-field message: `data-validate-required`

**Where:** The validated field.

**Value:** The message to show when the value is empty or a required checkbox is unchecked.

```html
<input name="name" data-validate
  data-validate-required="Please enter your name.">
```

If omitted, the default is “Please complete this required field.”

## 6. Customize a format error: `data-validate-invalid`

**Where:** The validated field.

**Value:** The message to show when the value is present but invalid.

```html
<input name="email" type="email" data-validate
  data-validate-invalid="Please use a valid email address.">
```

This also overrides the business-email message. Use wording that covers both an invalid email format and a personal email domain if the same field uses `data-validate="business-email"`.

## 7. Require a business email: `data-validate="business-email"`

**Where:** An input with `type="email"`.

**Value:** `business-email`.

```html
<div data-validate-field>
  <label for="work-email">Business email</label>
  <input id="work-email" name="work-email" type="email"
    data-validate="business-email" aria-describedby="work-email-error">
  <p id="work-email-error" data-validate-error hidden></p>
</div>
```

It checks email format and rejects a built-in list of common personal providers. It is not a comprehensive domain database or proof that a business owns the address. Edit the provider list in the script if your project needs different rules.

## 8. Require reCAPTCHA: `data-validate-recaptcha`

**Where:** A wrapper containing the reCAPTCHA v2 checkbox widget and its error element, inside the form.

**Value:** The message shown when reCAPTCHA has not been completed. If left empty, the default is “Please complete the reCAPTCHA.”

```html
<div data-validate-recaptcha="Please check the reCAPTCHA.">
  <div class="g-recaptcha" data-sitekey="YOUR_SITE_KEY"></div>
  <p data-validate-error hidden></p>
</div>
```

This checks that the widget has supplied a response. Your server or form provider must verify that response with Google. Replace the example's test key with your own production site key.

## Field recipes

### Required text

```html
<div data-validate-field>
  <label for="first-name">First name</label>
  <input id="first-name" name="first-name" type="text" data-validate
    data-validate-required="Please enter your first name."
    aria-describedby="first-name-error">
  <p id="first-name-error" data-validate-error hidden></p>
</div>
```

### Regular email

```html
<div data-validate-field>
  <label for="email">Email address</label>
  <input id="email" name="email" type="email" data-validate
    aria-describedby="email-error">
  <p id="email-error" data-validate-error hidden></p>
</div>
```

This accepts valid personal and business email addresses.

### Required dropdown

```html
<div data-validate-field>
  <label for="source">How did you hear about us?</label>
  <select id="source" name="source" data-validate aria-describedby="source-error">
    <option value="">Select an option</option>
    <option value="search">Search</option>
    <option value="social">Social media</option>
  </select>
  <p id="source-error" data-validate-error hidden></p>
</div>
```

Keep the placeholder option's value empty so it cannot pass validation.

### Required checkbox

```html
<div data-validate-field>
  <label>
    <input type="checkbox" name="consent" data-validate
      aria-describedby="consent-error">
    I agree to be contacted.
  </label>
  <p id="consent-error" data-validate-error hidden></p>
</div>
```

### Phone with a project-specific pattern

```html
<div data-validate-field>
  <label for="phone">Phone number</label>
  <input id="phone" name="phone" type="tel" inputmode="numeric"
    pattern="[0-9]{10}" maxlength="10" data-validate
    data-validate-invalid="Please enter 10 digits."
    aria-describedby="phone-error">
  <p id="phone-error" data-validate-error hidden></p>
</div>
```

This is an example of a fixed 10-digit rule; it is not suitable for every country. The standalone script does not automatically filter typed characters or change the rule based on country.

### Error styling example

```css
[data-validate-field].is-invalid input,
[data-validate-field].is-invalid select,
[data-validate-field].is-invalid textarea {
  border-color: #c54e45;
}

[data-validate-error] {
  color: #c54e45;
  font-size: 0.875rem;
}

[data-validate-error][hidden] {
  display: none;
}
```

Adapt the selectors to the site's classes and design system.

## Before sharing or publishing

1. Use the hosted script and stylesheet URLs in this guide, or host your own copies at stable public HTTPS URLs.
2. Test an empty submission and confirm that every required field shows its own message.
3. Test malformed email, a personal email in the business field, and any phone pattern your project uses.
4. Leave reCAPTCHA unchecked to check its error, then complete it and submit again.
5. Test a valid submission through the site's actual form handler and confirm it arrives at its destination.
6. Test keyboard navigation and narrow screens. If the form is inserted dynamically, call `window.EFFormValidation.scan()` after insertion.


## Searchable country, calling code, and phone — Webflow and Astro

This feature is included in `form-validation.js`. Load both the script and the dropdown stylesheet on the page, using public HTTPS URLs in Webflow:

```html
<link rel="stylesheet" href="https://cdn.jsdelivr.net/gh/JiyashED/everything-flow-form-validation@01322e08a649467d45d4eabe656dbbd2725c8154/form-validation.css">
<script src="https://cdn.jsdelivr.net/gh/JiyashED/everything-flow-form-validation@01322e08a649467d45d4eabe656dbbd2725c8154/form-validation.js" defer></script>
```

Inside a form marked `data-validate-form`, add the complete markup below. For Webflow, place it in an Embed element inside the Form Block's form. Replace the IDs if you have more than one form on the page, keeping each input's `aria-controls` matched to its listbox ID and each `aria-describedby` matched to its error ID. The `data-phone-options` attribute values must remain exactly as shown.

```html
<div data-validate-field>
  <label for="country">Country</label>
  <input id="country" name="country" type="text" autocomplete="off"
    placeholder="Select or search country" role="combobox"
    aria-autocomplete="list" aria-expanded="false" aria-controls="country-options"
    aria-describedby="country-error" data-validate data-phone-country>
  <div id="country-options" data-phone-options="country-options" role="listbox" hidden></div>
  <datalist data-phone-countries></datalist>
  <p id="country-error" data-validate-error hidden></p>
</div>

<div data-validate-field>
  <label for="country-code">Country code</label>
  <input id="country-code" name="country-code" type="text" autocomplete="off"
    placeholder="Select or search country code" role="combobox"
    aria-autocomplete="list" aria-expanded="false" aria-controls="code-options"
    aria-describedby="code-error" data-validate data-phone-code>
  <div id="code-options" data-phone-options="code-options" role="listbox" hidden></div>
  <datalist data-phone-codes></datalist>
  <input type="hidden" name="dial-code" data-dial-code>
  <p id="code-error" data-validate-error hidden></p>
</div>

<div data-validate-field>
  <label for="phone">Phone number</label>
  <input id="phone" name="phone" type="tel" inputmode="numeric"
    autocomplete="tel-national" maxlength="15" data-validate data-phone-number
    aria-describedby="phone-error">
  <p id="phone-error" data-validate-error hidden></p>
</div>
```

| Attribute | Where to add it | What it does |
| --- | --- | --- |
| `data-phone-country` | Country text input | Enables searchable country selection and synchronizes the matching calling code. |
| `data-phone-code` | Calling-code text input | Enables searching by country or calling code and synchronizes the country. |
| `data-phone-number` | National phone input | Allows digits and validates the number against the selected country's numbering rules. |
| `data-phone-countries` | Empty datalist | Holds the country options populated by the script. |
| `data-phone-codes` | Empty datalist | Holds the calling-code options populated by the script. |
| `data-phone-options="country-options"` | Country listbox | Receives the matching country options. |
| `data-phone-options="code-options"` | Calling-code listbox | Receives the matching country-code options. |
| `data-dial-code` | Hidden input | Stores the selected calling code, such as `+91`, for submission. |

The country and calling-code inputs contain human-readable selections. The hidden `dial-code` field contains only the calling code; the phone field contains the national number. All three are available to the form submission. A country selection is required for country-specific checks. The data and validation library are bundled into the script; no additional phone library needs to be installed on Webflow.

Use one country/phone group per form. If a form is inserted after page load, call `window.EFFormValidation.scan()` after inserting the full markup. Test on the published Webflow site, including typing a country name or calling code, selecting an option, entering an invalid number, and submitting a valid number.


## Optional error icon

To show an icon only when there is an error, add `data-validate-icon` to an icon element **inside the same `data-validate-field` wrapper** as the input. Add `hidden` so it starts invisible, and `aria-hidden="true"` if the icon is decorative. Put the icon beside the error message, not inside the `data-validate-error` element: the script replaces that element's text when it updates the error.

```html
<div data-validate-field>
  <label for="email-with-icon">Email address</label>
  <input id="email-with-icon" name="email" type="email" data-validate
    aria-describedby="email-with-icon-error">
  <div class="error-line">
    <span data-validate-icon hidden aria-hidden="true">⚠</span>
    <span id="email-with-icon-error" data-validate-error hidden></span>
  </div>
</div>
```

In Webflow, add the custom attribute `data-validate-icon` to an icon, SVG wrapper, or text element. Add `hidden` to the same element so it is hidden before validation runs. Style the parent error line as you like; you can also position an icon over the input by styling it within the field wrapper. The script shows the icon when the field is invalid and hides it when the error clears. Use an element for each field whose icon should appear.

For reCAPTCHA, place the icon inside the `data-validate-recaptcha` wrapper, beside its `data-validate-error` element. The same attribute works there.

```css
[data-validate-icon][hidden] { display: none; }
.error-line { display: flex; align-items: center; gap: 0.4rem; color: #c54e45; }
```
