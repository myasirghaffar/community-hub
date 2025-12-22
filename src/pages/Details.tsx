import { useState } from "react";
import { FileText, Download, ChevronLeft, ChevronRight, ZoomIn, ZoomOut } from "lucide-react";
import { Link } from "react-router-dom";
import Layout from "@/components/Layout";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { useLanguage } from "@/i18n/LanguageContext";
import { cn } from "@/lib/utils";

const Details = () => {
  const [currentPage, setCurrentPage] = useState(1);
  const [zoom, setZoom] = useState(100);
  const { t, isRTL } = useLanguage();
  
  // Placeholder - will be replaced with actual PDF from backend
  const pdfUrl = "/placeholder.pdf";
  const totalPages = 10; // Placeholder

  const handleZoomIn = () => {
    setZoom((prev) => Math.min(prev + 25, 200));
  };

  const handleZoomOut = () => {
    setZoom((prev) => Math.max(prev - 25, 50));
  };

  return (
    <Layout>
      <div className="container mx-auto px-4 py-8 md:py-12">
        {/* Header */}
        <div className="mb-8">
          <Link 
            to="/" 
            className={cn(
              "inline-flex items-center gap-2 text-muted-foreground hover:text-foreground transition-colors mb-4",
              isRTL && "flex-row-reverse"
            )}
          >
            <ChevronLeft className={cn("h-4 w-4", isRTL && "rotate-180")} />
            {t("home")}
          </Link>
          <h1 className="font-display text-3xl md:text-4xl font-bold text-foreground mb-2">
            {t("detailsTitle")}
          </h1>
          <p className="text-muted-foreground text-lg">
            {t("detailsDesc")}
          </p>
        </div>

        <div className="grid gap-8 lg:grid-cols-4">
          {/* PDF Viewer */}
          <div className="lg:col-span-3">
            <Card className="elevated-card overflow-hidden">
              {/* PDF Toolbar */}
              <div className="flex items-center justify-between p-4 border-b border-border/50 bg-muted/30">
                <div className="flex items-center gap-2">
                  <Button
                    variant="ghost"
                    size="icon"
                    onClick={() => setCurrentPage((prev) => Math.max(prev - 1, 1))}
                    disabled={currentPage <= 1}
                  >
                    <ChevronLeft className={cn("h-4 w-4", isRTL && "rotate-180")} />
                  </Button>
                  <span className="text-sm text-muted-foreground">
                    {t("page")} {currentPage} {t("of")} {totalPages}
                  </span>
                  <Button
                    variant="ghost"
                    size="icon"
                    onClick={() => setCurrentPage((prev) => Math.min(prev + 1, totalPages))}
                    disabled={currentPage >= totalPages}
                  >
                    <ChevronRight className={cn("h-4 w-4", isRTL && "rotate-180")} />
                  </Button>
                </div>
                
                <div className="flex items-center gap-2">
                  <Button variant="ghost" size="icon" onClick={handleZoomOut}>
                    <ZoomOut className="h-4 w-4" />
                  </Button>
                  <span className="text-sm text-muted-foreground w-12 text-center">
                    {zoom}%
                  </span>
                  <Button variant="ghost" size="icon" onClick={handleZoomIn}>
                    <ZoomIn className="h-4 w-4" />
                  </Button>
                </div>
              </div>

              {/* PDF Content Area */}
              <CardContent className="p-0">
                <div 
                  className="bg-muted/50 min-h-[600px] flex items-center justify-center"
                  style={{ transform: `scale(${zoom / 100})`, transformOrigin: 'top center' }}
                >
                  {/* Placeholder for PDF viewer */}
                  <div className="text-center p-12">
                    <div className="h-24 w-24 rounded-2xl bg-accent/10 flex items-center justify-center mx-auto mb-6">
                      <FileText className="h-12 w-12 text-accent" />
                    </div>
                    <h3 className="font-display text-xl font-semibold text-foreground mb-2">
                      {t("pdfPlaceholder")}
                    </h3>
                    <p className="text-muted-foreground max-w-md">
                      {t("pdfPlaceholderDesc")}
                    </p>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Sidebar */}
          <div className="space-y-6">
            {/* Download Card */}
            <Card className="elevated-card">
              <CardHeader>
                <CardTitle className="font-display text-lg">{t("downloadPdf")}</CardTitle>
                <CardDescription>
                  {t("detailsDesc")}
                </CardDescription>
              </CardHeader>
              <CardContent>
                <a href={pdfUrl} download>
                  <Button variant="accent" className="w-full gap-2">
                    <Download className="h-4 w-4" />
                    {t("downloadPdf")}
                  </Button>
                </a>
              </CardContent>
            </Card>

            {/* Quick Links */}
            <Card className="elevated-card">
              <CardHeader>
                <CardTitle className="font-display text-lg">{t("quickLinks")}</CardTitle>
              </CardHeader>
              <CardContent className="space-y-2">
                <Link to="/">
                  <Button variant="ghost" className="w-full justify-start">
                    {t("home")}
                  </Button>
                </Link>
                <Link to="/auth">
                  <Button variant="ghost" className="w-full justify-start">
                    {t("signIn")}
                  </Button>
                </Link>
                <a href="https://discord.gg/example" target="_blank" rel="noopener noreferrer">
                  <Button variant="ghost" className="w-full justify-start">
                    {t("joinDiscord")}
                  </Button>
                </a>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </Layout>
  );
};

export default Details;
