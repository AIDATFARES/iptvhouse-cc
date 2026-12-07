import { site, facts } from '@/config/site';

/**
 * Legal pages: drafts that describe how this website really works (no customer
 * accounts, no tracking cookies, no payments on the site; the forms only
 * prepare a WhatsApp message). Square-bracket placeholders mark details the
 * operator still has to add. Have a lawyer review them; while `legalReviewed`
 * is false each page shows a "draft" notice.
 */
export const legalReviewed = false;
export const legalUpdated = '2026-12-07';

const domain = site.url.replace('https://', '');
const operator = site.legalName ? `${site.legalName} (“IPTVHouse”, “we”, “us”)` : 'IPTVHouse (“we”, “us”)';
const emailLine = site.contact.email ? ` or by email at ${site.contact.email}` : '';
const placeholder = (what) => `[${what} — to be provided by the operator]`;

export const legalPages = {
  terms: {
    path: '/terms-of-service/',
    title: 'Terms of Service',
    seoTitle: 'IPTVHouse | Terms of Service: Orders, Screens & Fair Use',
    metaDescription: 'IPTVHouse terms of service for the best IPTV subscription, in plain English: orders, activation, screen limits, household use, refunds and 24/7 support.',
    description: 'The rules that apply when you browse this website or subscribe to an IPTVHouse plan.',
    sections: [
      { h: '1. Who these terms cover', p: [`These terms apply to everyone who visits ${domain} and to every subscription provided by ${operator}. By placing an order you agree to them.`, `Operator: ${site.legalName || placeholder('Registered business name and address')}.`] },
      { h: '2. The service', p: ['IPTVHouse gives you access to an internet television service. After your order is confirmed we send login details, which you type into a compatible player app made by someone else. We do not make, sell or control those apps.', 'Channels and on-demand titles change from time to time. If one channel matters a lot to you, ask [the team](/contact/) before you pay, or request a [free trial](/free-trial/).'] },
      { h: '3. Orders and payment', p: ['You order by sending us a message on WhatsApp, either directly or through the [pricing page](/pricing/) and the [order form](/order/), which only prepare that message. No payment is taken on this website.', facts.paymentMethods.length ? `Accepted payment methods: ${facts.paymentMethods.join(', ')}.` : 'The team explains the available payment methods in the chat when you order.'] },
      { h: '4. Screens and household use', p: ['Each plan lets a fixed number of screens play at the same time. You may install the player on more devices, but only that number can stream together.', 'Your login is meant for your own household. Passing it to people outside your home, reselling it or posting it online is not allowed, and a line used that way may be suspended. Reselling is possible only through the official [reseller program](/reseller/).'] },
      { h: '5. Acceptable use', p: ['You agree not to use the service for anything unlawful, not to disrupt it, not to record or redistribute streams and not to bypass technical limits.'] },
      { h: '6. Refunds', p: ['Refund requests are handled under the [Refund Policy](/refund-policy/).'] },
      { h: '7. Availability', p: ['We work to keep the service running smoothly, but what you experience also depends on things outside our control, such as your internet line, your device and third-party apps. We cannot guarantee uninterrupted access.'] },
      { h: '8. Copyright', p: ['We respect the rights of content owners. The [DMCA & Copyright Policy](/dmca/) explains how to raise a concern.'] },
      { h: '9. Liability', p: ['To the extent the law allows, IPTVHouse is not responsible for indirect or consequential losses connected with the service. Nothing in these terms reduces your legal rights as a consumer.'] },
      { h: '10. Changes to these terms', p: ['We may update these terms from time to time. The date at the top of the page shows the current version.'] },
      { h: '11. Governing law', p: [facts.jurisdiction ? `These terms are governed by the laws of ${facts.jurisdiction}.` : `Governing law: ${placeholder('Jurisdiction')}.`] },
      { h: '12. Contact', p: [`Questions about these terms? Reach us on [WhatsApp](/contact/)${emailLine}.`] },
    ],
  },

  privacy: {
    path: '/privacy-policy/',
    title: 'Privacy Policy',
    seoTitle: 'IPTVHouse | Privacy Policy: What We Keep and Why',
    metaDescription: 'IPTVHouse privacy policy: no user accounts, 0 tracking cookies, forms that only open WhatsApp, the few subscription details we keep and how to use your data rights.',
    description: 'What this website and the IPTVHouse team collect, why, and what choices you have.',
    sections: [
      { h: '1. Who is responsible', p: [`This policy explains how ${operator} handles personal data when you visit ${domain} or contact us. Operator: ${site.legalName || placeholder('Registered business name and address')}.`] },
      { h: '2. What this website collects', p: ['The site has no customer accounts and does not save what you type into forms. The [free trial](/free-trial/), [contact](/contact/) and [order](/order/) forms work inside your browser and open WhatsApp with a ready-written message. Nothing leaves your device until you press send in WhatsApp.', 'Our hosting provider may process routine technical data, such as IP address, browser type and the pages requested, in order to deliver the site securely.'] },
      { h: '3. Cookies and browser storage', p: ['We do not use advertising or analytics cookies. The site stores one session flag in your browser so that the WhatsApp tip stays closed after you dismiss it. If this changes we will update the policy and ask for consent where required.'] },
      { h: '4. WhatsApp conversations', p: ['When you message us on WhatsApp we can see your phone number, profile name and the messages, and we use them to answer you, process your order and give support. WhatsApp is operated by WhatsApp LLC / Meta, and its own privacy policy covers how messages are handled.'] },
      { h: '5. Subscription records', p: ['To run your subscription we keep only what is needed: your contact number, your plan, its start and end dates and, for MAG boxes, the MAC address of the device.'] },
      { h: '6. How long we keep data', p: ['Subscription and support records are kept only for as long as they are needed to run the service and meet legal obligations, and are then deleted.'] },
      { h: '7. Sharing', p: ['We never sell personal data. We share it only with providers who help us run the service, or when the law requires it.'] },
      { h: '8. Your rights', p: [`To see, correct or delete your data, contact us on [WhatsApp](/contact/)${emailLine}. Depending on where you live, local law may give you further rights.`] },
      { h: '9. Changes', p: ['We may revise this policy. The “last updated” date at the top shows the current version.'] },
    ],
  },

  refund: {
    path: '/refund-policy/',
    title: 'Refund Policy',
    seoTitle: 'IPTVHouse | Refund Policy: 5-Day Technical Guarantee',
    metaDescription: 'IPTVHouse refund policy: report a technical fault within 5 days of purchase and, if support cannot fix it, request a refund. The steps and conditions in full.',
    description: 'When an IPTVHouse subscription qualifies for a refund and how to request one.',
    sections: [
      { h: '1. Before you order', p: ['Read the [setup guide](/installation/) for your device and ask the team about compatibility or specific channels before paying. A [free trial](/free-trial/) is available on request and avoids most surprises.'] },
      { h: `2. ${facts.refundWindowDays ? `The ${facts.refundWindowDays}-day window` : 'Resolution period'}`, p: [facts.refundWindowDays ? `If a technical fault stops you from using the service after activation, tell the team within ${facts.refundWindowDays} days of purchase. If it cannot be fixed within that time, you may ask for a refund.` : 'The team confirms the refund period in writing when you order.', 'To request a refund, message us on [WhatsApp](/contact/) with your order details and a short description of the fault.'] },
      { h: '3. When a refund does not apply', p: ['Refunds cover faults on our side that support cannot solve. They normally do not apply when the cause is a connection slower than recommended, a device that cannot run a suitable player, or a change of mind after the service worked as described.'] },
      { h: '4. Let us help first', p: ['Most problems, such as [login errors](/support/troubleshooting/#login-error), choosing a player or [buffering](/blog/fix-iptv-buffering/), are quickly solved. Please let the team help before a refund is processed.'] },
      { h: '5. How the money comes back', p: ['Approved refunds are returned through the original payment method where possible. The time it takes depends on that method.'] },
      { h: '6. Your statutory rights', p: ['This policy does not affect any rights you have under consumer protection law.'] },
    ],
  },

  dmca: {
    path: '/dmca/',
    title: 'DMCA & Copyright Policy',
    seoTitle: 'IPTVHouse | DMCA & Copyright Policy: Notices & Counter-Notices',
    metaDescription: 'IPTVHouse DMCA and copyright policy: how rights holders send a notice, the 6 items it must include, how counter-notices work and how repeat infringement is handled.',
    description: 'How rights holders can report a copyright concern to IPTVHouse and how counter-notices are handled.',
    sections: [
      { h: '1. Our approach', p: ['IPTVHouse respects the rights of content owners and expects its customers to do the same. We review every copyright notice we receive and act on valid ones, which may include removing or disabling access to the material concerned.'] },
      { h: '2. Sending a notice', p: [`Send notices to us on [WhatsApp](/contact/)${emailLine}. Designated agent and postal address: ${placeholder('Copyright agent name and address')}. Please include:`], list: ['A physical or electronic signature of the rights holder or of a person authorised to act on their behalf', 'The copyrighted work you believe has been infringed', 'The material or channel in question, described clearly enough for us to locate it', 'Your full name, postal address, telephone number and email address', 'A statement in good faith that the use is not authorised by the rights holder, its agent or the law', 'A statement, under penalty of perjury, that the notice is accurate and that you are authorised to act for the rights holder'] },
      { h: '3. Counter-notices', p: ['If you think material was removed by mistake, you can send a counter-notice with your contact details, a description of the material, a statement under penalty of perjury that it was removed in error, and your consent to the jurisdiction of the relevant court.'] },
      { h: '4. Repeat infringement', p: ['We may suspend or close the subscriptions of users who infringe copyright more than once.'] },
      { h: '5. Trademarks', p: ['Names of devices, apps and channels on this website belong to their owners and are used only to describe [compatibility](/devices/). Mentioning them does not suggest any endorsement.'] },
    ],
  },
};
