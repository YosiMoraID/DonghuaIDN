import { useState, useMemo } from "react";
import { Link } from "react-router";
import { ChevronRight, TrendingUp, Clock, Star } from "lucide-react";
import { Navbar } from "@/react-app/components/Navbar";
import { Footer } from "@/react-app/components/Footer";
import { MobileBottomNav } from "@/react-app/components/MobileBottomNav";
import { HeroSlider } from "@/react-app/components/HeroSlider";
import { DonghuaCard } from "@/react-app/components/DonghuaCard";
import { donghuaList, genres } from "@/react-app/data/donghua";
import { useBookmarks } from "@/react-app/hooks/useBookmarks";

export default function HomePage() {
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedGenre, setSelectedGenre] = useState("All");
  const { bookmarks, toggleBookmark, isBookmarked } = useBookmarks();

  const featured = useMemo(() => 
    donghuaList.filter((d) => d.featured), 
    []
  );

  const trending = useMemo(() => 
    [...donghuaList].sort((a, b) => b.rating - a.rating).slice(0, 6),
    []
  );

  const recentlyUpdated = useMemo(() =>
    donghuaList
      .filter((d) => d.status === "ongoing")
      .sort((a, b) => (b.currentEpisode || 0) - (a.currentEpisode || 0))
      .slice(0, 6),
    []
  );

  const filteredDonghua = useMemo(() => {
    let result = donghuaList;
    
    if (searchQuery) {
      const query = searchQuery.toLowerCase();
      result = result.filter(
        (d) =>
          d.title.toLowerCase().includes(query) ||
          d.titleChinese.includes(query) ||
          d.genres.some((g) => g.toLowerCase().includes(query))
      );
    }

    if (selectedGenre !== "All") {
      result = result.filter((d) => d.genres.includes(selectedGenre));
    }

    return result;
  }, [searchQuery, selectedGenre]);

  const handleSearch = (query: string) => {
    setSearchQuery(query);
    // Scroll to browse section
    document.getElementById("browse")?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <div className="min-h-screen bg-background pb-16 md:pb-0">
      <Navbar onSearch={handleSearch} />
      
      {/* Hero Section */}
      <HeroSlider featured={featured} />

      {/* Trending Section */}
      <section className="container mx-auto px-4 md:px-8 py-12">
        <div className="flex items-center justify-between mb-6">
          <div className="flex items-center gap-3">
            <div className="p-2 rounded-lg bg-primary/10">
              <TrendingUp className="w-5 h-5 text-primary" />
            </div>
            <h2 className="text-xl md:text-2xl font-bold text-foreground">Trending Now</h2>
          </div>
          <Link 
            to="/genre/all" 
            className="flex items-center gap-1 text-sm text-primary hover:text-primary/80 transition-colors"
          >
            View All
            <ChevronRight className="w-4 h-4" />
          </Link>
        </div>
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-4 md:gap-6">
          {trending.map((donghua) => (
            <DonghuaCard
              key={donghua.id}
              donghua={donghua}
              isBookmarked={isBookmarked(donghua.id)}
              onToggleBookmark={toggleBookmark}
            />
          ))}
        </div>
      </section>

      {/* Recently Updated Section */}
      <section className="container mx-auto px-4 md:px-8 py-12">
        <div className="flex items-center justify-between mb-6">
          <div className="flex items-center gap-3">
            <div className="p-2 rounded-lg bg-green-500/10">
              <Clock className="w-5 h-5 text-green-500" />
            </div>
            <h2 className="text-xl md:text-2xl font-bold text-foreground">Recently Updated</h2>
          </div>
          <Link 
            to="/genre/all?status=ongoing" 
            className="flex items-center gap-1 text-sm text-primary hover:text-primary/80 transition-colors"
          >
            View All
            <ChevronRight className="w-4 h-4" />
          </Link>
        </div>
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-4 md:gap-6">
          {recentlyUpdated.map((donghua) => (
            <DonghuaCard
              key={donghua.id}
              donghua={donghua}
              isBookmarked={isBookmarked(donghua.id)}
              onToggleBookmark={toggleBookmark}
            />
          ))}
        </div>
      </section>

      {/* Browse Section */}
      <section id="browse" className="container mx-auto px-4 md:px-8 py-12">
        <div className="flex items-center gap-3 mb-6">
          <div className="p-2 rounded-lg bg-yellow-500/10">
            <Star className="w-5 h-5 text-yellow-500" />
          </div>
          <h2 className="text-xl md:text-2xl font-bold text-foreground">Browse All Donghua</h2>
        </div>

        {/* Genre Filter */}
        <div className="flex gap-2 overflow-x-auto pb-4 mb-6 scrollbar-hide">
          {genres.map((genre) => (
            <button
              key={genre}
              onClick={() => setSelectedGenre(genre)}
              className={`px-4 py-2 rounded-full text-sm font-medium whitespace-nowrap transition-all ${
                selectedGenre === genre
                  ? "bg-primary text-primary-foreground shadow-lg shadow-primary/30"
                  : "bg-accent text-muted-foreground hover:bg-accent/80 hover:text-foreground"
              }`}
            >
              {genre}
            </button>
          ))}
        </div>

        {/* Search Results Info */}
        {searchQuery && (
          <div className="mb-6">
            <p className="text-muted-foreground">
              Showing {filteredDonghua.length} results for "{searchQuery}"
              <button
                onClick={() => setSearchQuery("")}
                className="ml-2 text-primary hover:underline"
              >
                Clear
              </button>
            </p>
          </div>
        )}

        {/* Donghua Grid */}
        {filteredDonghua.length > 0 ? (
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6 gap-4 md:gap-6">
            {filteredDonghua.map((donghua) => (
              <DonghuaCard
                key={donghua.id}
                donghua={donghua}
                isBookmarked={isBookmarked(donghua.id)}
                onToggleBookmark={toggleBookmark}
              />
            ))}
          </div>
        ) : (
          <div className="text-center py-16">
            <p className="text-muted-foreground text-lg">No donghua found matching your criteria.</p>
            <button
              onClick={() => {
                setSearchQuery("");
                setSelectedGenre("All");
              }}
              className="mt-4 text-primary hover:underline"
            >
              Clear filters
            </button>
          </div>
        )}
      </section>

      <Footer />
      <MobileBottomNav />
    </div>
  );
}
