import LegalPage from "@/components/LegalPage";

const CookiePolicy = () => {
  return (
    <LegalPage title="Cookie Policy">
      <p>
        This describes how Pellucid uses cookies and similar browser storage. This is a draft written to
        accurately reflect our current practices -- it has not yet been reviewed by legal counsel, and shouldn't
        be treated as a final, binding document until it has been.
      </p>

      <h2 className="text-xl font-semibold text-gray-900">What we actually use</h2>
      <p>
        Our tenant dashboard (app.pellucid.app) stores a single authentication token in your browser's local
        storage (not a cookie) to keep you signed in between visits. This is strictly necessary for the dashboard
        to function -- there's no way to opt out of it while remaining logged in, and it isn't used for tracking
        or advertising.
      </p>
      <p>
        This marketing site doesn't set any cookies at all. We collect anonymous, aggregate page-performance
        metrics on this site (load times and similar), but that's done via a direct request from your browser, not
        a cookie, and isn't tied to your identity.
      </p>

      <h2 className="text-xl font-semibold text-gray-900">What we don't use</h2>
      <p>
        We don't use third-party advertising cookies, cross-site tracking pixels, or analytics cookies from
        services like Google Analytics anywhere on this site or in the product today. If that ever changes, we'll
        update this page before it does.
      </p>
    </LegalPage>
  );
};

export default CookiePolicy;
