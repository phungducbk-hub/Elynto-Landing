// Verbatim copy of privacy.en.md from the CEO's LEGAL-PAGES content folder (14/12/2026; the §8 `ely_intent`
// bullet added 16/12/2026). Do not edit the words here:
// replace the whole text when the source file changes. Placeholders ({{...}}) are filled from ./values.ts.
export const privacy_en = `---
title: Privacy Policy
slug: /en/privacy
updated: {{EFFECTIVE_DATE}}
---

# Privacy Policy

**Last updated:** {{EFFECTIVE_DATE}}

This policy explains what personal data Elynto collects, why, who we share it with, how long we keep it and what rights you have. It applies to elynto.io and the Elynto app (the "Service").

## 1. Who we are

The data controller is **{{LEGAL_NAME}}**, an individual business operating under the brand **Elynto**, {{ADDRESS}}.
Privacy contact: **support@elynto.io** (subject "Privacy") · {{PHONE}}.

Inside a workspace, the **workspace owner** decides what content the team puts into the Service. For that content we process data on the owner's behalf and on their instructions.

We comply with Vietnam's Law on Personal Data Protection (Law No. 91/2025/QH15) and its guiding decree, and, for users elsewhere, with the data protection laws that apply to them.

## 2. Data we collect, why, and on what basis

| Data | Examples | Why we use it | Legal basis |
| --- | --- | --- | --- |
| Account | name, e-mail, profile picture, sign-in records | to create your account and keep it secure | contract |
| Workspace content | work items, projects, comments, chat messages, meeting notes, files you upload | to provide the Service | contract |
| Calls and meetings | live audio and video, participant list, times and duration | to run calls and count meeting minutes | contract |
| AI requests | the text or voice you send to an AI feature and the result | to answer your request | contract |
| Billing | plan, seats, invoices, payment status; for USD orders, the data Paddle needs | to charge, issue receipts and keep accounting records | contract, legal obligation |
| Usage and technical data | pages used, feature usage, device and browser type, error logs, IP address in security logs | to keep the Service working and secure, and to improve it | legitimate interest |
| Marketing source | the campaign tags (\`utm_*\`) of the link you arrived from and the referring website's domain | to know which channels bring new customers | legitimate interest |
| Support | messages you send us | to help you | contract, legitimate interest |

We do not sell personal data. **We do not use your content to train AI models.** We do not collect sensitive personal data on purpose; please do not put it into the Service unless you need to.

## 3. Who we share data with

We share data only with service providers who help us run the Service, under contracts that require them to protect it, and only as needed:

| Provider | What it does for us | Where data is processed |
| --- | --- | --- |
| Vercel | hosts the website and app | Singapore and the United States |
| Supabase | database | Singapore |
| Clerk | sign-in and account security | United States |
| Cloudflare (R2) | file storage | Asia-Pacific |
| LiveKit | real-time audio and video for calls and meetings | Asia-Pacific |
| DeepSeek | AI text features (commands, summaries, planning) | China |
| OpenAI | speech-to-text for voice commands | United States |
| Microsoft (Office Web Viewer) | shows previews of Word, Excel and PowerPoint files you open; Microsoft fetches the file through a short-lived link and may keep a temporary copy | global |
| Resend | sends service e-mails | Japan |
| Zoho Mail | our support mailbox | {{ZOHO_REGION}} |
| payOS | VND payments by bank transfer | Vietnam |
| Paddle | reseller and Merchant of Record for USD orders | United Kingdom and other countries |

We may also share data with professional advisers, and with authorities when the law requires it.

## 4. International transfers

Some providers above process data outside Vietnam. When data leaves Vietnam, we do so under the conditions of Vietnamese law and with providers that apply appropriate security measures. Where the law requires it, we prepare and keep the required transfer impact assessment.

## 5. How long we keep data

- **Your account:** while it is active, and deleted when you ask us to delete it, unless we must keep some records by law.
- **Workspaces that never paid (trial ended):** files are deleted **90 days** after the workspace becomes read-only, and the whole workspace **12 months** after it becomes read-only.
- **Workspaces that paid before:** files are deleted **12 months** after the workspace becomes read-only, and the whole workspace **24 months** after it becomes read-only.
- We e-mail the owner before any of these deletions.
- **A workspace deleted by its owner** can be restored for **30 days**; after that its content is permanently deleted.
- **Payment and accounting records** are kept for the period required by Vietnamese accounting and tax law, without workspace content. In these records, member names are removed when the workspace is deleted, except the buyer details an invoice or receipt must show.
- Security and error logs are kept for a short period, normally no longer than 12 months.

## 6. Your rights

Subject to the law, you can:
- know how your data is processed and get a copy of it (a workspace owner can export the workspace's data in JSON and CSV at any time);
- correct inaccurate data;
- ask us to delete your data;
- withdraw your consent where processing is based on consent, and object to or ask us to restrict processing;
- complain to the competent authority.

To use a right, write to support@elynto.io. We may need to verify your identity. We reply within the time the law requires. If your data is in a workspace managed by someone else, we may refer your request to the workspace owner.

## 7. Security

We protect data with encryption in transit (HTTPS), encrypted storage at our providers, private file storage with short-lived links, access controls, workspace isolation and security logging. No system is perfectly secure; if a breach affects your data, we will notify you and the authorities as the law requires.

## 8. Cookies

We use only the cookies we need:
- **Sign-in cookies** (from Clerk), to keep you signed in. They are necessary for the Service.
- **A first-party campaign cookie** (\`ely_attr\`, 30 days), which remembers the campaign tags of the link you arrived from. It holds no name, e-mail or click identifier.
- **A first-party plan-choice cookie** (\`ely_intent\`, up to 24 hours), which remembers the plan, billing interval and currency you picked on the Pricing page, so the app opens with that choice when you create a workspace. It holds no name, e-mail or payment details and is deleted as soon as it is used.
- {{LANDING_COOKIES}}

You can delete cookies in your browser at any time; the Service will then ask you to sign in again.

## 9. Children

The Service is for people aged 18 and over. We do not knowingly collect data from children.

## 10. Changes

We may update this policy. If a change is material, we will tell you by e-mail or in the app before it takes effect. The date at the top shows the latest version.

## 11. Contact

{{LEGAL_NAME}} (Elynto) · {{ADDRESS}} · support@elynto.io · {{PHONE}}
`;
