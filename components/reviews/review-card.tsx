import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Card, CardContent } from "@/components/ui/card";
import { RatingStars } from "./rating-stars";
import { type Review, type Patient, getPatientById } from "@/lib/mock-data";
import { formatDistanceToNow } from "date-fns";

interface ReviewCardProps {
  review: Review;
  patient?: Patient;
}

export function ReviewCard({ review, patient }: ReviewCardProps) {
  const reviewPatient = patient || getPatientById(review.patientId);
  const displayName = review.isAnonymous
    ? "Anonymous Patient"
    : reviewPatient?.name || "Patient";
  const avatarSeed = review.isAnonymous ? "Anonymous" : reviewPatient?.name;

  return (
    <Card>
      <CardContent className="p-4">
        <div className="flex items-start gap-3">
          <Avatar className="h-10 w-10">
            {!review.isAnonymous && reviewPatient?.avatar ? (
              <AvatarImage src={reviewPatient.avatar} alt={displayName} />
            ) : null}
            <AvatarFallback>
              {review.isAnonymous
                ? "A"
                : displayName
                    .split(" ")
                    .map((n) => n[0])
                    .join("")}
            </AvatarFallback>
          </Avatar>

          <div className="flex-1 space-y-1">
            <div className="flex items-center justify-between gap-2">
              <div className="flex items-center gap-2">
                <span className="font-medium">{displayName}</span>
                <RatingStars rating={review.rating} size="sm" />
              </div>
              <span className="text-xs text-muted-foreground">
                {formatDistanceToNow(new Date(review.createdAt), {
                  addSuffix: true,
                })}
              </span>
            </div>
            <p className="text-sm text-muted-foreground">{review.comment}</p>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}
