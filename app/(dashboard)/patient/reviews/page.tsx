"use client";

import { useState, useEffect, useMemo } from "react";
import { Header } from "@/components/dashboard/header";
import { Button } from "@/components/ui/button";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { RatingStars } from "@/components/reviews/rating-stars";
import { Star, Loader2, AlertCircle, MessageSquare } from "lucide-react";
import Link from "next/link";
import { apiClient } from "@/lib/api-client";

// ── Types ─────────────────────────────────────────────────────────────────────

interface DoctorInfo {
  userId: string;
  name: string;
  specialization: string;
  wilaya: string | null;
  avatarUrl: string | null;
  ratingAverage: string;
  totalReviews: number;
}

interface Review {
  id: string;
  createdAt: string;
  updatedAt: string;
  patientId: string;
  doctorId: string;
  rating: number;
  text: string | null;
  isVerified: boolean;
  doctor: DoctorInfo;
}

// ── Tabs config ───────────────────────────────────────────────────────────────

const tabs: { value: string; label: string }[] = [
  { value: "all",      label: "All"      },
  { value: "5",        label: "5 Stars"  },
  { value: "4",        label: "4 Stars"  },
  { value: "3",        label: "3 Stars"  },
  { value: "2",        label: "2 Stars"  },
  { value: "1",        label: "1 Star"   },
];

// ── Page ──────────────────────────────────────────────────────────────────────

export default function PatientReviewsPage() {
  const [activeTab, setActiveTab]     = useState("all");
  const [reviews, setReviews]         = useState<Review[]>([]);
  const [isLoading, setIsLoading]     = useState(true);
  const [error, setError]             = useState("");

  // ── Fetch ───────────────────────────────────────────────────────────────────

  useEffect(() => {
    const fetchReviews = async () => {
      setIsLoading(true);
      setError("");
      try {
        const data = await apiClient<Review[]>("/patients/reviews");
        const sorted = data.sort(
          (a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()
        );
        setReviews(sorted);
      } catch (err) {
        setError(err instanceof Error ? err.message : "Failed to load reviews");
      } finally {
        setIsLoading(false);
      }
    };

    fetchReviews();
  }, []);

  // ── Derived ─────────────────────────────────────────────────────────────────

  const filteredReviews = useMemo(() => {
    if (activeTab === "all") return reviews;
    return reviews.filter((r) => r.rating === parseInt(activeTab));
  }, [reviews, activeTab]);

  const counts = useMemo(() => {
    const result: Record<string, number> = { all: reviews.length };
    reviews.forEach((r) => {
      const key = String(r.rating);
      result[key] = (result[key] || 0) + 1;
    });
    return result;
  }, [reviews]);

  // ── Render ──────────────────────────────────────────────────────────────────

  return (
    <>
      <Header
        breadcrumbs={[
          { label: "Patient", href: "/patient" },
          { label: "My Reviews" },
        ]}
      />

      <div className="flex-1 space-y-6 p-4 md:p-6">
        {/* Page Header */}
        <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <h1 className="text-2xl font-bold tracking-tight">My Reviews</h1>
            <p className="text-muted-foreground">
              Reviews you have left for your doctors
            </p>
          </div>
          <Button asChild>
            <Link href="/patient/doctors">
              <Star className="mr-2 h-4 w-4" />
              Find a Doctor
            </Link>
          </Button>
        </div>

        {/* Loading */}
        {isLoading && (
          <div className="flex items-center justify-center py-16">
            <Loader2 className="h-8 w-8 animate-spin text-muted-foreground" />
          </div>
        )}

        {/* Error */}
        {!isLoading && error && (
          <div className="flex flex-col items-center justify-center py-16 text-center gap-3">
            <AlertCircle className="h-10 w-10 text-destructive" />
            <p className="text-sm text-destructive">{error}</p>
            <Button variant="outline" onClick={() => window.location.reload()}>
              Try again
            </Button>
          </div>
        )}

        {/* Tabs */}
        {!isLoading && !error && (
          <Tabs value={activeTab} onValueChange={setActiveTab}>
            <TabsList className="grid w-full grid-cols-6 lg:w-auto lg:inline-grid">
              {tabs.map((tab) => (
                <TabsTrigger key={tab.value} value={tab.value} className="gap-1">
                  {tab.label}
                  {counts[tab.value] !== undefined && (
                    <span className="hidden sm:inline text-xs text-muted-foreground">
                      ({counts[tab.value] || 0})
                    </span>
                  )}
                </TabsTrigger>
              ))}
            </TabsList>

            {tabs.map((tab) => (
              <TabsContent key={tab.value} value={tab.value} className="mt-6">
                {filteredReviews.length > 0 ? (
                  <div className="space-y-3">
                    {filteredReviews.map((review) => (
                      <ReviewCard key={review.id} review={review} />
                    ))}
                  </div>
                ) : (
                  <div className="flex flex-col items-center justify-center py-16 text-center">
                    <MessageSquare className="h-16 w-16 text-muted-foreground/30" />
                    <h3 className="mt-4 text-lg font-semibold">
                      No {activeTab !== "all" ? `${activeTab}-star` : ""} reviews
                    </h3>
                    <p className="mt-2 text-sm text-muted-foreground max-w-sm">
                      {activeTab === "all"
                        ? "You haven't left any reviews yet. Book an appointment to get started."
                        : `You don't have any ${activeTab}-star reviews.`}
                    </p>
                    {activeTab === "all" && (
                      <Button className="mt-4" asChild>
                        <Link href="/patient/doctors">Find a Doctor</Link>
                      </Button>
                    )}
                  </div>
                )}
              </TabsContent>
            ))}
          </Tabs>
        )}
      </div>
    </>
  );
}

// ── Review Card ───────────────────────────────────────────────────────────────

function ReviewCard({ review }: { review: Review }) {
  return (
    <div className="rounded-lg border border-border bg-card p-4 space-y-3">
      {/* Header row */}
      <div className="flex items-start justify-between gap-3">
        <div className="flex items-center gap-3 min-w-0">
          <Avatar className="h-10 w-10 shrink-0">
            <AvatarImage src={review.doctor.avatarUrl ?? undefined} />
            <AvatarFallback>
              {review.doctor.name
                .split(" ")
                .map((n) => n[0])
                .join("")
                .slice(0, 2)}
            </AvatarFallback>
          </Avatar>
          <div className="min-w-0">
            <p className="font-medium text-foreground truncate">{review.doctor.name}</p>
            <p className="text-xs text-muted-foreground truncate">
              {review.doctor.specialization}
              {review.doctor.wilaya ? ` · ${review.doctor.wilaya}` : ""}
            </p>
          </div>
        </div>
        <div className="flex flex-col items-end gap-1 shrink-0">
          <RatingStars rating={review.rating} size="sm" />
          <p className="text-xs text-muted-foreground">
            {new Date(review.createdAt).toLocaleDateString()}
          </p>
        </div>
      </div>

      {/* Review text */}
      {review.text && (
        <p className="text-sm text-foreground leading-relaxed">{review.text}</p>
      )}

      {/* Footer */}
      <div className="flex items-center gap-2">
        {review.isVerified && (
          <Badge variant="secondary" className="text-xs">
            ✓ Verified Visit
          </Badge>
        )}
      </div>
    </div>
  );
}