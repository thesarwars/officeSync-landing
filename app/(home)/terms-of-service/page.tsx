import type { Metadata } from "next";
import Link from "next/link";

import LegalPage, { type LegalSection } from "@/components/legal/LegalPage";
import {
  APP_DOMAIN,
  EFFECTIVE_DATE,
  ENTITY_DEFINED_TERMS,
  GOVERNING_JURISDICTION,
  LEGAL_CONTACT_EMAIL,
  LEGAL_ENTITY,
  LEGAL_ENTITY_SHORT,
  PRODUCT_NAME,
  REGISTERED_ADDRESS,
  UPDATED_DATE,
} from "@/lib/legal";
import { pageMetadata } from "@/lib/metadata";

export const metadata: Metadata = pageMetadata({
  title: "Terms of Service",
  description:
    "The agreement between you and OfficeSyncPro: accounts, plans and billing, acceptable use, who owns what, and how either side can end it.",
  path: "/terms-of-service",
});

const mailto = `mailto:${LEGAL_CONTACT_EMAIL}`;

const SECTIONS: LegalSection[] = [
  {
    id: "agreement",
    heading: "Agreement to these terms",
    body: (
      <>
        <p>
          These Terms of Service (the “Terms”) are a binding agreement between{" "}
          {LEGAL_ENTITY} {ENTITY_DEFINED_TERMS} and the person or organisation using{" "}
          {PRODUCT_NAME} (“you”). By creating a workspace, signing in, or using the
          Service in any way, you accept them.
        </p>
        <p>
          If you accept these Terms on behalf of a company, you confirm you are
          authorised to bind it, and “you” means that company. If you do not agree,
          do not use the Service.
        </p>
        <p>
          Our <Link href="/privacy-policy">Privacy Policy</Link> and{" "}
          <Link href="/cookie-policy">Cookie Policy</Link> form part of this
          agreement.
        </p>
      </>
    ),
  },
  {
    id: "definitions",
    heading: "Definitions",
    body: (
      <ul>
        <li>
          <strong>Service</strong> — {PRODUCT_NAME}, at {APP_DOMAIN}, together with its
          websites, APIs and supporting software.
        </li>
        <li>
          <strong>Workspace</strong> — the tenant that holds your projects, tasks, files
          and members. Every account belongs to at least one.
        </li>
        <li>
          <strong>Owner</strong> — the person who created a workspace, or to whom
          ownership has been transferred. Only an Owner can buy, change or cancel a
          paid plan.
        </li>
        <li>
          <strong>Member</strong> — anyone with a seat in a workspace: owner, admin,
          manager or member.
        </li>
        <li>
          <strong>Guest</strong> — an external collaborator invited to specific projects,
          with restricted access.
        </li>
        <li>
          <strong>Customer Data</strong> — everything you or your Members put into the
          Service, or that the Service reaches on your behalf through your Microsoft
          365 connection.
        </li>
      </ul>
    ),
  },
  {
    id: "accounts",
    heading: "Accounts and eligibility",
    body: (
      <>
        <p>
          You need a Microsoft work or school account to use {PRODUCT_NAME}. We do not
          issue passwords — sign-in is delegated to Microsoft, so your organisation’s
          own security policy, including multi-factor authentication, applies.
        </p>
        <ul>
          <li>You must be at least 18 years old and able to enter a contract.</li>
          <li>
            You are responsible for everything that happens under your account and for
            the conduct of the Members and Guests you invite.
          </li>
          <li>
            Keep your contact details accurate — billing and security notices go to the
            email on the account.
          </li>
          <li>
            Tell us promptly at <a href={mailto}>{LEGAL_CONTACT_EMAIL}</a> if you
            believe your account has been compromised.
          </li>
        </ul>
      </>
    ),
  },
  {
    id: "plans",
    heading: "Plans, limits and the Free plan",
    body: (
      <>
        <p>
          {PRODUCT_NAME} is sold in tiers — Free, Pro, Business and a negotiated
          Enterprise plan. Each tier sets limits on members, projects, tasks, storage,
          guest access and how much history is retained. The current prices and limits
          are the ones shown on our{" "}
          <Link href="/#pricing">pricing page</Link> and in Settings → Billing; we
          deliberately do not restate them here, so that the two can never disagree.
        </p>
        <p>
          <strong>The Free plan is free indefinitely.</strong> It needs no payment card,
          and it does not expire into a paid plan. There is no separate time-limited
          trial: a new workspace starts on Free and stays there until an Owner chooses
          to subscribe.
        </p>
        <p>
          If you exceed a limit, the Service will stop you creating more of whatever
          you have run out of, and will prompt you to upgrade. We do not delete
          Customer Data for exceeding a limit.
        </p>
      </>
    ),
  },
  {
    id: "billing",
    heading: "Fees, billing and renewal",
    body: (
      <>
        <ul>
          <li>
            <strong>Payment processor.</strong> Paid plans are bought and managed through
            Stripe. Entering payment details also puts you under Stripe’s own terms.
            Card numbers are handled by Stripe and never reach our servers.
          </li>
          <li>
            <strong>When you are charged.</strong> Subscribing charges the first period
            immediately. Monthly plans renew every month and yearly plans every year,
            on the same date, until cancelled.
          </li>
          <li>
            <strong>Automatic renewal.</strong> Subscriptions renew automatically at the
            then-current price. Cancel before the renewal date to avoid the next
            charge.
          </li>
          <li>
            <strong>Taxes.</strong> Prices exclude VAT, sales tax and any other
            applicable tax, which is added where required.
          </li>
          <li>
            <strong>Failed payments.</strong> If a charge fails, we and Stripe will retry
            and notify the Owner. If it remains unpaid, the workspace may be suspended
            and then moved to the Free plan’s limits. Customer Data is not deleted for
            non-payment.
          </li>
          <li>
            <strong>Price changes.</strong> We may change prices with at least 30 days’
            notice by email. The new price applies from your next renewal, and you can
            cancel before then.
          </li>
        </ul>
      </>
    ),
  },
  {
    id: "cancellation",
    heading: "Cancellation, downgrade and refunds",
    body: (
      <>
        <p>
          An Owner can cancel or change a plan at any time from Settings → Billing,
          which opens the Stripe billing portal. Cancellation takes effect at the end
          of the period you have already paid for — you keep paid features until then.
        </p>
        <ul>
          <li>
            <strong>No pro-rated refunds.</strong> Fees already paid are non-refundable
            except where the law requires otherwise, or where we have agreed in
            writing.
          </li>
          <li>
            <strong>Your data survives a downgrade.</strong> The workspace returns to the
            Free plan’s limits and your content remains. Where existing content
            exceeds a Free limit, it stays readable, but you will not be able to add
            more until you are back under the limit or you resubscribe.
          </li>
          <li>
            <strong>Deleting a workspace is different.</strong> Deletion is permanent and
            removes Customer Data as described in the{" "}
            <Link href="/privacy-policy">Privacy Policy</Link>. Export anything you
            need first.
          </li>
        </ul>
      </>
    ),
  },
  {
    id: "acceptable-use",
    heading: "Acceptable use",
    body: (
      <>
        <p>You agree not to, and not to permit anyone else to:</p>
        <ul>
          <li>
            Break the law, infringe anyone’s rights, or use the Service to send spam,
            phishing or malware.
          </li>
          <li>
            Upload material you have no right to upload, or Customer Data you are not
            permitted to process.
          </li>
          <li>
            Attempt to access another customer’s workspace or data, probe or breach our
            security, or bypass usage limits or rate limits.
          </li>
          <li>
            Reverse engineer, decompile or copy the Service, except where that
            restriction is unenforceable by law.
          </li>
          <li>
            Resell, sublicense or offer the Service to third parties as your own,
            without our written agreement.
          </li>
          <li>
            Use automated means to extract data at a scale that degrades the Service
            for others.
          </li>
        </ul>
        <p>
          Report abuse to <a href={mailto}>{LEGAL_CONTACT_EMAIL}</a>.
        </p>
      </>
    ),
  },
  {
    id: "customer-data",
    heading: "Your content",
    body: (
      <>
        <p>
          <strong>Customer Data is yours.</strong> We claim no ownership of it. You grant
          us only the licence we need to run the Service for you: to host, store,
          transmit, back up, display and process Customer Data, and to act on it as
          your Members instruct — for example, sending an email you compose in the
          product from your own mailbox.
        </p>
        <p>
          We do not use Customer Data to train machine learning models, we do not sell
          it, and we do not use it for advertising.
        </p>
        <p>
          You are responsible for having the right to put Customer Data into the
          Service, including any consents your own users or clients need to give. Where
          we process personal data on your behalf we do so as a processor under our{" "}
          <Link href="/privacy-policy">Privacy Policy</Link> and any data processing
          agreement between us.
        </p>
        <p>
          If you send us feedback or suggestions, we may use them without obligation or
          payment. Feedback is not confidential.
        </p>
      </>
    ),
  },
  {
    id: "third-party",
    heading: "Third-party services",
    body: (
      <p>
        {PRODUCT_NAME} depends on Microsoft 365 for sign-in and for the Outlook and
        calendar features, and on Stripe for payments. Those services are governed by
        their own terms and privacy policies, and are outside our control. If Microsoft
        changes or withdraws an API, or your administrator revokes an app permission,
        parts of the Service may stop working — through no fault of either of us, and
        we are not liable for it.
      </p>
    ),
  },
  {
    id: "ip",
    heading: "Our intellectual property",
    body: (
      <p>
        The Service — its software, design, documentation, trademarks and the{" "}
        {PRODUCT_NAME} name and logo — belongs to {LEGAL_ENTITY_SHORT} and its
        licensors. We grant you a limited, non-exclusive, non-transferable,
        revocable right to use the Service for your internal business purposes while
        this agreement is in force. Nothing else is granted, expressly or by
        implication.
      </p>
    ),
  },
  {
    id: "confidentiality",
    heading: "Confidentiality",
    body: (
      <p>
        Each side may learn non-public information about the other. Both agree to
        protect it with at least reasonable care, use it only to perform this
        agreement, and not disclose it except to people who need it and are under
        similar obligations. This does not apply to information that is public through
        no fault of the receiver, was already known, is independently developed, or must
        be disclosed by law — in which case the receiver gives notice where it lawfully
        can.
      </p>
    ),
  },
  {
    id: "availability",
    heading: "Availability, support and changes",
    body: (
      <>
        <p>
          We work to keep the Service available and to give reasonable notice of planned
          maintenance, but we do not commit to an uptime service level except under a
          separate written agreement. The Free plan is provided as-is, with support on a
          best-effort basis.
        </p>
        <p>
          We improve the Service continuously, and features may be added, changed or
          retired. If we retire a feature you materially rely on, or make a change that
          materially reduces the Service, we will give reasonable notice, and you may
          cancel and receive a pro-rated refund for the unused part of a prepaid term.
        </p>
        <p>
          Features marked beta, preview or experimental are provided without warranty
          and may be withdrawn at any time.
        </p>
      </>
    ),
  },
  {
    id: "suspension",
    heading: "Suspension and termination",
    body: (
      <>
        <p>
          You may stop using the Service at any time, and an Owner may delete the
          workspace.
        </p>
        <p>We may suspend or terminate access if:</p>
        <ul>
          <li>fees remain unpaid after notice;</li>
          <li>you materially breach these Terms and do not fix it within 14 days of notice;</li>
          <li>
            immediate action is needed to protect the Service, other customers or a
            third party — in which case we act narrowly and restore access as soon as
            the risk has passed; or
          </li>
          <li>we are required to by law.</li>
        </ul>
        <p>
          On termination, your right to use the Service ends. For 30 days afterwards you
          may ask us to help you export Customer Data; after that we delete it in line
          with the <Link href="/privacy-policy">Privacy Policy</Link>. Sections that by
          their nature should survive — confidentiality, ownership, disclaimers,
          liability, indemnity and governing law — do.
        </p>
      </>
    ),
  },
  {
    id: "disclaimers",
    heading: "Disclaimers",
    body: (
      <p>
        Except as expressly stated in these Terms, the Service is provided “as is” and
        “as available”, and we disclaim all other warranties to the fullest extent the
        law allows, including implied warranties of merchantability, fitness for a
        particular purpose and non-infringement. We do not warrant that the Service
        will be uninterrupted or error-free, or that it will meet your requirements.
        You remain responsible for keeping your own copies of anything you cannot
        afford to lose.
      </p>
    ),
  },
  {
    id: "liability",
    heading: "Limitation of liability",
    body: (
      <>
        <p>
          To the fullest extent permitted by law, neither party is liable for indirect,
          incidental, special, consequential or punitive damages, or for lost profits,
          lost revenue, lost goodwill or lost or corrupted data, even if it was warned
          such damages were possible.
        </p>
        <p>
          Each party’s total aggregate liability arising out of or relating to this
          agreement is limited to the greater of the fees you paid us in the twelve
          months before the event giving rise to the claim, or one hundred US dollars
          (US$100).
        </p>
        <p>
          Nothing here limits liability that cannot lawfully be limited — including
          death or personal injury caused by negligence, fraud, or fraudulent
          misrepresentation.
        </p>
      </>
    ),
  },
  {
    id: "indemnity",
    heading: "Indemnification",
    body: (
      <p>
        You will defend and indemnify {LEGAL_ENTITY_SHORT} against third-party claims
        arising from your Customer Data, your use of the Service in breach of these
        Terms or the law, or the conduct of the Members and Guests in your workspace. We
        will notify you of any such claim, let you control the defence with counsel of
        your choosing, and cooperate reasonably at your expense. You may not settle a
        claim in a way that admits fault on our behalf without our written agreement.
      </p>
    ),
  },
  {
    id: "governing-law",
    heading: "Governing law and disputes",
    body: (
      <p>
        These Terms are governed by the laws of {GOVERNING_JURISDICTION}, without regard
        to conflict-of-laws rules, and the courts of {GOVERNING_JURISDICTION} have
        exclusive jurisdiction over any dispute. Nothing in this clause removes any
        protection a consumer has under the mandatory law of their country of residence.
        Before starting proceedings, both sides agree to try in good faith to resolve
        the dispute by writing to the contacts below.
      </p>
    ),
  },
  {
    id: "general",
    heading: "General",
    body: (
      <ul>
        <li>
          <strong>Changes to these Terms.</strong> We may update them; the date at the top
          changes and, for material changes, we give at least 14 days’ notice by email
          or in-app notice. Continuing to use the Service after that is acceptance. If
          you do not accept, cancel before the change takes effect.
        </li>
        <li>
          <strong>Assignment.</strong> You may not assign this agreement without our
          consent. We may assign it to an affiliate or in connection with a merger or
          sale of substantially all our assets.
        </li>
        <li>
          <strong>Entire agreement.</strong> These Terms, with the Privacy Policy and
          Cookie Policy, are the whole agreement between us on this subject and replace
          anything said before.
        </li>
        <li>
          <strong>Severability and waiver.</strong> If a provision is unenforceable, the
          rest stands. Not enforcing a right once does not waive it.
        </li>
        <li>
          <strong>Force majeure.</strong> Neither side is liable for delay or failure
          caused by events beyond its reasonable control.
        </li>
        <li>
          <strong>Notices.</strong> We write to the email on your account; you write to{" "}
          <a href={mailto}>{LEGAL_CONTACT_EMAIL}</a>.
        </li>
        <li>
          <strong>No third-party beneficiaries.</strong> Nobody outside this agreement
          acquires rights under it.
        </li>
      </ul>
    ),
  },
  {
    id: "contact",
    heading: "Contact",
    body: (
      <p>
        {LEGAL_ENTITY}, {REGISTERED_ADDRESS}. Email{" "}
        <a href={mailto}>{LEGAL_CONTACT_EMAIL}</a>.
      </p>
    ),
  },
];

export default function TermsOfServicePage() {
  return (
    <LegalPage
      title="Terms of Service"
      intro={
        <>
          These are the rules for using {PRODUCT_NAME}: what you can expect from us, what
          we need from you, how plans and billing work, who owns what, and how either
          side can end the arrangement. We have kept them as short and as plain as the
          subject allows.
        </>
      }
      effective={EFFECTIVE_DATE}
      updated={UPDATED_DATE}
      sections={SECTIONS}
    />
  );
}
