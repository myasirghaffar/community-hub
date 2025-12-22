import { useState, useEffect } from "react";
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

  useEffect(() => {
    document.title = "Documentation | BookHub";
  }, []);

  const handleZoomIn = () => {
    setZoom((prev) => Math.min(prev + 25, 200));
  };

  const handleZoomOut = () => {
    setZoom((prev) => Math.max(prev - 25, 50));
  };

  return (
    <Layout>
      <div className="max-w-7xl mx-auto px-4 md:px-6 lg:px-8 py-8 md:py-10">
        {/* Header */}
        <div className="mb-6">
          <Link 
            to="/" 
            className="inline-flex items-center gap-1.5 text-sm text-muted-foreground hover:text-foreground transition-colors mb-4"
          >
            <ChevronLeft className={cn("h-4 w-4", isRTL && "rotate-180")} />
            {t("home")}
          </Link>
          <h1 className="font-display text-2xl md:text-3xl font-semibold text-foreground mb-2">
            Documentation
          </h1>
          <p className="text-sm text-muted-foreground">
            View and download comprehensive documentation
          </p>
        </div>

        <div className="grid gap-6 lg:grid-cols-4">
          {/* PDF Viewer */}
          <div className="lg:col-span-3">
            <Card className="border border-border/50 bg-card overflow-hidden">
              {/* PDF Toolbar */}
              <div className="flex items-center justify-between p-3 border-b border-border/30 bg-muted/20">
                <div className="flex items-center gap-1.5">
                  <Button
                    variant="ghost"
                    size="icon"
                    className="h-8 w-8"
                    onClick={() => setCurrentPage((prev) => Math.max(prev - 1, 1))}
                    disabled={currentPage <= 1}
                  >
                    <ChevronLeft className="h-3.5 w-3.5" />
                  </Button>
                  <span className="text-xs text-muted-foreground px-2">
                    Page {currentPage} of {totalPages}
                  </span>
                  <Button
                    variant="ghost"
                    size="icon"
                    className="h-8 w-8"
                    onClick={() => setCurrentPage((prev) => Math.min(prev + 1, totalPages))}
                    disabled={currentPage >= totalPages}
                  >
                    <ChevronRight className="h-3.5 w-3.5" />
                  </Button>
                </div>
                
                <div className="flex items-center gap-1.5">
                  <Button variant="ghost" size="icon" className="h-8 w-8" onClick={handleZoomOut}>
                    <ZoomOut className="h-3.5 w-3.5" />
                  </Button>
                  <span className="text-xs text-muted-foreground w-12 text-center">
                    {zoom}%
                  </span>
                  <Button variant="ghost" size="icon" className="h-8 w-8" onClick={handleZoomIn}>
                    <ZoomIn className="h-3.5 w-3.5" />
                  </Button>
                </div>
              </div>

              {/* PDF Content Area */}
              <CardContent className="p-0">
                <div 
                  className="bg-muted/30 min-h-[600px] flex items-center justify-center"
                  style={{ transform: `scale(${zoom / 100})`, transformOrigin: 'top center' }}
                >
                  {/* Placeholder for PDF viewer */}
                  <div className="text-center p-12">
                    <div className="h-20 w-20 rounded-lg bg-accent/10 flex items-center justify-center mx-auto mb-5">
                      <FileText className="h-10 w-10 text-accent" />
                    </div>
                    <h3 className="font-display text-lg font-semibold text-foreground mb-2">
                      PDF Viewer Area
                    </h3>
                    <p className="text-sm text-muted-foreground max-w-md mb-1">
                      PDF document will display here once uploaded via admin panel.
                    </p>
                    <p className="text-xs text-muted-foreground/60">
                      Editable per language — Toggle visibility on/off
                    </p>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Sidebar */}
          <div className="space-y-5">
            {/* Download Card */}
            <Card className="border border-border/50 bg-card">
              <CardHeader className="pb-3">
                <CardTitle className="font-display text-base">Download PDF</CardTitle>
                <CardDescription className="text-xs">
                  Get a copy of the full documentation
                </CardDescription>
              </CardHeader>
              <CardContent className="pt-2">
                <a href={pdfUrl} download>
                  <Button variant="default" className="w-full gap-1.5 h-9 text-xs">
                    <Download className="h-3.5 w-3.5" />
                    Download PDF
                  </Button>
                </a>
              </CardContent>
            </Card>

            {/* Quick Links */}
            <Card className="border border-border/50 bg-card">
              <CardHeader className="pb-3">
                <CardTitle className="font-display text-base">Quick Links</CardTitle>
              </CardHeader>
              <CardContent className="space-y-1.5 pt-2">
                <Link to="/">
                  <Button variant="ghost" className="w-full justify-start h-8 text-xs">
                    Home
                  </Button>
                </Link>
                <Link to="/auth">
                  <Button variant="ghost" className="w-full justify-start h-8 text-xs">
                    Sign In
                  </Button>
                </Link>
                <a href="https://discord.gg/example" target="_blank" rel="noopener noreferrer">
                  <Button variant="ghost" className="w-full justify-start h-8 text-xs">
                    Join Discord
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
