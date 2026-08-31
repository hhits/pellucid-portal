import LegalPage from "@/components/LegalPage";

const PrivacyPolicy = () => {
  return (
    <LegalPage title="Privacy Policy">
      <p>
        This policy describes what Pellucid ("we," "us") collects when you use our website and hosted
        observability/security platform, and how it's used. It's a draft written to accurately reflect our current
        practices -- it has not yet been reviewed by legal counsel, and shouldn't be treated as a final, binding
        document until it has been.
      </p>

      <h2 className="text-xl font-semibold text-gray-900">What we collect</h2>
      <p>
        When you sign up, we collect your company name, email address, and a password (stored as a salted hash --
        we never store or can retrieve your plaintext password). Billing information for paid tiers is collected
        and processed directly by Stripe; we don't store your card details ourselves.
      </p>
      <p>
        Once you're a customer, the telemetry data you choose to send us -- metrics, logs, and traces, typically
        via our agent-install tooling -- is stored on our infrastructure, isolated per tenant, for as long as your
        plan's retention period (this varies by tier and signal type; see your plan details). We don't inspect,
        sell, or share the content of your telemetry data.
      </p>
      <p>
        We also collect anonymous, aggregate performance metrics from visits to this marketing site (page load
        times and similar Core Web Vitals) to understand and improve site performance. This data isn't tied to
        your identity.
      </p>

      <h2 className="text-xl font-semibold text-gray-900">Cookies and local storage</h2>
      <p>
        Our tenant dashboard stores a single authentication token in your browser's local storage to keep you
        signed in -- this isn't a tracking cookie, and we don't use third-party advertising or analytics cookies
        anywhere on this site. See our Cookie Policy for detail.
      </p>

      <h2 className="text-xl font-semibold text-gray-900">Third parties</h2>
      <p>
        We use Stripe for payment processing on paid plans. If you enable optional integrations (e.g. sending your
        own alerts to Slack, PagerDuty, or your own email/webhook endpoint), that data flows directly to the
        destination you configure -- we don't route it through a third party of our own choosing.
      </p>

      <h2 className="text-xl font-semibold text-gray-900">Your data</h2>
      <p>
        You can request a copy of your account information or deletion of your account and associated data at any
        time by contacting us. Deleting your account removes your tenant's telemetry data, dashboards, and
        configuration from our systems.
      </p>
    </LegalPage>
  );
};

export default PrivacyPolicy;
