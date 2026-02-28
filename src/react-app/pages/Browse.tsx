import { useState, useMemo } from "react";
import { useSearchParams } from "react-router";
import { Filter, Grid3X3, LayoutList, SlidersHorizontal } from "lucide-react";
import { Navbar } from "@/react-app/components/Navbar";
import { Footer } from "@/react-app/components/Footer";
import { MobileBottomNav } from "@/react-app/components/MobileBottomNav";
import { DonghuaCard } from "@/react-app/components/DonghuaCard";
import { Button } from "@/react-app/components/ui/button";
import { donghuaList, genres } from "@/react-app/data/donghua";
import { useBookmarks } from "@/react-app/hooks/useBookmarks";

type ViewMode = "grid" | "compact";
type SortBy = "rating" | "year" | "title" | "episodes";
type StatusFilter = "all" | "ongoing" | "completed";

export default function BrowsePage() {
  const [searchParams] = useSearchParams();
  const initialGenre = searchParams.get("genre") || "All";
  
  const [selectedGenre, setSelectedGenre] = useState(initialGenre);
  const [sortBy, setSortBy] = useState<SortBy>("rating");
  const [statusFilter, setStatusFilter] = useState<StatusFilter>("all");
  const [viewMode, setViewMode] = useState<ViewMode>("grid");
  const [showFilters, setShowFilters] = useState(false);
  
  const { toggleBookmark, isBookmarked } = useBookmarks();

  const filteredAndSortedDonghua = useMemo(() => {
    let result = [...donghuaList];

    // Filter by genre
    if (selectedGenre !== "All") {
      result = result.filter((d) => d.genres.includes(selectedGenre));
    }

    // Filter by status
    if (statusFilter !== "all") {
      result = result.filter((d) => d.status === statusFilter);
    }

    // Sort
    result.sort((a, b) => {
      switch (sortBy) {
        case "rating":
          return b.rating - a.rating;
        case "year":
          return b.year - a.year;
        case "title":
          return a.title.localeCompare(b.title);
        case "episodes":
          return b.episodes - a.episodes;
        default:
          return 0;
      }
    });

    return result;
  }, [selectedGenre, statusFilter, sortBy]);

  return (
    <div className="min-h-screen bg-background pb-16 md:pb-0">
      <Navbar />

      <main className="container mx-auto px-4 md:px-8 py-6">
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-6">
          <div>
            <h1 className="text-2xl md:text-3xl font-bold text-foreground">
              Browse Donghua
            </h1>
            <p className="text-muted-foreground text-sm mt-1">
              {filteredAndSortedDonghua.length} titles found
            </p>
          </div>

          <div className="flex items-center gap-2">
            {/* Mobile Filter Toggle */}
            <Button
              variant="outline"
              size="sm"
              onClick={() => setShowFilters(!showFilters)}
              className="md:hidden gap-2"
            >
              <SlidersHorizontal className="w-4 h-4" />
              Filters
            </Button>

            {/* View Mode Toggle */}
            <div className="hidden md:flex items-center gap-1 bg-accent rounded-lg p-1">
              <button
                onClick={() => setViewMode("grid")}
                className={`p-2 rounded-md transition-colors ${
                  viewMode === "grid"
                    ? "bg-background shadow-sm text-foreground"
                    : "text-muted-foreground hover:text-foreground"
                }`}
              >
                <Grid3X3 className="w-4 h-4" />
              </button>
              <button
                onClick={() => setViewMode("compact")}
                className={`p-2 rounded-md transition-colors ${
                  viewMode === "compact"
                    ? "bg-background shadow-sm text-foreground"
                    : "text-muted-foreground hover:text-foreground"
                }`}
              >
                <LayoutList className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>

        {/* Filters Section */}
        <div className={`space-y-4 mb-6 ${showFilters ? "block" : "hidden md:block"}`}>
          {/* Genre Filter */}
          <div>
            <label className="text-sm font-medium text-muted-foreground mb-2 block">
              Genre
            </label>
            <div className="flex flex-wrap gap-2">
              {genres.map((genre) => (
                <button
                  key={genre}
                  onClick={() => setSelectedGenre(genre)}
                  className={`px-3 py-1.5 rounded-full text-sm font-medium transition-all ${
                    selectedGenre === genre
                      ? "bg-primary text-primary-foreground shadow-lg shadow-primary/30"
                      : "bg-accent text-muted-foreground hover:bg-accent/80 hover:text-foreground"
                  }`}
                >
                  {genre}
                </button>
              ))}
            </div>
          </div>

          {/* Status & Sort Filters */}
          <div className="flex flex-wrap gap-4">
            <div>
              <label className="text-sm font-medium text-muted-foreground mb-2 block">
                Status
              </label>
              <div className="flex gap-2">
                {[
                  { value: "all", label: "All" },
                  { value: "ongoing", label: "Ongoing" },
                  { value: "completed", label: "Completed" },
                ].map((option) => (
                  <button
                    key={option.value}
                    onClick={() => setStatusFilter(option.value as StatusFilter)}
                    className={`px-3 py-1.5 rounded-lg text-sm font-medium transition-colors ${
                      statusFilter === option.value
                        ? "bg-primary/10 text-primary border border-primary/30"
                        : "bg-accent text-muted-foreground hover:text-foreground"
                    }`}
                  >
                    {option.label}
                  </button>
                ))}
              </div>
            </div>

            <div>
              <label className="text-sm font-medium text-muted-foreground mb-2 block">
                Sort By
              </label>
              <div className="flex gap-2">
                {[
                  { value: "rating", label: "Rating" },
                  { value: "year", label: "Year" },
                  { value: "title", label: "Title" },
                  { value: "episodes", label: "Episodes" },
                ].map((option) => (
                  <button
                    key={option.value}
                    onClick={() => setSortBy(option.value as SortBy)}
                    className={`px-3 py-1.5 rounded-lg text-sm font-medium transition-colors ${
                      sortBy === option.value
                        ? "bg-primary/10 text-primary border border-primary/30"
                        : "bg-accent text-muted-foreground hover:text-foreground"
                    }`}
                  >
                    {option.label}
                  </button>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Results */}
        {filteredAndSortedDonghua.length > 0 ? (
          <div
            className={
              viewMode === "grid"
                ? "grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6 gap-4 md:gap-6"
                : "grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4"
            }
          >
            {filteredAndSortedDonghua.map((donghua) => (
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
            <Filter className="w-12 h-12 text-muted-foreground mx-auto mb-4" />
            <p className="text-muted-foreground text-lg">
              No donghua found with the selected filters.
            </p>
            <button
              onClick={() => {
                setSelectedGenre("All");
                setStatusFilter("all");
              }}
              className="mt-4 text-primary hover:underline"
            >
              Clear filters
            </button>
          </div>
        )}
      </main>

      <Footer />
      <MobileBottomNav />
    </div>
  );
}
