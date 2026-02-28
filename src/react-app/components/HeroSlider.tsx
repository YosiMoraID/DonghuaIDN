import { useState, useEffect } from "react";
import { Link } from "react-router";
import { Play, Info, ChevronLeft, ChevronRight, Star } from "lucide-react";
import { Button } from "@/react-app/components/ui/button";
import { Badge } from "@/react-app/components/ui/badge";
import type { Donghua } from "@/react-app/data/donghua";

interface HeroSliderProps {
  featured: Donghua[];
}

export function HeroSlider({ featured }: HeroSliderProps) {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isAutoPlaying, setIsAutoPlaying] = useState(true);

  useEffect(() => {
    if (!isAutoPlaying) return;
    
    const interval = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % featured.length);
    }, 6000);

    return () => clearInterval(interval);
  }, [isAutoPlaying, featured.length]);

  const goToPrevious = () => {
    setIsAutoPlaying(false);
    setCurrentIndex((prev) => (prev - 1 + featured.length) % featured.length);
  };

  const goToNext = () => {
    setIsAutoPlaying(false);
    setCurrentIndex((prev) => (prev + 1) % featured.length);
  };

  const currentDonghua = featured[currentIndex];

  if (!currentDonghua) return null;

  return (
    <div className="relative w-full h-[70vh] min-h-[500px] max-h-[700px] overflow-hidden">
      {/* Background images */}
      {featured.map((donghua, index) => (
        <div
          key={donghua.id}
          className={`absolute inset-0 transition-opacity duration-1000 ${
            index === currentIndex ? "opacity-100" : "opacity-0"
          }`}
        >
          <img
            src={donghua.banner || donghua.cover}
            alt={donghua.title}
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-background via-background/80 to-transparent" />
          <div className="absolute inset-0 bg-gradient-to-t from-background via-transparent to-background/30" />
        </div>
      ))}

      {/* Content */}
      <div className="relative z-10 h-full flex items-center">
        <div className="container mx-auto px-4 md:px-8">
          <div className="max-w-2xl space-y-4 md:space-y-6">
            {/* Badges */}
            <div className="flex flex-wrap items-center gap-2">
              <Badge className="bg-primary/90 text-primary-foreground">Featured</Badge>
              <Badge variant="outline" className="border-white/30 text-white bg-white/10 backdrop-blur-sm">
                {currentDonghua.year}
              </Badge>
              <Badge variant="outline" className="border-white/30 text-white bg-white/10 backdrop-blur-sm capitalize">
                {currentDonghua.status}
              </Badge>
            </div>

            {/* Title */}
            <div>
              <h1 className="text-3xl md:text-5xl lg:text-6xl font-bold text-white leading-tight">
                {currentDonghua.title}
              </h1>
              <p className="text-lg md:text-xl text-white/70 mt-2">
                {currentDonghua.titleChinese}
              </p>
            </div>

            {/* Meta info */}
            <div className="flex flex-wrap items-center gap-4 text-white/80">
              <div className="flex items-center gap-1.5">
                <Star className="w-5 h-5 text-yellow-400 fill-yellow-400" />
                <span className="font-semibold">{currentDonghua.rating}</span>
              </div>
              <span className="w-1 h-1 rounded-full bg-white/40" />
              <span>{currentDonghua.episodes} Episodes</span>
              <span className="w-1 h-1 rounded-full bg-white/40" />
              <span>{currentDonghua.studio}</span>
            </div>

            {/* Genres */}
            <div className="flex flex-wrap gap-2">
              {currentDonghua.genres.map((genre) => (
                <span
                  key={genre}
                  className="px-3 py-1 text-sm rounded-full bg-white/10 text-white/90 backdrop-blur-sm border border-white/10"
                >
                  {genre}
                </span>
              ))}
            </div>

            {/* Synopsis */}
            <p className="text-white/70 text-sm md:text-base line-clamp-3 max-w-xl">
              {currentDonghua.synopsis}
            </p>

            {/* Actions */}
            <div className="flex flex-wrap gap-3 pt-2">
              <Link to={`/watch/${currentDonghua.id}`}>
                <Button size="lg" className="gap-2 shadow-lg shadow-primary/30">
                  <Play className="w-5 h-5 fill-current" />
                  Watch Now
                </Button>
              </Link>
              <Link to={`/watch/${currentDonghua.id}`}>
                <Button size="lg" variant="outline" className="gap-2 border-white/30 text-white hover:bg-white/10 hover:text-white backdrop-blur-sm">
                  <Info className="w-5 h-5" />
                  More Info
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </div>

      {/* Navigation arrows */}
      <button
        onClick={goToPrevious}
        className="absolute left-4 top-1/2 -translate-y-1/2 z-20 p-2 rounded-full bg-black/30 backdrop-blur-sm border border-white/10 text-white hover:bg-black/50 transition-colors hidden md:flex"
        aria-label="Previous slide"
      >
        <ChevronLeft className="w-6 h-6" />
      </button>
      <button
        onClick={goToNext}
        className="absolute right-4 top-1/2 -translate-y-1/2 z-20 p-2 rounded-full bg-black/30 backdrop-blur-sm border border-white/10 text-white hover:bg-black/50 transition-colors hidden md:flex"
        aria-label="Next slide"
      >
        <ChevronRight className="w-6 h-6" />
      </button>

      {/* Dots indicator */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 z-20 flex gap-2">
        {featured.map((_, index) => (
          <button
            key={index}
            onClick={() => {
              setIsAutoPlaying(false);
              setCurrentIndex(index);
            }}
            className={`w-2 h-2 rounded-full transition-all duration-300 ${
              index === currentIndex 
                ? "w-8 bg-primary" 
                : "bg-white/40 hover:bg-white/60"
            }`}
            aria-label={`Go to slide ${index + 1}`}
          />
        ))}
      </div>
    </div>
  );
}
