import { type PropsWithChildren } from "react";
import { cn } from "@/lib/utils";
import Footer from "@/components/Footer";
import Header from "@/components/Header";

interface PageShellProps {
  className?: string;
}

const PageShell = ({ children, className }: PropsWithChildren<PageShellProps>) => {
  return (
    <div className={cn("min-h-screen bg-gray-50", className)}>
      <Header />
      {children}
      <Footer />
    </div>
  );
};

export default PageShell;
