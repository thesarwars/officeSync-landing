import type { Metadata } from "next";
import Link from "next/link";

import LegalPage, {
  LegalTable,
  type LegalSection,
} from "@/components/legal/LegalPage";
import {
  APP_DOMAIN,
  EFFECTIVE_DATE,
  LEGAL_CONTACT_EMAIL,
  LEGAL_ENTITY,
  MARKETING_DOMAIN,
  PRODUCT_NAME,
  UPDATED_DATE,
} from "@/lib/legal";
import { pageMetadata } from "@/lib/metadata";

export const metadata: Metadata = pageMetadata({
  title: "Cookie Policy",
  description:
    "Every cookie OfficeSyncPro sets, what it is for, how long it lasts — and confirmation that we run no analytics or advertising trackers.",
  path: "/cookie-policy",
});

const mailto = `mailto:${LEGAL_CONTACT_EMAIL}`;

const SECTIONS: LegalSection[] = [
  {
    id: "what-are-cookies",
    heading: "What cookies are",
    body: (
      <>
        <p>
          A cookie is a small text file a website stores in your browser and reads back
          on later visits. Related technologies — local storage, session storage — work
          similarly and are covered by this policy too.
        </p>
        <p>
          This policy lists every cookie {PRODUCT_NAME} uses, what each is for and how
          long it lasts. It sits alongside our{" "}
          <Link href="/privacy-policy">Privacy Policy</Link>, which covers personal data
          more broadly.
        </p>
      </>
    ),
  },
  {
    id: "marketing-site",
    heading: `Cookies on ${MARKETING_DOMAIN}`,
    body: (
      <>
        <p>
          <strong>This marketing website sets no cookies of its own.</strong> There is no
          analytics tag, no advertising pixel, no session identifier and no third-party
          tracker on these pages. Browsing them, reading this policy and clicking
          through to the pricing page all happen without anything being written to your
          browser.
        </p>
        <p>
          That is also why you are not being asked for cookie consent here: there is
          nothing to consent to. If that ever changes, we will add a consent banner
          before the first cookie is set, and update this page.
        </p>
      </>
    ),
  },
  {
    id: "app-cookies",
    heading: `Cookies in the ${PRODUCT_NAME} app`,
    body: (
      <>
        <p>
          The application at {APP_DOMAIN} is a different matter — it cannot keep you
          signed in without cookies. All of them are set by us, on that domain, and each
          is either strictly necessary or functional. None are used for tracking or
          advertising.
        </p>
        <LegalTable>
          <table>
            <thead>
              <tr>
                <th>Cookie</th>
                <th>Category</th>
                <th>Purpose</th>
                <th>Lifetime</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td>
                  <code>accessToken</code>
                </td>
                <td>Strictly necessary</td>
                <td>
                  Proves who you are on each request, so your workspace loads and other
                  people’s does not.
                </td>
                <td>1 day</td>
              </tr>
              <tr>
                <td>
                  <code>refreshToken</code>
                </td>
                <td>Strictly necessary</td>
                <td>
                  Renews the session quietly in the background so you are not sent back
                  to Microsoft to sign in every day.
                </td>
                <td>7 days</td>
              </tr>
              <tr>
                <td>
                  <code>boAccessToken</code>
                </td>
                <td>Strictly necessary</td>
                <td>
                  Signs in {LEGAL_ENTITY} staff to the internal back-office console. Never
                  set on a customer’s browser.
                </td>
                <td>Session</td>
              </tr>
              <tr>
                <td>
                  <code>onboarding_finished</code>
                </td>
                <td>Functional</td>
                <td>
                  Records that you have finished setting up your workspace, so you are
                  not sent through onboarding again.
                </td>
                <td>30 days</td>
              </tr>
              <tr>
                <td>
                  <code>pending_checkout</code>
                </td>
                <td>Functional</td>
                <td>
                  Remembers the plan and billing cycle you chose on the pricing page
                  while you sign in, so checkout resumes on the right plan afterwards.
                  Holds only a plan name and “month” or “year”.
                </td>
                <td>1 hour</td>
              </tr>
            </tbody>
          </table>
        </LegalTable>
      </>
    ),
  },
  {
    id: "third-party",
    heading: "Cookies set by Microsoft and Stripe",
    body: (
      <>
        <p>
          Two parts of the experience are hosted by other companies on their own
          domains, and they set their own cookies there. We do not control them and
          cannot read them.
        </p>
        <ul>
          <li>
            <strong>Microsoft</strong>, on <code>login.microsoftonline.com</code>, during
            sign-in. These are the same cookies your organisation already relies on for
            Microsoft 365, and they are governed by Microsoft’s privacy statement.
          </li>
          <li>
            <strong>Stripe</strong>, on its hosted checkout and billing portal — typically{" "}
            <code>__stripe_mid</code> and <code>__stripe_sid</code>, used for fraud
            prevention. They are governed by Stripe’s cookie policy. No Stripe script
            runs on this marketing site.
          </li>
        </ul>
      </>
    ),
  },
  {
    id: "categories",
    heading: "The categories we use — and the ones we do not",
    body: (
      <>
        <ul>
          <li>
            <strong>Strictly necessary.</strong> Without these the Service cannot function:
            you could not sign in or stay signed in. They do not require consent.
          </li>
          <li>
            <strong>Functional.</strong> These remember a choice you made, so the product
            behaves sensibly. Blocking them degrades the experience but does not break
            sign-in.
          </li>
          <li>
            <strong>Analytics and performance.</strong> We currently set none.
          </li>
          <li>
            <strong>Advertising and tracking.</strong> We set none, we run no ad-network
            pixels, and we do not build profiles for advertising anywhere on our sites.
          </li>
        </ul>
      </>
    ),
  },
  {
    id: "managing",
    heading: "Managing and clearing cookies",
    body: (
      <>
        <p>
          Every major browser lets you view, block and delete cookies — usually under
          Settings → Privacy. You can block them for a specific site, block all
          third-party cookies, or clear everything already stored.
        </p>
        <p>
          Be aware of the trade-off: the cookies above marked <em>strictly necessary</em>{" "}
          are how the app knows who you are.{" "}
          <strong>
            Blocking cookies for {APP_DOMAIN} means you will not be able to sign in
          </strong>{" "}
          — you will be returned to the login screen after every attempt. Blocking them
          for {MARKETING_DOMAIN} costs you nothing, since we set none here.
        </p>
        <p>
          Signing out clears your session cookies immediately, and disconnecting the
          Outlook integration is handled separately in the app — see the{" "}
          <Link href="/privacy-policy">Privacy Policy</Link>.
        </p>
      </>
    ),
  },
  {
    id: "dnt",
    heading: "Do Not Track and Global Privacy Control",
    body: (
      <p>
        Browsers can send a “Do Not Track” header or a Global Privacy Control signal.
        There is still no agreed standard for how sites should respond to DNT, so we do
        not act on it specifically — but the point is moot here: we run no tracking or
        advertising cookies to switch off, and we do not sell or share personal
        information as those terms are defined by the CCPA.
      </p>
    ),
  },
  {
    id: "changes",
    heading: "Changes to this policy",
    body: (
      <p>
        If we add a cookie, we will list it here and update the date at the top before
        it goes live. If we ever introduce a cookie that is not strictly necessary or
        functional, we will ask for your consent first.
      </p>
    ),
  },
  {
    id: "contact",
    heading: "Contact",
    body: (
      <p>
        Questions about cookies go to <a href={mailto}>{LEGAL_CONTACT_EMAIL}</a>.
      </p>
    ),
  },
];

export default function CookiePolicyPage() {
  return (
    <LegalPage
      title="Cookie Policy"
      intro={
        <>
          The short version: this marketing site sets no cookies at all, and the{" "}
          {PRODUCT_NAME} app sets five — all of them needed to sign you in and remember
          what you were doing. No analytics, no advertising, no tracking. The long
          version, cookie by cookie, is below.
        </>
      }
      effective={EFFECTIVE_DATE}
      updated={UPDATED_DATE}
      sections={SECTIONS}
    />
  );
}
