import LegalPage from "@/components/LegalPage";

const TermsOfService = () => {
  return (
    <LegalPage title="Terms of Service">
      <p>
        These terms govern your use of Pellucid's hosted observability and security-operations platform. This is a
        draft written to accurately reflect how the service actually works today -- it has not yet been reviewed
        by legal counsel, and shouldn't be treated as a final, binding document until it has been.
      </p>

      <h2 className="text-xl font-semibold text-gray-900">The service</h2>
      <p>
        Pellucid provides metrics, logs, and trace ingestion and visualization, plus security-operations tooling
        (asset inventory, compliance readiness tracking, threat-intel correlation, incident case management) for
        your own infrastructure and applications. Pricing tiers and their limits (ingestion volume, retention,
        active series) are as described on our pricing page at the time of your signup or plan change.
      </p>

      <h2 className="text-xl font-semibold text-gray-900">Your account and data</h2>
      <p>
        You're responsible for keeping your account credentials and API keys confidential, and for all activity
        under your account. You retain ownership of the telemetry data and content you send to or store in
        Pellucid. We don't claim any ownership over it, and we don't use it for any purpose other than providing
        the service back to you.
      </p>

      <h2 className="text-xl font-semibold text-gray-900">Acceptable use</h2>
      <p>
        You agree not to use the service to ingest, store, or process data you don't have the right to, or to use
        any security-scanning capabilities of the platform against infrastructure you don't own or have explicit
        authorization to test.
      </p>

      <h2 className="text-xl font-semibold text-gray-900">Billing</h2>
      <p>
        Paid plans are billed on a recurring basis via Stripe. You can change or cancel your plan at any time;
        changes take effect according to the billing terms shown at checkout. Free-tier usage is subject to the
        limits described on our pricing page.
      </p>

      <h2 className="text-xl font-semibold text-gray-900">Availability and liability</h2>
      <p>
        The service is provided on an "as-is" basis without warranties of any kind. We aim for high availability
        but don't currently guarantee a specific uptime SLA. To the maximum extent permitted by law, Pellucid
        isn't liable for indirect, incidental, or consequential damages arising from use of the service.
      </p>

      <h2 className="text-xl font-semibold text-gray-900">Termination</h2>
      <p>
        You may stop using the service and close your account at any time. We may suspend or terminate accounts
        that violate these terms or applicable law, with notice where practical.
      </p>
    </LegalPage>
  );
};

export default TermsOfService;
