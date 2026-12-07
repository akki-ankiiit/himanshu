# Kamdhenu Service Promise — React source

An editable React + Vite version of the redesigned page. Includes every section, the mobile menu, FAQs, site-visit dialog, local images and local fonts. No UI library, Tailwind configuration, API keys or backend required.

## Run locally

Use Node.js 22.12+ or a newer supported version.

```bash
npm install
npm run dev
```

Open the Local URL printed by Vite. Saved edits appear automatically.

## Where to edit

| Change                                                              | File                                             |
| ------------------------------------------------------------------- | ------------------------------------------------ |
| Section order and overall page                                      | `src/App.jsx`                                    |
| Contact details, navigation, team roles, project steps and FAQ text | `src/data/site.js`                               |
| Hero headline, introductory copy and image                          | `src/components/Hero.jsx`                        |
| Training and evaluation content                                     | `src/components/Services.jsx`                    |
| Relationship manager section                                        | `src/components/Relationship.jsx`                |
| Delivery and lab content                                            | `src/components/DeliveryLab.jsx`                 |
| Contact section                                                     | `src/components/Contact.jsx`                     |
| Visit form fields and interaction                                   | `src/components/VisitDialog.jsx`                 |
| Email subject, recipient and message                                | `src/lib/visitRequest.js` and `src/data/site.js` |
| Colors, spacing, typography and mobile layout                       | `src/styles.css`                                 |
| Logo, hero photo and fonts                                          | `src/assets/`                                    |
| Browser title and search description                                | `index.html`                                     |

The `:root` block at the start of `src/styles.css` contains the shared palette. Media queries near the end control tablet and phone layouts. The `Icon` and `CheckList` components are shared across sections.

## Build for hosting

```bash
npm run build
npm run preview
```

Upload the contents of `dist/` to a static host. `base: './'` in `vite.config.js` also supports hosting under a subdirectory. Run `npm run format` to format source files after editing.

This is a source-code export for your edits. It does not automatically update the previously published public preview.

## Site-visit requests

The form opens an email draft addressed to the support team. Visitors must send that email from their email app. It does not create a booking or save personal information to a server. To use a form API instead, replace the `submitRequest` handler in `VisitDialog.jsx`.

## Assets and design credits

Logo comes from the supplied Kamdhenu PDF. Photographs in `src/assets/photos/` are free Pexels stock images used as placeholders. Replace them with Kamdhenu's own site photos, keeping the same file names. Headings use Libre Baskerville, bundled locally under the SIL Open Font License. Body text uses TWK Lausanne, a licensed font that must be added separately; until it is, the page falls back to Helvetica Neue.

The design process used [Unslop by Damir Sokolovsky (@heydamir)](https://heydamir.design/unslop), licensed under [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/), and Emil Kowalski’s design-engineering principles.
