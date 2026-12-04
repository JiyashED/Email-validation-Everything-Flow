# Attribute-based form validation

Live example: https://email-validation-everything-flow.vercel.app/

Hosted script: https://cdn.jsdelivr.net/gh/JiyashED/everything-flow-form-validation@01322e08a649467d45d4eabe656dbbd2725c8154/form-validation.js

Hosted styles: https://cdn.jsdelivr.net/gh/JiyashED/everything-flow-form-validation@01322e08a649467d45d4eabe656dbbd2725c8154/form-validation.css

The example at `/` uses the standalone `public/form-validation.js` script. Copy that file to your site and load it once with `<script src="/form-validation.js" defer></script>`. On Webflow, host the file at a public HTTPS URL and add the script tag before `</body>` in site or page custom code.

Add `data-validate-form` to each form. Add `data-validate` to each required input, select, textarea, or consent checkbox. Wrap each control in an element with `data-validate-field` and add a child with `data-validate-error` for its message. Give the message an ID and reference it with `aria-describedby` on the control. The script adds `is-invalid` to the wrapper and `aria-invalid` to the control. Style these states in your project. Use `data-validate-required` and `data-validate-invalid` on a control to customize messages. Native constraints such as `pattern`, `min`, `max`, and input types are also checked; email and phone have default format checks. Use `data-validate="business-email"` on an email input to reject a list of common personal email providers; the standard `data-validate` accepts any valid email address. This list is a convenience check, not a guarantee that a domain belongs to a business. Fields without `data-validate` are ignored. For dynamically inserted forms call `window.EFFormValidation.scan()`.

For reCAPTCHA v2 checkbox, load Google's reCAPTCHA script and put its widget and an error element inside a wrapper with `data-validate-recaptcha`. The attribute value customizes the error message. The script checks for a nonempty `g-recaptcha-response` within that wrapper and blocks submission when it is missing. The example uses Google's public test key; replace it with your own site key for production. Your server or form provider must verify the token with Google: a browser-side check alone cannot establish that the response is genuine. Ensure the widget is inside the form and the marked wrapper. The demo only shows a success message; it does not send data.

```html
<form data-validate-form>
  <div data-validate-field>
    <label for="email">Email</label>
    <input id="email" name="email" type="email" data-validate aria-describedby="email-error">
    <p id="email-error" data-validate-error hidden></p>
  </div>
  <div data-validate-recaptcha="Please complete the reCAPTCHA.">
    <div class="g-recaptcha" data-sitekey="YOUR_SITE_KEY"></div>
    <p data-validate-error hidden></p>
  </div>
  <button type="submit">Submit</button>
</form>
<script src="https://www.google.com/recaptcha/api.js" async defer></script>
<script src="/form-validation.js" defer></script>
```

The validator prevents invalid submissions and leaves valid submissions to the form's existing handler. It supports independent forms on the same page. To clear a reCAPTCHA error immediately after verification, configure your widget's `data-callback` to call `window.EFFormValidation.validateCaptcha(wrapper)` for its wrapper; the next submit also rechecks it.

For searchable country and calling-code dropdowns with country-specific phone validation, see the complete Webflow and Astro markup and attributes in `FORM-VALIDATION-NOTION.md`. Load `public/form-validation.css` along with the bundled script.
