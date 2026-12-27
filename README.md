# Inflow Forms examples

Pick the example closest to your site. If you already have a form, keep its markup and styles. Change the destination where the browser sends the fields.

| Project | File | What happens on submit |
| --- | --- | --- |
| Static HTML | [contact.html](contact.html) | The browser posts the form directly. |
| React or Vite | [ContactForm.jsx](ContactForm.jsx) | The form stays on the page and keeps the draft if the request fails. |
| Next.js App Router | [page.jsx](page.jsx) | A server component renders a native form without a separate API route. |

## Try a fictional inquiry

1. [Create an Inflow account](https://forms.inflowforms.com/signup) and verify your own email. Early access is for one test site. Keep live client forms on their current service.
2. Create a form for your test site and verify the recipient. Replace the entire `https://forms.example/f/FORM_ID` placeholder in your chosen example with the public form URL. Keep private tokens out of browser code.
3. Serve the HTML page on the approved site, render `<ContactForm />` in React, or put the Next.js example in an unused route such as `app/contact-test/page.jsx`.
4. Send a fictional message from that site. Look for it in Inflow and check the notification in your mailbox separately. A saved message alone cannot confirm inbox delivery.

## Using a coding agent

Follow the [MCP setup guide](https://inflowforms.com/docs/ai/), approve the connection in your browser, then ask your agent to adapt the existing form. Review the change before you publish it.

> Connect this test form to Inflow Forms. Keep the design, validation and named fields. Use my verified address. Ask before sending a fictional test and show me the saved status and notification result separately.

[Agent reference](https://inflowforms.com/ai/) · [Form generator](https://inflowforms.com/html-contact-form/)
