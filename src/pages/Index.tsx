import Layout from "@/components/Layout";
import Carousel from "@/components/Carousel";
import Dashboard from "@/components/Dashboard";

// Placeholder carousel data - will be managed via backend
const topCarouselSlides = [
  {
    id: "1",
    imageUrl: "/img1.png",
    targetUrl: "https://example.com/slide1",
    alt: "Community books and resources",
  },
  {
    id: "2",
    imageUrl: "/img2.png",
    targetUrl: "https://example.com/slide2",
    alt: "Reading and learning together",
  },
  {
    id: "3",
    imageUrl: "/img3.png",
    targetUrl: "https://example.com/slide3",
    alt: "Explore multilingual books",
  },
];

const bottomCarouselSlides = [
  {
    id: "4",
    imageUrl: "/img1.png",
    targetUrl: "https://example.com/slide4",
    alt: "Join our reading community",
  },
  {
    id: "5",
    imageUrl: "/img2.png",
    targetUrl: "https://example.com/slide5",
    alt: "Discover new books",
  },
  {
    id: "6",
    imageUrl: "/img3.png",
    targetUrl: "https://example.com/slide6",
    alt: "Share your favorite reads",
  },
];

// Dashboard configuration - will be managed via backend
const dashboardConfig = {
  showPdf: true,
  pdfUrl: "/placeholder.pdf",
  showVideo: true,
  videoId: "dQw4w9WgXcQ", // Placeholder YouTube video ID
  showCommunityLinks: true,
  discordUrl: "https://discord.gg/example",
  redditUrl: "https://reddit.com/r/example",
};

const Index = () => {
  return (
    <Layout>
      {/* SEO Meta */}
      <title>Home | BookHub Community</title>
      <meta name="description" content="Join our multilingual book community. Access resources, connect with readers, and discover great books." />

      {/* Top Carousel - Hero Section */}
      <section className="py-8 md:py-10">
        <div className="max-w-7xl mx-auto px-4 md:px-6 lg:px-8">
          <Carousel 
            slides={topCarouselSlides} 
            autoPlayInterval={60000}
          />
          <p className="text-xs text-muted-foreground text-center mt-3">
            Carousel images — Editable per language via admin panel
          </p>
        </div>
      </section>

      {/* Dashboard Section */}
      <Dashboard config={dashboardConfig} />

      {/* Bottom Carousel */}
      <section className="py-8 md:py-10">
        <div className="max-w-7xl mx-auto px-4 md:px-6 lg:px-8">
          <div className="text-center mb-6">
            <h2 className="font-display text-2xl md:text-3xl font-semibold text-foreground mb-2">
              Featured Content
            </h2>
            <p className="text-sm text-muted-foreground">
              Explore curated selections and community highlights
            </p>
          </div>
          <Carousel 
            slides={bottomCarouselSlides} 
            autoPlayInterval={60000}
          />
          <p className="text-xs text-muted-foreground text-center mt-3">
            Content configurable per language
          </p>
        </div>
      </section>
    </Layout>
  );
};

export default Index;
