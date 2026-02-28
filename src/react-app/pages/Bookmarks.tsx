import { useMemo } from "react";
import { Link } from "react-router";
import { Bookmark, BookmarkX, Trash2, Play, Home } from "lucide-react";
import { Navbar } from "@/react-app/components/Navbar";
import { Footer } from "@/react-app/components/Footer";
import { MobileBottomNav } from "@/react-app/components/MobileBottomNav";
import { DonghuaCard } from "@/react-app/components/DonghuaCard";
import { Button } from "@/react-app/components/ui/button";
import { donghuaList } from "@/react-app/data/donghua";
import { useBookmarks } from "@/react-app/hooks/useBookmarks";

export default function BookmarksPage() {
  const { bookmarks, toggleBookmark, isBookmarked } = useBookmarks();

  const bookmarkedDonghua = useMemo(() => {
    return donghuaList.filter((d) => bookmarks.includes(d.id));
  }, [bookmarks]);

  const clearAllBookmarks = () => {
    bookmarks.forEach((id) => toggleBookmark(id));
  };

  return (
    <div className="min-h-screen bg-background pb-16 md:pb-0">
      <Navbar />

      <main className="container mx-auto px-4 md:px-8 py-8">
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-8">
          <div className="flex items-center gap-3">
            <div className="p-3 rounded-xl bg-primary/10">
              <Bookmark className="w-6 h-6 text-primary" />
            </div>
            <div>
              <h1 className="text-2xl md:text-3xl font-bold text-foreground">
                My Bookmarks
              </h1>
              <p className="text-muted-foreground text-sm mt-1">
                {bookmarkedDonghua.length} donghua saved
              </p>
            </div>
          </div>

          {bookmarkedDonghua.length > 0 && (
            <Button
              variant="outline"
              onClick={clearAllBookmarks}
              className="gap-2 text-destructive hover:text-destructive hover:bg-destructive/10 border-destructive/30"
            >
              <Trash2 className="w-4 h-4" />
              Clear All
            </Button>
          )}
        </div>

        {/* Content */}
        {bookmarkedDonghua.length > 0 ? (
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6 gap-4 md:gap-6">
            {bookmarkedDonghua.map((donghua) => (
              <DonghuaCard
                key={donghua.id}
                donghua={donghua}
                isBookmarked={isBookmarked(donghua.id)}
                onToggleBookmark={toggleBookmark}
              />
            ))}
          </div>
        ) : (
          <div className="flex flex-col items-center justify-center py-20 text-center">
            <div className="w-24 h-24 rounded-full bg-accent/50 flex items-center justify-center mb-6">
              <BookmarkX className="w-12 h-12 text-muted-foreground" />
            </div>
            <h2 className="text-xl font-semibold text-foreground mb-2">
              No bookmarks yet
            </h2>
            <p className="text-muted-foreground max-w-md mb-6">
              Start adding donghua to your bookmarks by clicking the bookmark icon on any donghua card. Your favorites will appear here.
            </p>
            <div className="flex flex-wrap gap-3 justify-center">
              <Link to="/">
                <Button className="gap-2">
                  <Home className="w-4 h-4" />
                  Browse Donghua
                </Button>
              </Link>
            </div>
          </div>
        )}

        {/* Quick Stats */}
        {bookmarkedDonghua.length > 0 && (
          <div className="mt-12 grid grid-cols-2 md:grid-cols-4 gap-4">
            <div className="bg-card border border-border rounded-xl p-4 text-center">
              <p className="text-3xl font-bold text-primary">
                {bookmarkedDonghua.length}
              </p>
              <p className="text-sm text-muted-foreground">Total Saved</p>
            </div>
            <div className="bg-card border border-border rounded-xl p-4 text-center">
              <p className="text-3xl font-bold text-green-500">
                {bookmarkedDonghua.filter((d) => d.status === "ongoing").length}
              </p>
              <p className="text-sm text-muted-foreground">Ongoing</p>
            </div>
            <div className="bg-card border border-border rounded-xl p-4 text-center">
              <p className="text-3xl font-bold text-blue-500">
                {bookmarkedDonghua.filter((d) => d.status === "completed").length}
              </p>
              <p className="text-sm text-muted-foreground">Completed</p>
            </div>
            <div className="bg-card border border-border rounded-xl p-4 text-center">
              <p className="text-3xl font-bold text-yellow-500">
                {bookmarkedDonghua.reduce((sum, d) => sum + d.episodes, 0)}
              </p>
              <p className="text-sm text-muted-foreground">Total Episodes</p>
            </div>
          </div>
        )}

        {/* Continue Watching Suggestion */}
        {bookmarkedDonghua.length > 0 && (
          <div className="mt-12">
            <h2 className="text-xl font-semibold text-foreground mb-4">
              Continue Watching
            </h2>
            <div className="bg-gradient-to-r from-primary/10 via-primary/5 to-transparent border border-primary/20 rounded-xl p-6">
              <div className="flex flex-col md:flex-row gap-6 items-center">
                <img
                  src={bookmarkedDonghua[0].cover}
                  alt={bookmarkedDonghua[0].title}
                  className="w-24 h-36 object-cover rounded-lg shadow-lg"
                />
                <div className="flex-1 text-center md:text-left">
                  <p className="text-sm text-primary font-medium mb-1">
                    Pick up where you left off
                  </p>
                  <h3 className="text-xl font-bold text-foreground">
                    {bookmarkedDonghua[0].title}
                  </h3>
                  <p className="text-muted-foreground text-sm mt-1">
                    {bookmarkedDonghua[0].titleChinese}
                  </p>
                  <p className="text-sm text-muted-foreground mt-2">
                    {bookmarkedDonghua[0].currentEpisode || bookmarkedDonghua[0].episodes} / {bookmarkedDonghua[0].episodes} Episodes
                  </p>
                </div>
                <Link to={`/watch/${bookmarkedDonghua[0].id}`}>
                  <Button size="lg" className="gap-2 shadow-lg shadow-primary/30">
                    <Play className="w-5 h-5 fill-current" />
                    Watch Now
                  </Button>
                </Link>
              </div>
            </div>
          </div>
        )}
      </main>

      <Footer />
      <MobileBottomNav />
    </div>
  );
}
