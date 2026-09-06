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
  { label: "Trust", id: "trust" },
  { label: "Solutions", id: "solutions" },
  { label: "Resources", id: "services" },
  { label: "Contact", id: "contact" },
];

export const platformPages: SectionPageData[] = [
  createSectionPage(
    {
      path: "/vulnerability-management",
      name: "Vulnerability Management",
      description:
        "Comprehensive vulnerability assessment with prioritized remediation guidance and compliance reporting to keep your infrastructure secure.",
      icon: Shield,
      iconBg: "bg-gradient-to-br from-blue-500 to-blue-600",
      cards: [
        createPageCard(
          CheckCircle,
          "Automated Scanning",
          "Continuous 24/7 vulnerability scanning across your entire infrastructure with minimal performance impact."
        ),
        createPageCard(
          Clock,
          "Risk Prioritization",
          "Intelligent risk scoring that prioritizes vulnerabilities based on your specific environment and business impact."
        ),
        createPageCard(
          FileText,
          "Compliance Readiness Tracking",
          "Track SOC 2, ISO 27001, and GDPR control readiness with evidence collection -- an internal readiness tool, not a certification or audit."
        ),
      ],
      details: [
        createDetail("Advanced Scanning Capabilities", [
          "Network and application vulnerability scanning",
          "Container and cloud infrastructure assessment",
          "Zero-day vulnerability detection",
          "Configuration and patch management",
          "Integration with CI/CD pipelines",
        ]),
        createDetail("Intelligent Remediation", [
          "AI-powered risk assessment",
          "Automated patch deployment",
          "Custom remediation workflows",
          "Integration with ticketing systems",
          "Progress tracking and analytics",
        ]),
      ],
      ctaLabel: "Get Started with Vulnerability Management",
      ctaGradient: "from-blue-600 to-indigo-600",
    },
    { backHref: "/#services", backLabel: "Back to Platform" }
  ),
  createSectionPage(
    {
      path: "/security-monitoring",
      name: "Security Monitoring",
      description: "Real-time threat detection with advanced analytics and machine learning-powered insights.",
      icon: Activity,
      iconBg: "bg-gradient-to-br from-indigo-500 to-indigo-600",
      cards: [
        createPageCard(
          Shield,
          "24/7 Monitoring",
          "Continuous infrastructure monitoring to detect suspicious behavior and anomalies in real time."
        ),
        createPageCard(
          AlertTriangle,
          "Advanced Analytics",
          "Machine learning-powered detection to reduce false positives and surface the highest-risk incidents."
        ),
        createPageCard(
          Eye,
          "Proactive Alerts",
          "Instant notifications and customizable alerting workflows for your security operations team."
        ),
      ],
      details: [
        createDetail("Monitoring Capabilities", [
          "Real-time anomaly detection",
          "Endpoint and network visibility",
          "Threat correlation and prioritization",
          "Alert orchestration",
          "Historical incident analysis",
        ]),
        createDetail("Operational Intelligence", [
          "Dashboard visibility",
          "Custom alert policies",
          "Incident tracking",
          "SOC-friendly workflows",
          "Executive reporting",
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
      description: "Global threat intelligence feeds with custom analysis tailored to your infrastructure.",
      icon: AlertTriangle,
      iconBg: "bg-gradient-to-br from-purple-500 to-purple-600",
      cards: [
        createPageCard(
          Shield,
          "Threat Feeds",
          "Integration with global intelligence sources for the latest indicators of compromise."
        ),
        createPageCard(
          Eye,
          "Contextual Analysis",
          "Tailored intelligence that matches your technology stack and threat profile."
        ),
        createPageCard(
          Lock,
          "Predictive Defense",
          "Proactive alerts and recommendations to reduce exposure before attacks escalate."
        ),
      ],
      details: [
        createDetail("Intelligence Services", [
          "Global indicator feeds",
          "Tactical threat alerts",
          "Custom attack analysis",
          "Industry-specific reporting",
          "Threat actor profiling",
        ]),
        createDetail("Security Integration", [
          "Security orchestration",
          "SIEM and XDR support",
          "Automated response rules",
          "Vulnerability correlation",
          "Executive summaries",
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
      name: "Asset Discovery",
      description:
        "Complete visibility across hybrid and multi-cloud environments with automated asset tracking and lifecycle management.",
      icon: Database,
      iconBg: "bg-gradient-to-br from-emerald-500 to-emerald-600",
      cards: [
        createPageCard(
          Search,
          "Auto-discovery",
          "Automated discovery of all IT assets across your network, cloud, and hybrid environments."
        ),
        createPageCard(
          Database,
          "Asset Inventory",
          "Comprehensive asset database with detailed information, dependencies, and security posture."
        ),
        createPageCard(
          FileText,
          "Lifecycle Management",
          "Track asset lifecycle from deployment to decommission with automated change detection."
        ),
      ],
      details: [
        createDetail("Discovery Capabilities", [
          "Network scanning and enumeration",
          "Cloud resource discovery",
          "Container and microservice mapping",
          "Shadow IT identification",
          "IoT and OT device discovery",
        ]),
        createDetail("Asset Management", [
          "Real-time asset tracking",
          "Dependency mapping",
          "Configuration management",
          "Compliance tracking",
          "Risk assessment integration",
        ]),
      ],
      ctaLabel: "Start Asset Discovery",
      ctaGradient: "from-emerald-600 to-teal-600",
    },
    { backHref: "/#services", backLabel: "Back to Platform" }
  ),
  createSectionPage(
    {
      path: "/cloud-security",
      name: "Cloud Security",
      description:
        "Multi-cloud security posture management with configuration monitoring and compliance automation for modern cloud infrastructure.",
      icon: Cloud,
      iconBg: "bg-gradient-to-br from-cyan-500 to-cyan-600",
      cards: [
        createPageCard(
          Cloud,
          "Multi-cloud Support",
          "Unified security management across AWS, Azure, Google Cloud, and hybrid environments."
        ),
        createPageCard(
          Shield,
          "CSPM",
          "Cloud Security Posture Management with continuous configuration assessment and remediation."
        ),
        createPageCard(
          Award,
          "DevSecOps Integration",
          "Seamless integration with DevOps workflows and CI/CD pipelines for security automation."
        ),
      ],
      details: [
        createDetail("Security Capabilities", [
          "Cloud workload protection",
          "Container security scanning",
          "API security monitoring",
          "Data encryption management",
          "Identity and access management",
        ]),
        createDetail("Compliance & Governance", [
          "Automated compliance monitoring",
          "Policy enforcement",
          "Resource governance",
          "Cost optimization",
          "Audit trail management",
        ]),
      ],
      ctaLabel: "Secure Your Cloud",
      ctaGradient: "from-cyan-600 to-blue-600",
    },
    { backHref: "/#services", backLabel: "Back to Platform" }
  ),
  createSectionPage(
    {
      path: "/incident-response",
      name: "Incident Response",
      description: "Automated incident response with forensic analysis and guided remediation workflows.",
      icon: Lock,
      iconBg: "bg-gradient-to-br from-rose-500 to-rose-600",
      cards: [
        createPageCard(
          AlertTriangle,
          "Automated Response",
          "Rapid automated workflows to contain threats and reduce mean time to remediation."
        ),
        createPageCard(
          FileText,
          "Digital Forensics",
          "Comprehensive incident analysis and evidence collection for fast recovery."
        ),
        createPageCard(
          Shield,
          "Playbook Automation",
          "Built-in response playbooks to standardize and accelerate your security operations."
        ),
      ],
      details: [
        createDetail("Response Capabilities", [
          "Automated incident workflows",
          "Forensic data collection",
          "Threat containment",
          "Root cause analysis",
          "Post-incident reporting",
        ]),
        createDetail("Operational Readiness", [
          "Response playbooks",
          "Stakeholder communications",
          "Compliance-assisted recovery",
          "Cross-team collaboration",
          "Continuous improvement",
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
        "Adaptive security solutions designed for large organizations with high compliance and threat detection requirements.",
      icon: Shield,
      iconBg: "bg-gradient-to-br from-blue-600 to-indigo-600",
      cards: [
        createPageCard(
          Shield,
          "Identity Protection",
          "Enterprise-grade identity security with access controls and threat monitoring."
        ),
        createPageCard(
          Lock,
          "Governance",
          "Policy-driven controls and compliance automation for complex environments."
        ),
        createPageCard(
          Cloud,
          "Hybrid Visibility",
          "Security coverage across on-prem, cloud, and hybrid infrastructure."
        ),
      ],
      details: [
        createDetail("Enterprise Capabilities", [
          "Advanced threat detection",
          "Compliance automation",
          "Scalable deployment",
          "Centralized security operations",
          "Risk management dashboards",
        ]),
        createDetail("Business Assurance", [
          "Executive reporting",
          "Incident readiness",
          "Third-party integrations",
          "Service-level controls",
          "Continuous improvement",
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
        "Essential security solutions designed for small and medium businesses with streamlined management and cost-effective protection.",
      icon: Briefcase,
      iconBg: "bg-gradient-to-br from-emerald-500 to-emerald-600",
      cards: [
        createPageCard(
          DollarSign,
          "Cost-Effective",
          "Affordable security solutions that fit your budget without compromising on protection."
        ),
        createPageCard(
          Shield,
          "Essential Security",
          "Core security features including vulnerability scanning and threat monitoring."
        ),
        createPageCard(
          Clock,
          "Quick Setup",
          "Easy deployment and management with minimal IT resources required."
        ),
      ],
      details: [
        createDetail("Core Protection", [
          "Essential vulnerability scanning",
          "24/7 security monitoring",
          "Basic compliance templates",
          "Monthly security reports",
          "Email security protection",
        ]),
        createDetail("Support & Service", [
          "Email & chat support",
          "Self-service portal",
          "Quick setup assistance",
          "Basic training resources",
          "Community support access",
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
      name: "Cloud-Native Security",
      description:
        "Security architecture built for cloud-native applications and container platforms with automated protection and compliance.",
      icon: Cloud,
      iconBg: "bg-gradient-to-br from-slate-500 to-slate-700",
      cards: [
        createPageCard(
          Cloud,
          "Container Security",
          "Visibility and protection for containers, Kubernetes, and serverless workloads."
        ),
        createPageCard(
          Shield,
          "Runtime Protection",
          "Continuous runtime defense against application-layer threats."
        ),
        createPageCard(
          Target,
          "DevSecOps Integration",
          "Security checks baked into cloud-native build and deployment pipelines."
        ),
      ],
      details: [
        createDetail("Cloud-Native Capabilities", [
          "Kubernetes security",
          "Container vulnerability scanning",
          "API gateway protection",
          "Infrastructure as code checks",
          "Runtime policy enforcement",
        ]),
        createDetail("Developer-Friendly", [
          "CI/CD integration",
          "Automated security gates",
          "Shift-left testing",
          "Configuration drift detection",
          "Developer collaboration tools",
        ]),
      ],
      ctaLabel: "Protect Cloud-Native Apps",
      ctaGradient: "from-slate-600 to-slate-800",
    },
    { backHref: "/#solutions", backLabel: "Back to Solutions" }
  ),
  createSectionPage(
    {
      path: "/compliance-management",
      name: "Compliance Management",
      description:
        "Compliance management solutions to streamline reporting, policy enforcement, and audit readiness.",
      icon: FileText,
      iconBg: "bg-gradient-to-br from-teal-500 to-teal-600",
      cards: [
        createPageCard(
          FileText,
          "Audit Ready",
          "Automated compliance reports and audit-ready documentation for your security team."
        ),
        createPageCard(
          Globe,
          "Policy Enforcement",
          "Centralized policy management across teams, cloud, and hybrid environments."
        ),
        createPageCard(
          Shield,
          "Risk Controls",
          "Continuous control monitoring to keep your compliance posture up to date."
        ),
      ],
      details: [
        createDetail("Compliance Workflow", [
          "Policy definition and enforcement",
          "Continuous control monitoring",
          "Automated reporting",
          "Risk assessment dashboards",
          "Audit trail management",
        ]),
        createDetail("Governance Enablement", [
          "Role-based controls",
          "Evidence collection",
          "Regulatory mapping",
          "Stakeholder reporting",
          "Continuous improvement",
        ]),
      ],
      ctaLabel: "Start Compliance Management",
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
export const footerSolutionLinks = [
  { label: "Enterprise Security", path: "/enterprise-security" },
  { label: "SMB Protection", path: "/smb-protection" },
  { label: "Cloud-Native Security", path: "/cloud-native-security" },
  { label: "Compliance Management", path: "/compliance-management" },
  { label: "Incident Response", path: "/incident-response" },
];

export const platformNavLinks = platformPages.map((page) => ({ label: page.name, path: page.path }));
export const solutionNavLinks = solutionPages.map((page) => ({ label: page.name, path: page.path }));
export const companyNavLinks = [...companyPages];
