import type { LucideIcon } from "lucide-react";
import {
  Activity,
  AlertTriangle,
  Cloud,
  Database,
  Eye,
  FileText,
  Shield,
  Lock,
  Search,
  Briefcase,
  DollarSign,
  Clock,
  Target,
  Award,
  Globe,
  CheckCircle,
} from "lucide-react";

export type PageCard = {
  icon: LucideIcon;
  title: string;
  description: string;
};

export type PageDetail = {
  heading: string;
  items: string[];
};

export type SectionPageData = {
  path: string;
  name: string;
  title: string;
  description: string;
  icon: LucideIcon;
  iconBg: string;
  backHref: string;
  backLabel: string;
  cards: PageCard[];
  details: PageDetail[];
  ctaLabel: string;
  ctaGradient: string;
};

export type NavLink = {
  label: string;
  path: string;
};

const createPageCard = (icon: LucideIcon, title: string, description: string): PageCard => ({
  icon,
  title,
  description,
});

const createDetail = (heading: string, items: string[]): PageDetail => ({ heading, items });

const createSectionPage = (
  page: Omit<SectionPageData, "title" | "backHref" | "backLabel"> & {
    title?: string;
    backHref?: string;
    backLabel?: string;
  },
  defaults: Pick<SectionPageData, "backHref" | "backLabel">
): SectionPageData => ({
  ...defaults,
  ...page,
  title: page.title ?? page.name,
});

export const sectionLinks = [
  { label: "Pitch", id: "pitch" },
  { label: "Momentum", id: "momentum" },
  { label: "Why Pellucid", id: "why" },
  { label: "Solutions", id: "solutions" },
  { label: "Resources", id: "services" },
  { label: "Contact", id: "contact" },
];

// Rewritten 2026-09-14 as part of a full marketing-vs-product audit --
// every capability described below is checked against what's actually
// built and (where noted) live-verified against the real deployed
// product, not aspirational copy. See CLAUDE.md in the pellucid repo for
// the underlying feature list this was audited against. The previous
// version of this file described a much broader compliance/GRC + CSPM
// platform (ML-powered detection, multi-cloud CSPM, auto asset discovery,
// digital forensics) -- almost none of which exists in the real product.
export const platformPages: SectionPageData[] = [
  createSectionPage(
    {
      path: "/vulnerability-management",
      name: "Threat Intelligence & Vulnerability Findings",
      description:
        "Real-time CVE and indicator-of-compromise correlation against your tracked infrastructure, plus a path to self-hosted scanning -- with honest compliance-evidence tracking, not a certification.",
      icon: Shield,
      iconBg: "bg-gradient-to-br from-blue-500 to-blue-600",
      cards: [
        createPageCard(
          CheckCircle,
          "Open Threat-Intel Feeds",
          "Recent critical/high CVEs from NIST's NVD and malicious IPs/domains from ThreatFox, synced every 6 hours and correlated against your tracked asset IPs."
        ),
        createPageCard(
          Clock,
          "Self-Hosted Scanning",
          "An optional OpenVAS/GVM integration for organizations that want their own scanner -- today it covers the scanner's own self-scan path, with broader coverage as a roadmap item."
        ),
        createPageCard(
          FileText,
          "Compliance Readiness Tracking",
          "Track SOC 2, ISO 27001, and GDPR control readiness with evidence collection -- an internal readiness tool, not a certification or audit."
        ),
      ],
      details: [
        createDetail("What's real today", [
          "NVD CVE feed (critical/high severity, synced every 6 hours)",
          "ThreatFox indicator-of-compromise feed (malicious IPs/domains)",
          "Asset-IP correlation against your own tracked inventory",
          "Self-hosted OpenVAS/GVM scanner integration (narrow scope today)",
          "SOC 2 / ISO 27001 / GDPR readiness scoring with evidence upload",
        ]),
        createDetail("Honest scope notes", [
          "These are open, free-tier threat feeds -- not a proprietary premium intelligence service",
          "No zero-day detection or automated patch deployment",
          "General infrastructure scanning is a roadmap item, not shipped",
          "Compliance tracking is readiness scoring, never a certification or audit",
        ]),
      ],
      ctaLabel: "Get Started with Threat Intelligence",
      ctaGradient: "from-blue-600 to-indigo-600",
    },
    { backHref: "/#services", backLabel: "Back to Platform" }
  ),
  createSectionPage(
    {
      path: "/security-monitoring",
      name: "Security Monitoring",
      description: "Real-time infrastructure monitoring with statistical anomaly detection and scoped, safe automated response.",
      icon: Activity,
      iconBg: "bg-gradient-to-br from-indigo-500 to-indigo-600",
      cards: [
        createPageCard(
          Shield,
          "Golden-Signal Monitoring",
          "Request rate, error rate, and latency monitoring with metrics/logs/traces correlation, built on OpenTelemetry."
        ),
        createPageCard(
          AlertTriangle,
          "Statistical Anomaly Detection",
          "Baseline-deviation alerting on golden signals -- a well-understood statistical technique, not a marketing claim of AI/ML."
        ),
        createPageCard(
          Eye,
          "Scoped Automated Response",
          "Automatic PagerDuty escalation and asset quarantine for critical alerts, plus a full audit trail -- deliberately narrow, no auto-patching or network changes."
        ),
      ],
      details: [
        createDetail("Monitoring Capabilities", [
          "Metrics, logs, and traces correlation (exemplars, derived fields, trace links)",
          "Golden-signal (RED) dashboards per service",
          "Statistical (3-sigma baseline) anomaly detection",
          "Real-time alerting via Slack, PagerDuty, webhook, and email",
        ]),
        createDetail("Operational Intelligence", [
          "A unified incident timeline merging deploys, findings, and alert history",
          "Automatic PagerDuty trigger + asset quarantine for critical alerts",
          "Full audit trail of every automated and manual response action",
          "Dashboard visibility per tenant, embedded in your own portal",
        ]),
      ],
      ctaLabel: "Enable Security Monitoring",
      ctaGradient: "from-indigo-600 to-blue-600",
    },
    { backHref: "/#services", backLabel: "Back to Platform" }
  ),
  createSectionPage(
    {
      path: "/threat-intelligence",
      name: "Threat Intelligence",
      description: "Open CVE and indicator-of-compromise feeds, correlated against your own tracked infrastructure -- refreshed every 6 hours.",
      icon: AlertTriangle,
      iconBg: "bg-gradient-to-br from-purple-500 to-purple-600",
      cards: [
        createPageCard(
          Shield,
          "NVD CVE Feed",
          "Recent critical/high-severity CVEs pulled directly from NIST's National Vulnerability Database."
        ),
        createPageCard(
          Eye,
          "ThreatFox IOC Feed",
          "Recently reported malicious IPs and domains from abuse.ch's ThreatFox project."
        ),
        createPageCard(
          Lock,
          "Asset Correlation",
          "Your tracked asset inventory is checked against known-bad indicators automatically."
        ),
      ],
      details: [
        createDetail("Intelligence Sources", [
          "NIST NVD (CVE records, synced every 6 hours)",
          "ThreatFox (abuse.ch) indicator-of-compromise feed",
          "Both are free, open feeds -- not a proprietary or premium data source",
          "1,400+ CVEs and 17,000+ indicators tracked as of this writing",
        ]),
        createDetail("What this isn't", [
          "Not a global/proprietary premium threat-intelligence service",
          "No threat-actor profiling or predictive attack modeling",
          "No SIEM/XDR integration today",
        ]),
      ],
      ctaLabel: "Explore Threat Intelligence",
      ctaGradient: "from-purple-600 to-violet-600",
    },
    { backHref: "/#services", backLabel: "Back to Platform" }
  ),
  createSectionPage(
    {
      path: "/asset-discovery",
      name: "Asset Inventory & Threat Correlation",
      description:
        "A tracked inventory of your infrastructure, automatically checked against live threat-intelligence feeds.",
      icon: Database,
      iconBg: "bg-gradient-to-br from-emerald-500 to-emerald-600",
      cards: [
        createPageCard(
          Database,
          "Asset Inventory",
          "A maintained inventory of hosts, IPs, and criticality -- the foundation both threat correlation and compliance evidence build on."
        ),
        createPageCard(
          Search,
          "Automatic Threat Correlation",
          "Every tracked asset is checked against the live NVD/ThreatFox feeds for known-bad indicators."
        ),
        createPageCard(
          FileText,
          "Security Case Workflow",
          "Findings and flagged assets flow into a real case-management workflow with an audit trail."
        ),
      ],
      details: [
        createDetail("What's real today", [
          "Manually maintained asset inventory (hostname, IP, OS, criticality)",
          "Automatic correlation against threat-intel feeds",
          "Security case and alert workflow tied to flagged assets",
        ]),
        createDetail("Honest scope notes", [
          "Asset entry is manual today -- there is no automated network/cloud discovery yet",
          "No Shadow IT or IoT/OT device discovery",
          "Auto-discovery is a roadmap item, not a shipped feature",
        ]),
      ],
      ctaLabel: "Start Tracking Assets",
      ctaGradient: "from-emerald-600 to-teal-600",
    },
    { backHref: "/#services", backLabel: "Back to Platform" }
  ),
  createSectionPage(
    {
      path: "/cloud-security",
      name: "Infrastructure Monitoring",
      description:
        "Kubernetes-native, cloud-agnostic deployment -- runs on any cluster, plus on-prem VMware/vCenter monitoring. No cloud lock-in.",
      icon: Cloud,
      iconBg: "bg-gradient-to-br from-cyan-500 to-cyan-600",
      cards: [
        createPageCard(
          Cloud,
          "Kubernetes-Native",
          "Deploys on any Kubernetes cluster -- kind, k3d, minikube, or a real production cluster. No cloud account required."
        ),
        createPageCard(
          Shield,
          "Cloud-Agnostic",
          "No dependency on any single cloud provider's managed services -- runs the same way everywhere."
        ),
        createPageCard(
          Award,
          "On-Prem & VMware Monitoring",
          "vCenter/VMware infrastructure monitoring for on-premises environments, alongside your Kubernetes workloads."
        ),
      ],
      details: [
        createDetail("What's real today", [
          "Deploys on any Kubernetes cluster via a single reproducible script",
          "Cluster resource usage, node health, and workload dashboards",
          "On-prem VMware/vCenter infrastructure monitoring",
          "No cloud vendor lock-in -- self-hosted, cluster-agnostic",
        ]),
        createDetail("What this isn't", [
          "Not multi-cloud security posture management (CSPM) across AWS/Azure/GCP",
          "Not a container image or API-gateway vulnerability scanner",
          "Not an infrastructure-as-code policy engine",
        ]),
      ],
      ctaLabel: "See Infrastructure Monitoring",
      ctaGradient: "from-cyan-600 to-blue-600",
    },
    { backHref: "/#services", backLabel: "Back to Platform" }
  ),
  createSectionPage(
    {
      path: "/incident-response",
      name: "Incident Response",
      description: "A unified timeline correlating deploys, findings, and alerts -- with scoped, safe automated response actions and a full audit trail.",
      icon: Lock,
      iconBg: "bg-gradient-to-br from-rose-500 to-rose-600",
      cards: [
        createPageCard(
          AlertTriangle,
          "Automated PagerDuty Triggers",
          "Critical security alerts automatically fire a PagerDuty incident when a routing key is configured."
        ),
        createPageCard(
          FileText,
          "Asset Quarantine",
          "A critical alert can automatically quarantine the asset it references -- a scoped, reversible action, fully logged."
        ),
        createPageCard(
          Shield,
          "Full Audit Trail",
          "Every automated and manual response action is recorded, closing the loop for compliance evidence too."
        ),
      ],
      details: [
        createDetail("What's real today", [
          "Incident timeline merging deploy markers, findings, and alert fire/resolve history",
          "Automatic PagerDuty trigger for critical security alerts",
          "Automatic asset quarantine for critical alerts",
          "A scripted \"revoke this API key\" manual action",
          "A full audit trail of every action, automated or manual",
        ]),
        createDetail("What this isn't", [
          "No auto-patching or automated firewall/network changes",
          "No digital forensics tooling",
          "No broader playbook automation beyond the actions above",
        ]),
      ],
      ctaLabel: "Launch Incident Response",
      ctaGradient: "from-rose-600 to-pink-600",
    },
    { backHref: "/#services", backLabel: "Back to Platform" }
  ),
];

export const solutionPages: SectionPageData[] = [
  createSectionPage(
    {
      path: "/enterprise-security",
      name: "Enterprise Security",
      description:
        "Multi-tenant infrastructure monitoring and compliance readiness for organizations managing several environments or business units.",
      icon: Shield,
      iconBg: "bg-gradient-to-br from-blue-600 to-indigo-600",
      cards: [
        createPageCard(
          Shield,
          "Role-Based Access",
          "Admin/editor/viewer roles per tenant, with per-tenant Grafana dashboard access."
        ),
        createPageCard(
          Lock,
          "Compliance Readiness",
          "SOC 2, ISO 27001, and GDPR readiness tracking with evidence collection, not a certification."
        ),
        createPageCard(
          Cloud,
          "Kubernetes-Native",
          "Self-hosted, cloud-agnostic infrastructure monitoring across every environment you run."
        ),
      ],
      details: [
        createDetail("Enterprise Capabilities", [
          "Statistical anomaly detection on golden signals",
          "Compliance readiness tracking with evidence collection",
          "Terraform provider for dashboards and alert rules as code",
          "Per-tenant SSO via OIDC",
          "Usage and cost analytics",
        ]),
        createDetail("Business Assurance", [
          "A unified incident timeline for internal reporting",
          "Full audit trail on every automated response action",
          "Slack, PagerDuty, webhook, and email alert routing",
        ]),
      ],
      ctaLabel: "Secure Your Enterprise",
      ctaGradient: "from-blue-700 to-slate-700",
    },
    { backHref: "/#solutions", backLabel: "Back to Solutions" }
  ),
  createSectionPage(
    {
      path: "/smb-protection",
      name: "SMB Protection",
      description:
        "Essential infrastructure monitoring and security findings for small and medium businesses, with a self-serve setup and a free tier.",
      icon: Briefcase,
      iconBg: "bg-gradient-to-br from-emerald-500 to-emerald-600",
      cards: [
        createPageCard(
          DollarSign,
          "Free to Start",
          "A genuine free tier with real ingestion headroom -- no credit card required to try the full platform."
        ),
        createPageCard(
          Shield,
          "Essential Monitoring",
          "Golden-signal dashboards, threat-intel correlation, and real-time alerting out of the box."
        ),
        createPageCard(
          Clock,
          "Self-Serve Setup",
          "A single install command connects your infrastructure -- no sales call required to get started."
        ),
      ],
      details: [
        createDetail("Core Protection", [
          "Threat-intel correlation against your tracked assets",
          "Real-time infrastructure monitoring",
          "SOC 2 / ISO 27001 / GDPR readiness tracking",
          "Self-serve signup and dashboard access",
        ]),
        createDetail("Support & Service", [
          "Email support",
          "Self-service portal with usage visibility",
          "Documented self-serve onboarding",
        ]),
      ],
      ctaLabel: "Start SMB Protection",
      ctaGradient: "from-emerald-600 to-green-600",
    },
    { backHref: "/#solutions", backLabel: "Back to Solutions" }
  ),
  createSectionPage(
    {
      path: "/cloud-native-security",
      name: "Kubernetes-Native Monitoring",
      description:
        "Deploys directly on your Kubernetes cluster -- cluster resource usage, node health, and workload visibility, with no cloud lock-in.",
      icon: Cloud,
      iconBg: "bg-gradient-to-br from-slate-500 to-slate-700",
      cards: [
        createPageCard(
          Cloud,
          "Runs On Your Cluster",
          "Deploys via a single script onto any Kubernetes cluster -- kind, k3d, minikube, or production."
        ),
        createPageCard(
          Shield,
          "Cluster Visibility",
          "Node health, resource usage, and workload dashboards built on real cluster metrics."
        ),
        createPageCard(
          Target,
          "Cloud-Agnostic",
          "No dependency on any one cloud provider's managed services."
        ),
      ],
      details: [
        createDetail("What's real today", [
          "Kubernetes cluster deployment, cloud-agnostic",
          "Node health and resource-usage dashboards",
          "Kube-state-metrics-based workload visibility",
          "Correlated metrics/logs/traces for workloads running on the cluster",
        ]),
        createDetail("What this isn't", [
          "Not a container image vulnerability scanner",
          "Not an API-gateway or runtime policy enforcement product",
          "Not an infrastructure-as-code security gate",
        ]),
      ],
      ctaLabel: "Monitor Your Cluster",
      ctaGradient: "from-slate-600 to-slate-800",
    },
    { backHref: "/#solutions", backLabel: "Back to Solutions" }
  ),
  createSectionPage(
    {
      path: "/compliance-management",
      name: "Compliance Management",
      description:
        "Internal SOC 2, ISO 27001, and GDPR readiness tracking with evidence collection -- built to prepare you for an audit, not to replace one.",
      icon: FileText,
      iconBg: "bg-gradient-to-br from-teal-500 to-teal-600",
      cards: [
        createPageCard(
          FileText,
          "Control Tracking",
          "SOC 2 (17 controls), ISO 27001 (16 controls), and GDPR (13 controls) readiness, tracked per tenant."
        ),
        createPageCard(
          Globe,
          "Auto + Manual Assessment",
          "Some controls are automatically checked against real platform state (RBAC in use, encryption in transit, alerting configured); others need manual evidence."
        ),
        createPageCard(
          Shield,
          "Evidence Collection",
          "Upload and track evidence per control, building a real audit trail over time."
        ),
      ],
      details: [
        createDetail("Compliance Workflow", [
          "Per-control status: not started, in progress, implemented, or not applicable",
          "Auto-assessed controls upgrade automatically as your real setup changes",
          "Evidence upload per control",
          "Readiness percentage computed from real control status",
        ]),
        createDetail("Honest scope", [
          "This is an internal readiness tool -- it is not a certification or an audit",
          "Covers SOC 2, ISO 27001, and GDPR only (not HIPAA or PCI-DSS)",
          "A real external auditor is still required for actual certification",
        ]),
      ],
      ctaLabel: "Start Compliance Tracking",
      ctaGradient: "from-teal-600 to-cyan-600",
    },
    { backHref: "/#solutions", backLabel: "Back to Solutions" }
  ),
];

export const companyPages: NavLink[] = [
  { label: "About Us", path: "/about-us" },
  { label: "Careers", path: "/careers" },
  { label: "News & Events", path: "/news-events" },
  { label: "Partner Program", path: "/partner-program" },
  { label: "Contact", path: "/contact" },
];

export const footerPlatformLinks = platformPages.map((page) => ({ label: page.name, path: page.path }));
export const footerSolutionLinks = solutionPages.map((page) => ({ label: page.name, path: page.path }));

export const platformNavLinks = platformPages.map((page) => ({ label: page.name, path: page.path }));
export const solutionNavLinks = solutionPages.map((page) => ({ label: page.name, path: page.path }));
export const companyNavLinks = [...companyPages];
