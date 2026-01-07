import { useState, useEffect } from "react";
import HeroSection from "@/components/HeroSection";
import NavigationCards from "@/components/NavigationCards";
import Footer from "@/components/Footer";
import SubPage from "@/components/SubPage";

const Index = () => {
  const [currentPage, setCurrentPage] = useState<string | null>(null);

  const handleNavigate = (pageId: string) => {
    setCurrentPage(pageId);
  };

  const handleBack = () => {
    setCurrentPage(null);
  };

  useEffect(() => {
    if (currentPage === null) {
      window.scrollTo({ top: 0, behavior: "smooth" });
    }
  }, [currentPage]);

  // Show SubPage if a page is selected
  if (currentPage) {
    return <SubPage pageId={currentPage} onBack={handleBack} />;
  }

  // Show Home Page
  return (
    <div className="min-h-screen bg-background flex flex-col">
      <HeroSection />
      <NavigationCards onNavigate={handleNavigate} />
      <Footer />
    </div>
  );
};

export default Index;
