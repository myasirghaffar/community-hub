import Layout from "@/components/Layout";
import Carousel from "@/components/Carousel";
import Dashboard from "@/components/Dashboard";

// Placeholder carousel data - will be managed via backend
const topCarouselSlides = [
  {
    id: "1",
    imageUrl: "https://images.unsplash.com/photo-1451187580459-43490279c0fa?w=1920&h=800&fit=crop",
    targetUrl: "https://example.com/slide1",
    alt: "Technology and innovation",
  },
  {
    id: "2",
    imageUrl: "https://images.unsplash.com/photo-1519389950473-47ba0277781c?w=1920&h=800&fit=crop",
    targetUrl: "https://example.com/slide2",
    alt: "Team collaboration",
  },
  {
    id: "3",
    imageUrl: "https://images.unsplash.com/photo-1504384308090-c894fdcc538d?w=1920&h=800&fit=crop",
    targetUrl: "https://example.com/slide3",
    alt: "Modern workspace",
  },
];

const bottomCarouselSlides = [
  {
    id: "4",
    imageUrl: "https://images.unsplash.com/photo-1522071820081-009f0129c71c?w=1920&h=800&fit=crop",
    targetUrl: "https://example.com/slide4",
    alt: "Community gathering",
  },
  {
    id: "5",
    imageUrl: "https://images.unsplash.com/photo-1552664730-d307ca884978?w=1920&h=800&fit=crop",
    targetUrl: "https://example.com/slide5",
    alt: "Team meeting",
  },
  {
    id: "6",
    imageUrl: "https://images.unsplash.com/photo-1531482615713-2afd69097998?w=1920&h=800&fit=crop",
    targetUrl: "https://example.com/slide6",
    alt: "Creative workspace",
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
      <title>Home | Your Community Platform</title>
      <meta name="description" content="Join our community platform. Access resources, connect with others, and stay updated with the latest content." />

      {/* Top Carousel */}
      <section className="pt-6 px-4 md:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <Carousel 
            slides={topCarouselSlides} 
            autoPlayInterval={60000}
            className="shadow-xl"
          />
        </div>
      </section>

      {/* Dashboard Section */}
      <Dashboard config={dashboardConfig} />

      {/* Bottom Carousel */}
      <section className="pb-16 px-4 md:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-8">
            <h2 className="font-display text-2xl md:text-3xl font-bold text-foreground mb-2">
              More from Our Community
            </h2>
            <p className="text-muted-foreground">
              Explore more content and updates
            </p>
          </div>
          <Carousel 
            slides={bottomCarouselSlides} 
            autoPlayInterval={60000}
            className="shadow-xl"
          />
        </div>
      </section>
    </Layout>
  );
};

export default Index;
