// components/reviews/review-card.tsx
"use client";

import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { RatingStars } from "@/components/reviews/rating-stars";

interface Review {
  id: string;
  patientId: string;
  rating: number;
  text: string | null;
  isVerified: boolean;
  createdAt: string;
  patient?: {
    userId: string;
    name: string;
    avatarUrl: string | null;
  };
}

interface ReviewCardProps {
  review: Review;
}

export function ReviewCard({ review }: ReviewCardProps) {
  const patientName = review.patient?.name ?? "Anonymous";
  const avatarUrl   = review.patient?.avatarUrl ?? undefined;
  const initials    = patientName
    .split(" ")
    .map((n) => n[0])
    .join("")
    .slice(0, 2);

  return (
    <div className="rounded-lg border border-border p-4 space-y-3">
      {/* Header */}
      <div className="flex items-start justify-between gap-3">
        <div className="flex items-center gap-3 min-w-0">
          <Avatar className="h-9 w-9 shrink-0">
            <AvatarImage src={avatarUrl} />
            <AvatarFallback>{initials}</AvatarFallback>
          </Avatar>
          <div className="min-w-0">
            <p className="font-medium text-foreground truncate">{patientName}</p>
            <p className="text-xs text-muted-foreground">
              {new Date(review.createdAt).toLocaleDateString()}
            </p>
          </div>
        </div>
        <div className="shrink-0">
          <RatingStars rating={review.rating} size="sm" />
        </div>
      </div>

      {/* Text */}
      {review.text && (
        <p className="text-sm text-foreground leading-relaxed">{review.text}</p>
      )}

      {/* Badge */}
      {review.isVerified && (
        <Badge variant="secondary" className="text-xs">
          ✓ Verified Visit
        </Badge>
      )}
    </div>
  );
}