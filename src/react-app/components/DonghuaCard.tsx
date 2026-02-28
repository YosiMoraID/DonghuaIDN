import { Link } from "react-router";
import { Play, Star, Bookmark, BookmarkCheck } from "lucide-react";
import type { Donghua } from "@/react-app/data/donghua";
import { Badge } from "@/react-app/components/ui/badge";

interface DonghuaCardProps {
  donghua: Donghua;
  isBookmarked?: boolean;
  onToggleBookmark?: (id: string) => void;
}

export function DonghuaCard({ donghua, isBookmarked, onToggleBookmark }: DonghuaCardProps) {
  return (
    <div className="group relative rounded-xl overflow-hidden bg-card border border-border/50 hover:border-primary/50 transition-all duration-300 hover:shadow-lg hover:shadow-primary/10 hover:-translate-y-1">
      <Link to={`/watch/${donghua.id}`} className="block">
        <div className="relative aspect-[2/3] overflow-hidden">
          <img 
            src={donghua.cover} 
            alt={donghua.title}
            className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
          
          {/* Play button overlay */}
          <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-all duration-300">
            <div className="w-14 h-14 rounded-full bg-primary/90 backdrop-blur-sm flex items-center justify-center shadow-lg shadow-primary/30 transform scale-75 group-hover:scale-100 transition-transform duration-300">
              <Play className="w-6 h-6 text-primary-foreground fill-current ml-1" />
            </div>
          </div>

          {/* Status badge */}
          <div className="absolute top-2 left-2">
            <Badge variant={donghua.status === "ongoing" ? "default" : "secondary"} className="text-xs font-medium backdrop-blur-sm">
              {donghua.status === "ongoing" ? "Ongoing" : "Completed"}
            </Badge>
          </div>

          {/* Rating */}
          <div className="absolute top-2 right-2 flex items-center gap-1 bg-black/60 backdrop-blur-sm rounded-md px-2 py-1">
            <Star className="w-3 h-3 text-yellow-400 fill-yellow-400" />
            <span className="text-xs font-semibold text-white">{donghua.rating}</span>
          </div>

          {/* Episode count */}
          {donghua.type === "series" && (
            <div className="absolute bottom-2 left-2 bg-black/60 backdrop-blur-sm rounded-md px-2 py-1">
              <span className="text-xs font-medium text-white">
                {donghua.currentEpisode || donghua.episodes} / {donghua.episodes} EP
              </span>
            </div>
          )}
        </div>
      </Link>

      {/* Info section */}
      <div className="p-3">
        <div className="flex items-start justify-between gap-2">
          <Link to={`/watch/${donghua.id}`} className="flex-1 min-w-0">
            <h3 className="font-semibold text-sm text-foreground truncate group-hover:text-primary transition-colors">
              {donghua.title}
            </h3>
            <p className="text-xs text-muted-foreground truncate mt-0.5">
              {donghua.titleChinese}
            </p>
          </Link>
          {onToggleBookmark && (
            <button
              onClick={(e) => {
                e.preventDefault();
                onToggleBookmark(donghua.id);
              }}
              className="p-1.5 rounded-lg hover:bg-accent transition-colors flex-shrink-0"
            >
              {isBookmarked ? (
                <BookmarkCheck className="w-4 h-4 text-primary" />
              ) : (
                <Bookmark className="w-4 h-4 text-muted-foreground hover:text-primary" />
              )}
            </button>
          )}
        </div>
        <div className="flex flex-wrap gap-1 mt-2">
          {donghua.genres.slice(0, 2).map((genre) => (
            <span 
              key={genre} 
              className="text-[10px] px-2 py-0.5 rounded-full bg-accent text-muted-foreground"
            >
              {genre}
            </span>
          ))}
        </div>
      </div>
    </div>
  );
}
