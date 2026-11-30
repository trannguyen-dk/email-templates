# email-templates

DK Bank transactional email templates, built with
[React Email](https://react.email). Each template renders to a static HTML file
in `out/` for the sending service to use.

Shared shell (font, logo, status icon, footer with Help/Privacy links) lives in
`components/layout.tsx` (split into `email-header` / `email-body` / `email-footer`
over `email-base`), the brand pill CTA in `components/cta-button.tsx`; templates only
supply the body copy.

Adding a template? Start with [ADDING-A-TEMPLATE.md](ADDING-A-TEMPLATE.md) for
the workflow, and [CONVENTIONS.md](CONVENTIONS.md) for the typography, asset and
content rules these templates follow.

## Commands

```sh
pnpm dev      # live preview at http://localhost:3030
pnpm export   # renders every template to out/<name>.html
```

`export` copies `static/` next to the HTML so `out/*.html` opens locally with
images. The DK logo and the status icons are absolute URLs
on the `notification-email-s3` bucket. Only the button arrow
(`static/arrow-right.png`, a 2x PNG rasterised from the Figma vector) is
local, referenced as `static/arrow-right.png` relative to each output. `export`
copies `static/` next to every HTML file, so previews resolve it. To send these,
host the arrow and update the `src` in `components/cta-button.tsx`.

## Subjects

The subject line is set by the sender, not the HTML. Each template's docblock
carries its subject; the Bhutan corporate onboarding set, from the DK.Notif
section "Notif - Bhutan Corp onboarding" (`3209-4290`):

| Template                                            | Subject                                                                 | Figma node  |
| --------------------------------------------------- | ----------------------------------------------------------------------- | ----------- |
| `onboarding/bhutan/company-profile-resubmission`    | Action Required: Resubmit the Company Profile - DK Bank Application     | `3209-4298` |
| `onboarding/bhutan/document-resubmission`           | Action Required: Documents Needed - DK Bank Application                 | `3209-5231` |
| `onboarding/bhutan/related-party-info-resubmission` | Action Required: Related Party Information Update - DK Bank Application | `3209-5327` |
| `onboarding/bhutan/related-party-idv-submission`    | Please Verify Your Profile - DK Bank                                    | `3209-5418` |
| `onboarding/bhutan/related-party-idv-resubmission`  | Action Required: Re-verify Your Profile – DK Bank Application           | `3209-5596` |

The last subject uses an en dash (`–`) where the others use a hyphen; it is
copied verbatim from the frame.

The Digital assets notification set, from Phoenix › Full Crypto Build ›
"7 · Notifications" › Lane · Email (`3936-433985`). Every email repeats its
bell item's words; subjects are verbatim from the frames:

| Template | Subject | Figma node |
| --- | --- | --- |
| `digital-assets/needs-your-approval` | Own wallet transfer needs your approval - {Task ID} | `3917-147630` |
| `digital-assets/approved` | Own wallet transfer approved - {Reference ID} | `3919-103438` |
| `digital-assets/rejected` | Buy rejected - {Reference ID} | `3919-103624` |
| `digital-assets/cancelled` | Transfer cancelled - {Reference ID} | `3919-103810` |
| `digital-assets/completed` | Sell completed - {Reference ID} | `3919-103987` |
| `digital-assets/failed-balance-too-low` | Buy failed - {Reference ID} | `3919-104164` |
| `digital-assets/failed-compliance` | Buy failed - {Reference ID} | `3919-104341` |
| `digital-assets/failed-not-sent` | Own wallet transfer failed - {Reference ID} | `3919-104518` |
| `digital-assets/failed-cannot-receive` | Transfer failed - {Reference ID} | `3919-104704` |
| `digital-assets/cancel-needs-approval` | Own wallet transfer cancel needs your approval - {Task ID} | `3919-104881` |
| `digital-assets/cancelled-after-approval` | Own wallet transfer cancelled - {Reference ID} | `3919-105067` |
| `digital-assets/cancel-rejected` | Own wallet transfer cancel rejected - {Reference ID} | `3919-105253` |
| `digital-assets/deposit-completed` | Deposit completed - {Reference ID} | `3919-105439` |
| `digital-assets/deposit-on-hold-wallet` | Deposit on hold - {Reference ID} | `3919-105616` |
| `digital-assets/deposit-on-hold-token` | Deposit on hold - {Reference ID} | `3919-105793` |
| `digital-assets/deposit-returned-to-sender` | Deposit returned - {Reference ID} | `3919-105970` |
| `digital-assets/deposit-returned-token` | Deposit returned - {Reference ID} | `3919-106147` |
| `digital-assets/transfer-received` | Transfer received - {Reference ID} | `3919-106324` |
| `digital-assets/deposit-address-changed` | Deposit address changed - {Network} | `4152-69340` |

## Placeholders

Every variable value is an optional prop with a placeholder-token default, so a
rendered file doubles as a string template. Tokens follow the surrounding frame:
Title Case in prose (`{Company Name}`, `{User’s Name}`), snake_case inside the
transaction card (`{account_name}`, `{reference_id}`). See the props interface at
the top of each template for the full list.
