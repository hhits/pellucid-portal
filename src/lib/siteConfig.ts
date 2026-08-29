import type { LucideIcon } from "lucide-react";
import {
  Activity,
  AlertTriangle,
  ArrowRight,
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
  Users,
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
  {
    path: "/vulnerability-management",
    name: "Vulnerability Management",
    title: "Vulnerability Management",
    description: "Comprehensive vulnerability assessment with prioritized remediation guidance and compliance reporting to keep your infrastructure secure.",
    icon: Shield,
    iconBg: "bg-gradient-to-br from-blue-500 to-blue-600",
    backHref: "/#services",
    backLabel: "Back to Platform",
    cards: [
      {
        icon: CheckCircle,
        title: "Automated Scanning",
        description: "Continuous 24/7 vulnerability scanning across your entire infrastructure with minimal performance impact.",
      },
      {
        icon: Clock,
        title: "Risk Prioritization",
        description: "Intelligent risk scoring that prioritizes vulnerabilities based on your specific environment and business impact.",
      },
      {
        icon: FileText,
        title: "Compliance Readiness Tracking",
        description: "Track SOC 2, ISO 27001, and GDPR control readiness with evidence collection -- an internal readiness tool, not a certification or audit.",
      },
    ],
    details: [
      {
        heading: "Advanced Scanning Capabilities",
        items: [
          "Network and application vulnerability scanning",
          "Container and cloud infrastructure assessment",
          "Zero-day vulnerability detection",
          "Configuration and patch management",
          "Integration with CI/CD pipelines",
        ],
      },
      {
        heading: "Intelligent Remediation",
        items: [
          "AI-powered risk assessment",
          "Automated patch deployment",
          "Custom remediation workflows",
          "Integration with ticketing systems",
          "Progress tracking and analytics",
        ],
      },
    ],
    ctaLabel: "Get Started with Vulnerability Management",
    ctaGradient: "from-blue-600 to-indigo-600",
  },
  {
    path: "/security-monitoring",
    name: "Security Monitoring",
    title: "Security Monitoring",
    description: "Real-time threat detection with advanced analytics and machine learning-powered insights.",
    icon: Activity,
    iconBg: "bg-gradient-to-br from-indigo-500 to-indigo-600",
    backHref: "/#services",
    backLabel: "Back to Platform",
    cards: [
      {
        icon: Shield,
        title: "24/7 Monitoring",
        description: "Continuous infrastructure monitoring to detect suspicious behavior and anomalies in real time.",
      },
      {
        icon: AlertTriangle,
        title: "Advanced Analytics",
        description: "Machine learning-powered detection to reduce false positives and surface the highest-risk incidents.",
      },
      {
        icon: Eye,
        title: "Proactive Alerts",
        description: "Instant notifications and customizable alerting workflows for your security operations team.",
      },
    ],
    details: [
      {
        heading: "Monitoring Capabilities",
        items: [
          "Real-time anomaly detection",
          "Endpoint and network visibility",
          "Threat correlation and prioritization",
          "Alert orchestration",
          "Historical incident analysis",
        ],
      },
      {
        heading: "Operational Intelligence",
        items: [
          "Dashboard visibility",
          "Custom alert policies",
          "Incident tracking",
          "SOC-friendly workflows",
          "Executive reporting",
        ],
      },
    ],
    ctaLabel: "Enable Security Monitoring",
    ctaGradient: "from-indigo-600 to-blue-600",
  },
  {
    path: "/threat-intelligence",
    name: "Threat Intelligence",
    title: "Threat Intelligence",
    description: "Global threat intelligence feeds with custom analysis tailored to your infrastructure.",
    icon: AlertTriangle,
    iconBg: "bg-gradient-to-br from-purple-500 to-purple-600",
    backHref: "/#services",
    backLabel: "Back to Platform",
    cards: [
      {
        icon: Shield,
        title: "Threat Feeds",
        description: "Integration with global intelligence sources for the latest indicators of compromise.",
      },
      {
        icon: Eye,
        title: "Contextual Analysis",
        description: "Tailored intelligence that matches your technology stack and threat profile.",
      },
      {
        icon: Lock,
        title: "Predictive Defense",
        description: "Proactive alerts and recommendations to reduce exposure before attacks escalate.",
      },
    ],
    details: [
      {
        heading: "Intelligence Services",
        items: [
          "Global indicator feeds",
          "Tactical threat alerts",
          "Custom attack analysis",
          "Industry-specific reporting",
          "Threat actor profiling",
        ],
      },
      {
        heading: "Security Integration",
        items: [
          "Security orchestration",
          "SIEM and XDR support",
          "Automated response rules",
          "Vulnerability correlation",
          "Executive summaries",
        ],
      },
    ],
    ctaLabel: "Explore Threat Intelligence",
    ctaGradient: "from-purple-600 to-violet-600",
  },
  {
    path: "/asset-discovery",
    name: "Asset Discovery",
    title: "Asset Discovery",
    description: "Complete visibility across hybrid and multi-cloud environments with automated asset tracking and lifecycle management.",
    icon: Database,
    iconBg: "bg-gradient-to-br from-emerald-500 to-emerald-600",
    backHref: "/#services",
    backLabel: "Back to Platform",
    cards: [
      {
        icon: Search,
        title: "Auto-discovery",
        description: "Automated discovery of all IT assets across your network, cloud, and hybrid environments.",
      },
      {
        icon: Database,
        title: "Asset Inventory",
        description: "Comprehensive asset database with detailed information, dependencies, and security posture.",
      },
      {
        icon: FileText,
        title: "Lifecycle Management",
        description: "Track asset lifecycle from deployment to decommission with automated change detection.",
      },
    ],
    details: [
      {
        heading: "Discovery Capabilities",
        items: [
          "Network scanning and enumeration",
          "Cloud resource discovery",
          "Container and microservice mapping",
          "Shadow IT identification",
          "IoT and OT device discovery",
        ],
      },
      {
        heading: "Asset Management",
        items: [
          "Real-time asset tracking",
          "Dependency mapping",
          "Configuration management",
          "Compliance tracking",
          "Risk assessment integration",
        ],
      },
    ],
    ctaLabel: "Start Asset Discovery",
    ctaGradient: "from-emerald-600 to-teal-600",
  },
  {
    path: "/cloud-security",
    name: "Cloud Security",
    title: "Cloud Security",
    description: "Multi-cloud security posture management with configuration monitoring and compliance automation for modern cloud infrastructure.",
    icon: Cloud,
    iconBg: "bg-gradient-to-br from-cyan-500 to-cyan-600",
    backHref: "/#services",
    backLabel: "Back to Platform",
    cards: [
      {
        icon: Cloud,
        title: "Multi-cloud Support",
        description: "Unified security management across AWS, Azure, Google Cloud, and hybrid environments.",
      },
      {
        icon: Shield,
        title: "CSPM",
        description: "Cloud Security Posture Management with continuous configuration assessment and remediation.",
      },
      {
        icon: Award,
        title: "DevSecOps Integration",
        description: "Seamless integration with DevOps workflows and CI/CD pipelines for security automation.",
      },
    ],
    details: [
      {
        heading: "Security Capabilities",
        items: [
          "Cloud workload protection",
          "Container security scanning",
          "API security monitoring",
          "Data encryption management",
          "Identity and access management",
        ],
      },
      {
        heading: "Compliance & Governance",
        items: [
          "Automated compliance monitoring",
          "Policy enforcement",
          "Resource governance",
          "Cost optimization",
          "Audit trail management",
        ],
      },
    ],
    ctaLabel: "Secure Your Cloud",
    ctaGradient: "from-cyan-600 to-blue-600",
  },
  {
    path: "/incident-response",
    name: "Incident Response",
    title: "Incident Response",
    description: "Automated incident response with forensic analysis and guided remediation workflows.",
    icon: Lock,
    iconBg: "bg-gradient-to-br from-rose-500 to-rose-600",
    backHref: "/#services",
    backLabel: "Back to Platform",
    cards: [
      {
        icon: AlertTriangle,
        title: "Automated Response",
        description: "Rapid automated workflows to contain threats and reduce mean time to remediation.",
      },
      {
        icon: FileText,
        title: "Digital Forensics",
        description: "Comprehensive incident analysis and evidence collection for fast recovery.",
      },
      {
        icon: Shield,
        title: "Playbook Automation",
        description: "Built-in response playbooks to standardize and accelerate your security operations.",
      },
    ],
    details: [
      {
        heading: "Response Capabilities",
        items: [
          "Automated incident workflows",
          "Forensic data collection",
          "Threat containment",
          "Root cause analysis",
          "Post-incident reporting",
        ],
      },
      {
        heading: "Operational Readiness",
        items: [
          "Response playbooks",
          "Stakeholder communications",
          "Compliance-assisted recovery",
          "Cross-team collaboration",
          "Continuous improvement",
        ],
      },
    ],
    ctaLabel: "Launch Incident Response",
    ctaGradient: "from-rose-600 to-pink-600",
  },
];

export const solutionPages: SectionPageData[] = [
  {
    path: "/enterprise-security",
    name: "Enterprise Security",
    title: "Enterprise Security",
    description: "Adaptive security solutions designed for large organizations with high compliance and threat detection requirements.",
    icon: Shield,
    iconBg: "bg-gradient-to-br from-blue-600 to-indigo-600",
    backHref: "/#solutions",
    backLabel: "Back to Solutions",
    cards: [
      {
        icon: Shield,
        title: "Identity Protection",
        description: "Enterprise-grade identity security with access controls and threat monitoring.",
      },
      {
        icon: Lock,
        title: "Governance",
        description: "Policy-driven controls and compliance automation for complex environments.",
      },
      {
        icon: Cloud,
        title: "Hybrid Visibility",
        description: "Security coverage across on-prem, cloud, and hybrid infrastructure.",
      },
    ],
    details: [
      {
        heading: "Enterprise Capabilities",
        items: [
          "Advanced threat detection",
          "Compliance automation",
          "Scalable deployment",
          "Centralized security operations",
          "Risk management dashboards",
        ],
      },
      {
        heading: "Business Assurance",
        items: [
          "Executive reporting",
          "Incident readiness",
          "Third-party integrations",
          "Service-level controls",
          "Continuous improvement",
        ],
      },
    ],
    ctaLabel: "Secure Your Enterprise",
    ctaGradient: "from-blue-700 to-slate-700",
  },
  {
    path: "/smb-protection",
    name: "SMB Protection",
    title: "SMB Protection",
    description: "Essential security solutions designed for small and medium businesses with streamlined management and cost-effective protection.",
    icon: Briefcase,
    iconBg: "bg-gradient-to-br from-emerald-500 to-emerald-600",
    backHref: "/#solutions",
    backLabel: "Back to Solutions",
    cards: [
      {
        icon: DollarSign,
        title: "Cost-Effective",
        description: "Affordable security solutions that fit your budget without compromising on protection.",
      },
      {
        icon: Shield,
        title: "Essential Security",
        description: "Core security features including vulnerability scanning and threat monitoring.",
      },
      {
        icon: Clock,
        title: "Quick Setup",
        description: "Easy deployment and management with minimal IT resources required.",
      },
    ],
    details: [
      {
        heading: "Core Protection",
        items: [
          "Essential vulnerability scanning",
          "24/7 security monitoring",
          "Basic compliance templates",
          "Monthly security reports",
          "Email security protection",
        ],
      },
      {
        heading: "Support & Service",
        items: [
          "Email & chat support",
          "Self-service portal",
          "Quick setup assistance",
          "Basic training resources",
          "Community support access",
        ],
      },
    ],
    ctaLabel: "Start SMB Protection",
    ctaGradient: "from-emerald-600 to-green-600",
  },
  {
    path: "/cloud-native-security",
    name: "Cloud-Native Security",
    title: "Cloud-Native Security",
    description: "Security architecture built for cloud-native applications and container platforms with automated protection and compliance.",
    icon: Cloud,
    iconBg: "bg-gradient-to-br from-slate-500 to-slate-700",
    backHref: "/#solutions",
    backLabel: "Back to Solutions",
    cards: [
      {
        icon: Cloud,
        title: "Container Security",
        description: "Visibility and protection for containers, Kubernetes, and serverless workloads.",
      },
      {
        icon: Shield,
        title: "Runtime Protection",
        description: "Continuous runtime defense against application-layer threats.",
      },
      {
        icon: Target,
        title: "DevSecOps Integration",
        description: "Security checks baked into cloud-native build and deployment pipelines.",
      },
    ],
    details: [
      {
        heading: "Cloud-Native Capabilities",
        items: [
          "Kubernetes security",
          "Container vulnerability scanning",
          "API gateway protection",
          "Infrastructure as code checks",
          "Runtime policy enforcement",
        ],
      },
      {
        heading: "Developer-Friendly",
        items: [
          "CI/CD integration",
          "Automated security gates",
          "Shift-left testing",
          "Configuration drift detection",
          "Developer collaboration tools",
        ],
      },
    ],
    ctaLabel: "Protect Cloud-Native Apps",
    ctaGradient: "from-slate-600 to-slate-800",
  },
  {
    path: "/compliance-management",
    name: "Compliance Management",
    title: "Compliance Management",
    description: "Compliance management solutions to streamline reporting, policy enforcement, and audit readiness.",
    icon: FileText,
    iconBg: "bg-gradient-to-br from-teal-500 to-teal-600",
    backHref: "/#solutions",
    backLabel: "Back to Solutions",
    cards: [
      {
        icon: FileText,
        title: "Audit Ready",
        description: "Automated compliance reports and audit-ready documentation for your security team.",
      },
      {
        icon: Globe,
        title: "Policy Enforcement",
        description: "Centralized policy management across teams, cloud, and hybrid environments.",
      },
      {
        icon: Shield,
        title: "Risk Controls",
        description: "Continuous control monitoring to keep your compliance posture up to date.",
      },
    ],
    details: [
      {
        heading: "Compliance Workflow",
        items: [
          "Policy definition and enforcement",
          "Continuous control monitoring",
          "Automated reporting",
          "Risk assessment dashboards",
          "Audit trail management",
        ],
      },
      {
        heading: "Governance Enablement",
        items: [
          "Role-based controls",
          "Evidence collection",
          "Regulatory mapping",
          "Stakeholder reporting",
          "Continuous improvement",
        ],
      },
    ],
    ctaLabel: "Start Compliance Management",
    ctaGradient: "from-teal-600 to-cyan-600",
  },
];

export const companyPages: NavLink[] = [
  { label: "About Us", path: "/about-us" },
  { label: "Careers", path: "/careers" },
  { label: "News & Events", path: "/news-events" },
  { label: "Partner Program", path: "/partner-program" },
  { label: "Contact", path: "/contact" },
];

export const platformNavLinks = platformPages.map((page) => ({ label: page.name, path: page.path }));
export const solutionNavLinks = solutionPages.map((page) => ({ label: page.name, path: page.path }));
export const companyNavLinks = [...companyPages];
