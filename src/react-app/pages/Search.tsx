import { useState, useMemo } from "react";
import { Search, X, TrendingUp } from "lucide-react";
import { Navbar } from "@/react-app/components/Navbar";
import { MobileBottomNav } from "@/react-app/components/MobileBottomNav";
import { DonghuaCard } from "@/react-app/components/DonghuaCard";
import { Input } from "@/react-app/components/ui/input";
import { donghuaList, genres } from "@/react-app/data/donghua";
import { useBookmarks } from "@/react-app/hooks/useBookmarks";
import { Link } from "react-router";

export default function SearchPage() {
  const [query, setQuery] = useState("");
  const { toggleBookmark, isBookmarked } = useBookmarks();

  const searchResults = useMemo(() => {
    if (!query.trim()) return [];
    
    const searchTerm = query.toLowerCase();
    return donghuaList.filter(
      (d) =>
        d.title.toLowerCase().includes(searchTerm) ||
        d.titleChinese.includes(searchTerm) ||
        d.genres.some((g) => g.toLowerCase().includes(searchTerm)) ||
        d.studio.toLowerCase().includes(searchTerm)
    );
  }, [query]);

  const trendingSearches = ["Soul Land", "Action", "Romance", "Fantasy", "2024"];
  
  const topRated = useMemo(() => 
    [...donghuaList].sort((a, b) => b.rating - a.rating).slice(0, 6),
    []
  );

  return (
    <div className="min-h-screen bg-background pb-16 md:pb-0">
      <Navbar />

      <main className="container mx-auto px-4 md:px-8 py-6">
        {/* Search Input */}
        <div className="max-w-2xl mx-auto mb-8">
          <div className="relative">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground" />
            <Input
              type="text"
              placeholder="Search donghua, genres, studios..."
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              className="w-full h-14 pl-12 pr-12 text-lg bg-accent border-transparent focus:border-primary focus:ring-2 focus:ring-primary/20 rounded-xl"
              autoFocus
            />
            {query && (
              <button
                onClick={() => setQuery("")}
                className="absolute right-4 top-1/2 -translate-y-1/2 p-1 rounded-full hover:bg-background transition-colors"
              >
                <X className="w-5 h-5 text-muted-foreground" />
              </button>
            )}
          </div>
        </div>

        {/* Search Results */}
        {query.trim() ? (
          <div>
            <p className="text-muted-foreground mb-4">
              {searchResults.length} results for "{query}"
            </p>
            
            {searchResults.length > 0 ? (
              <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6 gap-4 md:gap-6">
                {searchResults.map((donghua) => (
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
                <Search className="w-12 h-12 text-muted-foreground mx-auto mb-4" />
                <p className="text-muted-foreground text-lg">
                  No results found for "{query}"
                </p>
                <p className="text-sm text-muted-foreground mt-2">
                  Try different keywords or browse by genre
                </p>
              </div>
            )}
          </div>
        ) : (
          <div className="space-y-10">
            {/* Trending Searches */}
            <div>
              <div className="flex items-center gap-2 mb-4">
                <TrendingUp className="w-5 h-5 text-primary" />
                <h2 className="text-lg font-semibold text-foreground">
                  Trending Searches
                </h2>
              </div>
              <div className="flex flex-wrap gap-2">
                {trendingSearches.map((term) => (
                  <button
                    key={term}
                    onClick={() => setQuery(term)}
                    className="px-4 py-2 rounded-full bg-accent text-muted-foreground hover:bg-primary/10 hover:text-primary transition-colors"
                  >
                    {term}
                  </button>
                ))}
              </div>
            </div>

            {/* Browse by Genre */}
            <div>
              <h2 className="text-lg font-semibold text-foreground mb-4">
                Browse by Genre
              </h2>
              <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-7 gap-3">
                {genres.slice(1).map((genre) => (
                  <Link
                    key={genre}
                    to={`/browse?genre=${genre}`}
                    className="px-4 py-3 rounded-xl bg-gradient-to-br from-accent to-accent/50 hover:from-primary/20 hover:to-primary/10 text-center font-medium text-foreground hover:text-primary transition-all border border-transparent hover:border-primary/20"
                  >
                    {genre}
                  </Link>
                ))}
              </div>
            </div>

            {/* Top Rated */}
            <div>
              <h2 className="text-lg font-semibold text-foreground mb-4">
                Top Rated
              </h2>
              <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-4 md:gap-6">
                {topRated.map((donghua) => (
                  <DonghuaCard
                    key={donghua.id}
                    donghua={donghua}
                    isBookmarked={isBookmarked(donghua.id)}
                    onToggleBookmark={toggleBookmark}
                  />
                ))}
              </div>
            </div>
          </div>
        )}
      </main>

      <MobileBottomNav />
    </div>
  );
}
