import BreakingNewsTicker from "@/components/news/BreakingNewsTicker";
import Header from "@/components/news/Header";
import HeroStory from "@/components/news/HeroStory";
import NewsCard from "@/components/news/NewsCard";
import TrendingSidebar from "@/components/news/TrendingSidebar";
import CategorySection from "@/components/news/CategorySection";
import LatestNewsFeed from "@/components/news/LatestNewsFeed";
import Footer from "@/components/news/Footer";

import businessImage from "@/assets/business-news.jpg";
import techImage from "@/assets/tech-news.jpg";
import sportsImage from "@/assets/sports-news.jpg";
import healthImage from "@/assets/health-news.jpg";
import politicsImage from "@/assets/politics-news.jpg";

const topStories = [
  {
    id: "2",
    category: "politics" as const,
    title: "Parliament Passes Historic Reform Bill After Marathon Debate",
    excerpt: "Landmark legislation set to reshape national policy for decades to come.",
    imageUrl: politicsImage,
    timeAgo: "3 hours ago",
  },
  {
    id: "3",
    category: "business" as const,
    title: "Global Markets Rally on Strong Economic Data",
    excerpt: "Major indices reach new highs as investor confidence surges.",
    imageUrl: businessImage,
    timeAgo: "4 hours ago",
  },
  {
    id: "4",
    category: "tech" as const,
    title: "AI Revolution: Next-Generation Models Promise Human-Level Reasoning",
    excerpt: "Leading researchers unveil breakthrough in artificial general intelligence.",
    imageUrl: techImage,
    timeAgo: "5 hours ago",
  },
];

const businessNews = [
  {
    id: "20",
    title: "Central Bank Signals Shift in Monetary Policy Approach",
    excerpt: "Economists predict major changes ahead as inflation concerns ease.",
    imageUrl: businessImage,
    timeAgo: "1 hour ago",
  },
  {
    id: "21",
    title: "Tech Giants Report Record Quarterly Earnings",
    imageUrl: techImage,
    timeAgo: "2 hours ago",
  },
  {
    id: "22",
    title: "Oil Prices Stabilize Following OPEC+ Meeting",
    imageUrl: businessImage,
    timeAgo: "3 hours ago",
  },
];

const techNews = [
  {
    id: "30",
    title: "Revolutionary Quantum Computing Breakthrough Announced",
    excerpt: "Scientists achieve unprecedented qubit stability at room temperature.",
    imageUrl: techImage,
    timeAgo: "2 hours ago",
  },
  {
    id: "31",
    title: "Major Cybersecurity Firm Warns of New Threat Vector",
    imageUrl: techImage,
    timeAgo: "4 hours ago",
  },
  {
    id: "32",
    title: "Electric Vehicle Adoption Reaches Historic Milestone",
    imageUrl: techImage,
    timeAgo: "5 hours ago",
  },
];

const sportsNews = [
  {
    id: "40",
    title: "Championship Finals Set as Underdogs Advance",
    excerpt: "Dramatic overtime victory secures historic playoff berth.",
    imageUrl: sportsImage,
    timeAgo: "1 hour ago",
  },
  {
    id: "41",
    title: "World Record Shattered at International Athletics Meet",
    imageUrl: sportsImage,
    timeAgo: "3 hours ago",
  },
  {
    id: "42",
    title: "Transfer Window: Major Deals Reshape League Dynamics",
    imageUrl: sportsImage,
    timeAgo: "4 hours ago",
  },
];

const Index = () => {
  return (
    <div className="min-h-screen bg-background">
      {/* Breaking News Ticker */}
      <BreakingNewsTicker />
      
      {/* Header */}
      <Header />
      
      <main>
        {/* Hero Section */}
        <section className="container py-6">
          <HeroStory />
        </section>

        {/* Top Stories + Trending */}
        <section className="container py-6">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {/* Top Stories */}
            <div className="lg:col-span-2">
              <h2 className="headline-md text-foreground mb-6">Top Stories</h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {topStories.map((story, index) => (
                  <div key={story.id} className={index === 0 ? "md:col-span-2" : ""}>
                    <NewsCard
                      {...story}
                      size={index === 0 ? "large" : "medium"}
                    />
                  </div>
                ))}
              </div>
            </div>

            {/* Trending Sidebar */}
            <div className="lg:col-span-1">
              <TrendingSidebar />
            </div>
          </div>
        </section>

        {/* Category Sections */}
        <div className="container">
          <div className="border-t border-border" />
          <CategorySection
            category="business"
            title="Business & Economy"
            news={businessNews}
          />
          
          <div className="border-t border-border" />
          <CategorySection
            category="tech"
            title="Technology"
            news={techNews}
          />
          
          <div className="border-t border-border" />
        </div>

        {/* Sports + Latest News Feed */}
        <section className="container py-8">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            <div className="lg:col-span-2">
              <CategorySection
                category="sports"
                title="Sports"
                news={sportsNews}
                showViewAll={true}
              />
            </div>
            <div className="lg:col-span-1">
              <LatestNewsFeed />
            </div>
          </div>
        </section>
      </main>

      {/* Footer */}
      <Footer />
    </div>
  );
};

export default Index;
