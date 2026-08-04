import { Link, useNavigate } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import PageShell from "@/components/PageShell";
import type { SectionPageData } from "@/lib/siteConfig";

interface SectionPageProps {
  page: SectionPageData;
}

const SectionPage = ({ page }: SectionPageProps) => {
  const navigate = useNavigate();

  const handleCTAClick = () => {
    navigate("/#contact");
  };

  return (
    <PageShell>
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="max-w-4xl mx-auto">
          <Link to={page.backHref} className="inline-flex items-center text-blue-600 hover:text-blue-800 mb-8">
            <span className="inline-flex items-center justify-center w-9 h-9 rounded-full bg-blue-100 text-blue-600 mr-2">←</span>
            {page.backLabel}
          </Link>

          <div className="text-center mb-12">
            <div className={`${page.iconBg} w-20 h-20 rounded-2xl flex items-center justify-center mx-auto mb-6`}>
              <page.icon className="h-10 w-10 text-white" />
            </div>
            <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">{page.title}</h1>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed">{page.description}</p>
          </div>

          <div className="grid md:grid-cols-3 gap-8 mb-12">
            {page.cards.map((card, index) => (
              <Card key={index} className="border-0 shadow-lg">
                <CardHeader>
                  <div className="mb-4 text-blue-600">
                    <card.icon className="h-8 w-8" />
                  </div>
                  <CardTitle className="text-lg">{card.title}</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-gray-600">{card.description}</p>
                </CardContent>
              </Card>
            ))}
          </div>

          <div className="prose max-w-none mb-12">
            <h2 className="text-2xl font-bold text-gray-900 mb-6">{page.title} Overview</h2>
            <div className="grid md:grid-cols-2 gap-8">
              {page.details.map((detail, detailIndex) => (
                <div key={detailIndex}>
                  <h3 className="text-xl font-semibold text-gray-900 mb-4">{detail.heading}</h3>
                  <ul className="space-y-2 text-gray-600">
                    {detail.items.map((item, itemIndex) => (
                      <li key={itemIndex}>• {item}</li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>

          <div className="text-center">
            <Button
              onClick={handleCTAClick}
              className={`bg-gradient-to-r ${page.ctaGradient} text-white px-8 py-3 rounded-xl font-semibold hover:scale-[1.01] transition-all duration-200`}
            >
              {page.ctaLabel}
            </Button>
          </div>
        </div>
      </div>
    </PageShell>
  );
};

export default SectionPage;
