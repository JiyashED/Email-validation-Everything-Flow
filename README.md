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
