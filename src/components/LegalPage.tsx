import { type PropsWithChildren } from "react";
import { ArrowLeft } from "lucide-react";
import { Link } from "react-router-dom";
import PageShell from "@/components/PageShell";

interface LegalPageProps {
  title: string;
}

// Shared chrome for the three real legal pages (Privacy/Terms/Cookie).
// Content is accurate, generic boilerplate describing what this product
// actually does -- not fabricated certifications, SLAs, or compliance
// claims -- but it's still a draft, not counsel-reviewed text, so every
// page says so plainly rather than presenting itself as final.
const LegalPage = ({ title, children }: PropsWithChildren<LegalPageProps>) => {
  return (
    <PageShell>
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="max-w-3xl mx-auto">
          <Link to="/" className="inline-flex items-center text-cyan-600 hover:text-cyan-700 mb-8">
            <ArrowLeft className="h-4 w-4 mr-2" />
            Back to Home
          </Link>
          <h1 className="text-4xl font-bold text-gray-900 mb-2">{title}</h1>
          <p className="text-sm text-gray-500 mb-8">Last updated: draft, pending legal review -- not yet final.</p>
          <div className="prose prose-slate max-w-none space-y-6 text-gray-700 leading-relaxed">
            {children}
          </div>
          <p className="mt-12 text-sm text-gray-500 border-t pt-6">
            Questions about this {title.toLowerCase()}? Contact{" "}
            <a href="mailto:security@pellucid.app" className="text-cyan-600 hover:text-cyan-700 underline">
              security@pellucid.app
            </a>.
          </p>
        </div>
      </div>
    </PageShell>
  );
};

export default LegalPage;
