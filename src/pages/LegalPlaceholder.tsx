import { ArrowLeft } from "lucide-react";
import { Link } from "react-router-dom";
import PageShell from "@/components/PageShell";

interface LegalPlaceholderProps {
  title: string;
}

// These three pages (Privacy Policy / Terms of Service / Cookie Policy)
// previously had no route at all -- the footer linked to a literal "#".
// Real legal text needs to come from counsel, not be invented here, so
// this is an honest placeholder (a real, working page) rather than
// fabricated policy language standing in as if it were final.
const LegalPlaceholder = ({ title }: LegalPlaceholderProps) => {
  return (
    <PageShell>
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="max-w-3xl mx-auto">
          <Link to="/" className="inline-flex items-center text-cyan-600 hover:text-cyan-700 mb-8">
            <ArrowLeft className="h-4 w-4 mr-2" />
            Back to Home
          </Link>
          <h1 className="text-4xl font-bold text-gray-900 mb-6">{title}</h1>
          <p className="text-lg text-gray-600 leading-relaxed">
            This page is being finalized. In the meantime, reach out to{" "}
            <a href="mailto:security@pellucid.app" className="text-cyan-600 hover:text-cyan-700 underline">
              security@pellucid.app
            </a>{" "}
            with any questions about our {title.toLowerCase()}.
          </p>
        </div>
      </div>
    </PageShell>
  );
};

export default LegalPlaceholder;
