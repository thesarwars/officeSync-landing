import type { Metadata } from "next";

import LegalPage, {
  LegalTable,
  type LegalSection,
} from "@/components/legal/LegalPage";
import {
  APP_DOMAIN,
  ARTICLE_27_REPRESENTATIVE,
  DPO_CONTACT,
  EFFECTIVE_DATE,
  ENTITY_DEFINED_TERMS,
  HOSTING_PROVIDER,
  HOSTING_REGION,
  LEGAL_CONTACT_EMAIL,
  LEGAL_ENTITY,
  LEGAL_ENTITY_SHORT,
  MARKETING_DOMAIN,
  PRODUCT_NAME,
  REGISTERED_ADDRESS,
  UPDATED_DATE,
} from "@/lib/legal";
import { pageMetadata } from "@/lib/metadata";

export const metadata: Metadata = pageMetadata({
  title: "Privacy Policy",
  description:
    "What OfficeSyncPro collects from your Microsoft 365 account, why, who else sees it, how long it is kept, and the rights you have over it.",
  path: "/privacy-policy",
});

const mailto = `mailto:${LEGAL_CONTACT_EMAIL}`;

const SECTIONS: LegalSection[] = [
  {
    id: "who-we-are",
    heading: "Who we are and what this covers",
    body: (
      <>
        <p>
          {LEGAL_ENTITY} {ENTITY_DEFINED_TERMS}, of {REGISTERED_ADDRESS}, operates{" "}
          {PRODUCT_NAME} — the website at{" "}
          {MARKETING_DOMAIN} and the application at {APP_DOMAIN} (together, the
          “Service”). This policy explains how we handle personal data in both.
        </p>
        <p>We act in two different roles, and the difference matters:</p>
        <ul>
          <li>
            <strong>As a controller</strong>, for the data we decide the purposes
            of: your account and profile, billing records, support conversations,
            and technical logs.
          </li>
          <li>
            <strong>As a processor</strong>, for the content your team puts into a
            workspace — projects, tasks, comments, files, and anything reached
            through your Outlook connection. Your organisation decides what goes in
            and why; we process it on their instructions, under our Terms of Service
            and any data processing agreement we have signed with them.
          </li>
        </ul>
        <p>
          If your workspace belongs to your employer and you want something changed
          or deleted, they are the right first stop — but write to us anyway at{" "}
          <a href={mailto}>{LEGAL_CONTACT_EMAIL}</a> and we will help route it.
        </p>
      </>
    ),
  },
  {
    id: "information-we-collect",
    heading: "Information we collect",
    body: (
      <>
        <h3>Account and profile information</h3>
        <p>
          You sign in with a Microsoft work or school account. Microsoft Entra ID
          returns your Microsoft user identifier, work email address, display name
          and profile photo, and we store those to create and identify your account.
          We never see, receive or store your Microsoft password.
        </p>

        <h3>Workspace content</h3>
        <p>
          Whatever your team creates in the product: workspaces, projects, tasks and
          their statuses, comments, notes, timelines, teams and team membership,
          labels, chat messages, uploaded files, guest invitations and notification
          preferences.
        </p>

        <h3>Microsoft 365 data</h3>
        <p>
          Only if you connect Outlook, and only what that connection needs. This is
          the part people most want specifics on, so it has a section of its own —
          see “Your Microsoft 365 data” below.
        </p>

        <h3>Billing information</h3>
        <p>
          Your plan, billing cycle, subscription status, renewal dates, invoice
          history and the customer and subscription identifiers our payment
          processor assigns you. <strong>Card numbers never reach our servers.</strong>{" "}
          Payment details are entered on Stripe’s own hosted checkout and held by
          Stripe.
        </p>

        <h3>Technical and usage data</h3>
        <p>
          IP address, browser type and version, request timestamps, the pages and
          API endpoints requested, and error diagnostics. Separately, each workspace
          keeps an audit log of security-relevant actions — who invited whom, who
          changed a role, who removed a project — so an administrator can answer
          “what happened here?”.
        </p>

        <h3>Communications</h3>
        <p>
          Emails you send us, and the messages we send you about your account,
          billing, invitations and notifications you have asked for.
        </p>
      </>
    ),
  },
  {
    id: "microsoft-365",
    heading: "Your Microsoft 365 data",
    body: (
      <>
        <p>
          {PRODUCT_NAME} asks for Microsoft permissions in two separate steps. Signing
          in needs almost nothing. The mailbox and calendar permissions are requested
          only later, on the screen where you choose to connect Outlook, and you can
          use the product without ever granting them.
        </p>
        <LegalTable>
          <table>
            <thead>
              <tr>
                <th>Permission</th>
                <th>Asked for</th>
                <th>What we do with it</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td>
                  <code>openid</code>, <code>profile</code>, <code>email</code>
                </td>
                <td>At sign-in</td>
                <td>Identify you and match you to your account.</td>
              </tr>
              <tr>
                <td>
                  <code>User.Read</code>
                </td>
                <td>At sign-in</td>
                <td>Read your basic profile — name, work email, photo.</td>
              </tr>
              <tr>
                <td>
                  <code>offline_access</code>
                </td>
                <td>At sign-in and when connecting Outlook</td>
                <td>
                  Keep your session and integration working without asking you to
                  re-authenticate constantly.
                </td>
              </tr>
              <tr>
                <td>
                  <code>Mail.Read</code>
                </td>
                <td>When you connect Outlook</td>
                <td>
                  Show your inbox beside your projects and let you link a
                  conversation to a project or task.
                </td>
              </tr>
              <tr>
                <td>
                  <code>Mail.ReadWrite</code>
                </td>
                <td>When you connect Outlook</td>
                <td>
                  Apply the categories, flags and folder moves you make from inside{" "}
                  {PRODUCT_NAME}.
                </td>
              </tr>
              <tr>
                <td>
                  <code>Mail.Send</code>
                </td>
                <td>When you connect Outlook</td>
                <td>
                  Send replies you compose in {PRODUCT_NAME}, from your own mailbox,
                  when you press send.
                </td>
              </tr>
              <tr>
                <td>
                  <code>Calendars.Read</code>
                </td>
                <td>When you connect Outlook</td>
                <td>Show your meetings alongside project timelines and tasks.</td>
              </tr>
              <tr>
                <td>
                  <code>Calendars.ReadWrite</code>
                </td>
                <td>When you connect Outlook</td>
                <td>
                  Create or update the meetings you schedule from a task or project.
                </td>
              </tr>
            </tbody>
          </table>
        </LegalTable>

        <h3>What we do not do</h3>
        <ul>
          <li>
            <strong>We do not copy your mailbox.</strong> When you link an email to a
            project or task, we store the Microsoft conversation identifier and a
            snapshot of the subject line — enough for the link to survive and to be
            labelled. Message bodies, recipients and attachments are fetched from
            Microsoft Graph at the moment you open them and are not retained in our
            database.
          </li>
          <li>
            <strong>We do not get tenant-wide access.</strong> Permissions are
            delegated to you personally. {PRODUCT_NAME} can reach exactly what your own
            Microsoft account can reach and nothing else — never a colleague’s
            mailbox unless Microsoft has already shared it with you.
          </li>
          <li>
            <strong>We do not sell it, advertise against it, or train models on it.</strong>{" "}
            Microsoft 365 data is used to operate the features you turned on, and for
            nothing else.
          </li>
        </ul>

        <h3>Tokens and staying in sync</h3>
        <p>
          The refresh token that keeps your Outlook connection alive is encrypted at
          rest with a dedicated key. We also register change notifications with
          Microsoft Graph so a linked conversation stays current; a notification
          tells us that something changed, which prompts us to fetch the update on
          your behalf.
        </p>
        <p>
          You can end all of this at any time by disconnecting the integration in{" "}
          {PRODUCT_NAME}, or by revoking access from your Microsoft account’s app
          permissions. We delete the stored tokens when you do.
        </p>
      </>
    ),
  },
  {
    id: "how-we-use",
    heading: "How we use information",
    body: (
      <>
        <LegalTable>
          <table>
            <thead>
              <tr>
                <th>Purpose</th>
                <th>Lawful basis (UK/EU GDPR)</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td>Providing and operating the Service you signed up for</td>
                <td>Performance of a contract</td>
              </tr>
              <tr>
                <td>Authenticating you and keeping accounts secure</td>
                <td>Contract; legitimate interests</td>
              </tr>
              <tr>
                <td>Billing, collecting payment and issuing invoices</td>
                <td>Contract; legal obligation</td>
              </tr>
              <tr>
                <td>Responding to support requests</td>
                <td>Contract; legitimate interests</td>
              </tr>
              <tr>
                <td>Diagnosing faults and improving the product</td>
                <td>Legitimate interests</td>
              </tr>
              <tr>
                <td>Sending service, security and billing notices</td>
                <td>Contract; legal obligation</td>
              </tr>
              <tr>
                <td>Preventing fraud and abuse, and enforcing our Terms</td>
                <td>Legitimate interests</td>
              </tr>
              <tr>
                <td>Meeting tax, accounting and other legal requirements</td>
                <td>Legal obligation</td>
              </tr>
            </tbody>
          </table>
        </LegalTable>
        <p>
          Marketing email, if we ever send any, is separate and opt-in, and every
          message carries an unsubscribe link. Service and billing notices are not
          marketing and cannot be unsubscribed from while your account is open.
        </p>
      </>
    ),
  },
  {
    id: "sharing",
    heading: "How we share information",
    body: (
      <>
        <p>
          We do not sell personal data and we do not share it for advertising. We use
          a small number of sub-processors to run the Service, each bound by contract
          to protect the data and use it only on our instructions:
        </p>
        <LegalTable>
          <table>
            <thead>
              <tr>
                <th>Provider</th>
                <th>What it does</th>
                <th>Data involved</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td>Microsoft (Entra ID, Microsoft Graph)</td>
                <td>Sign-in, and the Outlook and calendar connection</td>
                <td>Profile, mail and calendar data — in your own tenant</td>
              </tr>
              <tr>
                <td>Stripe</td>
                <td>Subscription billing and payment processing</td>
                <td>Name, email, billing address, card details (held by Stripe)</td>
              </tr>
              <tr>
                <td>{HOSTING_PROVIDER}</td>
                <td>Application servers, database and file storage</td>
                <td>All Service data at rest</td>
              </tr>
              <tr>
                <td>Mailtrap</td>
                <td>Delivering transactional email</td>
                <td>Recipient address and message content</td>
              </tr>
            </tbody>
          </table>
        </LegalTable>
        <p>Beyond those, we disclose information only:</p>
        <ul>
          <li>
            <strong>Inside your workspace</strong> — other members, and guests you
            invite, see the content shared with them. Roles and project membership
            control who sees what.
          </li>
          <li>
            <strong>On your instruction</strong> — for example, when you send an
            invitation or share a file.
          </li>
          <li>
            <strong>When the law requires it</strong> — to comply with a valid legal
            process. We review every request, push back on overbroad ones, and tell
            the affected customer unless we are legally prohibited from doing so.
          </li>
          <li>
            <strong>In a business transfer</strong> — if {LEGAL_ENTITY_SHORT} is
            acquired or merges, with notice to you beforehand and no reduction in the
            protections in this policy without your agreement.
          </li>
        </ul>
      </>
    ),
  },
  {
    id: "transfers",
    heading: "International data transfers",
    body: (
      <p>
        The Service is hosted in {HOSTING_REGION}. Our sub-processors may process data
        in other countries. Where personal data from the European Economic Area, the
        United Kingdom or Switzerland is transferred somewhere without an adequacy
        decision, we rely on the European Commission’s Standard Contractual Clauses
        (and the UK International Data Transfer Addendum where applicable), together
        with the technical measures described under “How we protect information”. Ask
        us at <a href={mailto}>{LEGAL_CONTACT_EMAIL}</a> if you would like a copy of
        the relevant safeguards.
      </p>
    ),
  },
  {
    id: "security",
    heading: "How we protect information",
    body: (
      <>
        <ul>
          <li>
            <strong>No password for us to lose.</strong> Authentication is delegated
            entirely to Microsoft, so your organisation’s own multi-factor and
            conditional-access rules apply, and there is no {PRODUCT_NAME} password
            database to breach.
          </li>
          <li>
            <strong>Encryption.</strong> Traffic is protected with TLS. Microsoft
            refresh tokens are encrypted at rest with a dedicated key held separately
            from the database credentials.
          </li>
          <li>
            <strong>Workspace isolation.</strong> Every record carries the workspace it
            belongs to, and that boundary is enforced in the database itself with
            row-level security — not only in application code.
          </li>
          <li>
            <strong>Role-based access.</strong> Owner, admin, manager, member and guest
            roles limit what each person can see and do, and guests are scoped to the
            projects they were invited to.
          </li>
          <li>
            <strong>Audit logging.</strong> Security-relevant actions are recorded so an
            administrator can reconstruct what happened.
          </li>
          <li>
            <strong>Least privilege for staff.</strong> Access to production data is
            limited to the people who need it to operate or support the Service, and
            it is logged.
          </li>
        </ul>
        <p>
          No system is perfectly secure. If you believe you have found a
          vulnerability, please write to{" "}
          <a href={mailto}>{LEGAL_CONTACT_EMAIL}</a> before disclosing it publicly, and
          we will work with you on a fix.
        </p>
      </>
    ),
  },
  {
    id: "retention",
    heading: "How long we keep information",
    body: (
      <>
        <ul>
          <li>
            <strong>Workspace content</strong> is kept while the workspace is active.
            Deleting a project, task or file removes it from the workspace
            immediately; residual copies age out of encrypted backups on our normal
            rotation.
          </li>
          <li>
            <strong>Activity history</strong> follows your plan. The Free plan retains
            90 days; paid plans retain longer, as stated on the plan.
          </li>
          <li>
            <strong>Microsoft tokens</strong> are deleted the moment you disconnect the
            integration or close your account.
          </li>
          <li>
            <strong>Account data</strong> is deleted or anonymised within 30 days of you
            closing your account or asking us to.
          </li>
          <li>
            <strong>Billing records</strong> are kept for as long as tax and accounting
            law requires, typically seven years, even after an account closes.
          </li>
          <li>
            <strong>Technical logs</strong> are kept on a short rolling window for
            diagnostics and security.
          </li>
        </ul>
        <p>
          Cancelling a paid plan does not delete anything. The workspace moves to the
          Free plan’s limits and your content stays — see the Terms of Service for
          what happens when content exceeds those limits.
        </p>
      </>
    ),
  },
  {
    id: "your-rights",
    heading: "Your rights and choices",
    body: (
      <>
        <p>
          Depending on where you live, you may have the right to access a copy of your
          personal data, correct it, delete it, restrict or object to how we use it,
          receive it in a portable format, withdraw a consent you gave, and complain to
          your data protection authority.
        </p>
        <p>
          If you are a California resident, you may request to know, delete or correct
          the personal information we hold, and you may not be discriminated against
          for asking. <strong>We do not sell or share personal information</strong> as
          those terms are defined by the CCPA, and we do not use sensitive personal
          information to infer characteristics about you.
        </p>
        <h3>Controls already in the product</h3>
        <ul>
          <li>Edit your profile and notification preferences in Settings.</li>
          <li>Disconnect Outlook at any time from the integrations screen.</li>
          <li>Workspace owners can remove members, guests and the workspace itself.</li>
        </ul>
        <h3>Making a request</h3>
        <p>
          Email <a href={mailto}>{LEGAL_CONTACT_EMAIL}</a> from the address on your
          account. We respond within 30 days. If the data sits inside a workspace
          controlled by your employer or client, we will forward the request to them
          and support them in answering it.
        </p>
      </>
    ),
  },
  {
    id: "children",
    heading: "Children’s privacy",
    body: (
      <p>
        {PRODUCT_NAME} is a workplace tool. It is not directed at children, we do not
        knowingly collect data from anyone under 16, and creating a workspace requires
        a Microsoft work or school account. If we learn that we hold data from a child,
        we delete it.
      </p>
    ),
  },
  {
    id: "changes",
    heading: "Changes to this policy",
    body: (
      <p>
        We will post any change on this page and update the date at the top. If a change
        materially affects how we handle your personal data, we will tell you by email
        or an in-app notice at least 14 days before it takes effect, so you have time to
        object or close your account.
      </p>
    ),
  },
  {
    id: "contact",
    heading: "Contact us",
    body: (
      <>
        <p>
          Questions, requests or complaints about privacy go to{" "}
          <a href={mailto}>{LEGAL_CONTACT_EMAIL}</a>, or by post to {LEGAL_ENTITY},{" "}
          {REGISTERED_ADDRESS}.
        </p>
        <p>
          Data protection officer: {DPO_CONTACT}. Representative under Article 27 of the
          UK/EU GDPR: {ARTICLE_27_REPRESENTATIVE}.
        </p>
      </>
    ),
  },
];

export default function PrivacyPolicyPage() {
  return (
    <LegalPage
      title="Privacy Policy"
      intro={
        <>
          {PRODUCT_NAME} connects your Outlook mailbox and calendar to the projects your
          team runs, which means we handle data belonging to you and to the people you
          work with. This policy sets out exactly what we collect, why, who else sees
          it, how long we keep it and what you can ask us to do about it.
        </>
      }
      effective={EFFECTIVE_DATE}
      updated={UPDATED_DATE}
      sections={SECTIONS}
    />
  );
}
