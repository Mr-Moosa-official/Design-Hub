"use client";

import { Star } from "lucide-react";
import { cn } from "@/lib/utils";

type StarRatingProps = {
  rating: number;
  totalStars?: number;
  className?: string;
  starClassName?: string;
};

export function StarRating({ rating, totalStars = 5, className, starClassName }: StarRatingProps) {
  return (
    <div className={cn("flex items-center gap-1", className)}>
      {[...Array(totalStars)].map((_, i) => (
        <Star
          key={i}
          className={cn(
            "size-5",
            i < rating
              ? "fill-primary text-primary"
              : "fill-muted-foreground/50 text-muted-foreground/50",
            starClassName
          )}
        />
      ))}
    </div>
  );
}
