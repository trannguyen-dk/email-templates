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
"7 · Notifications" (`3936-425598`), email frames 7.2–7.24. Subjects are
verbatim from each frame's subject line:

| Template | Subject | Figma node |
| --- | --- | --- |
| `digital-assets/needs-your-approval` | Action Required: Withdrawal Request Pending Your Approval | `3917-147630` |
| `digital-assets/completed` | Sell Order Completed | `3919-103987` |
| `digital-assets/failed-balance-too-low` | Buy Order Could Not Be Completed | `3919-104164` |
| `digital-assets/failed-compliance` | Buy Order Could Not Be Completed | `3919-104341` |
| `digital-assets/failed-not-sent` | Withdrawal Could Not Be Completed | `3919-104518` |
| `digital-assets/failed-cannot-receive` | Transfer Could Not Be Completed | `3919-104704` |
| `digital-assets/cancel-needs-approval` | Action Required: Withdrawal Cancel Request Pending Your Approval | `3919-104881` |
| `digital-assets/deposit-completed` | Digital Asset Deposit Credited | `3919-105439` |
| `digital-assets/deposit-on-hold-wallet` | Digital Asset Deposit Under Review | `3919-105616` |
| `digital-assets/deposit-on-hold-token` | Digital Asset Deposit Under Review | `3919-105793` |
| `digital-assets/deposit-returned-to-sender` | Digital Asset Deposit Returned | `3919-105970` |
| `digital-assets/deposit-returned-token` | Digital Asset Deposit Returned | `3919-106147` |
| `digital-assets/transfer-received` | Digital Assets Received | `3919-106324` |
| `digital-assets/deposit-address-changed` | Deposit address changed - {Network} | `4152-69340` |
| `digital-assets/own-wallet-transfer-created` | Withdrawal Request Created | `5264-42094` |
| `digital-assets/dk-client-transfer-created` | Transfer Request Created | `5264-42239` |
| `digital-assets/wallet-needs-your-approval` | Action Required: Wallet Request Pending Your Approval | `5038-253715` |
| `digital-assets/wallet-approved` | Wallet Approved | `5038-253866` |
| `digital-assets/wallet-rejected` | Wallet Request Not Approved | `5038-254011` |
| `digital-assets/wallet-not-approved` | Wallet Could Not Be Approved | `5038-254156` |
| `digital-assets/verify-your-wallet` | Action Required: Verify Your Digital Asset Wallet in CIB | `5099-41801` |
| `digital-assets/more-information-needed` | Action Required: Additional Information Needed | `5099-41919` |
| `digital-assets/wallet-request-created` | Wallet Request Created | `5099-42037` |

## Placeholders

Every variable value is an optional prop with a placeholder-token default, so a
rendered file doubles as a string template. Tokens follow the surrounding frame:
Title Case in prose (`{Company Name}`, `{User’s Name}`), snake_case inside the
transaction card (`{account_name}`, `{reference_id}`). See the props interface at
the top of each template for the full list.
