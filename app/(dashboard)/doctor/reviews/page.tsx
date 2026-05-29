"use client"

import { useState } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Textarea } from "@/components/ui/textarea"
import { Avatar, AvatarFallback } from "@/components/ui/avatar"
import { Badge } from "@/components/ui/badge"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { RatingStars } from "@/components/reviews/rating-stars"
import { Star, ThumbsUp, MessageSquare, TrendingUp, Filter } from "lucide-react"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"

// ── Static Data ───────────────────────────────────────────────────────────────

const staticReviews = [
  {
    id: "r1",
    patientName: "Sarah Johnson",
    rating: 5,
    date: "2026-05-10",
    comment: "Dr. Ahmed was incredibly thorough and took the time to explain everything clearly. Highly recommend!",
    doctorReply: "Thank you so much for your kind words, Sarah! It was a pleasure to help.",
  },
  {
    id: "r2",
    patientName: "Mohamed Bensalem",
    rating: 4,
    date: "2026-05-08",
    comment: "Very professional and knowledgeable. The wait time was a bit long but the consultation was excellent.",
    doctorReply: null,
  },
  {
    id: "r3",
    patientName: "Amina Khelil",
    rating: 5,
    date: "2026-05-05",
    comment: "Best doctor I've visited. Friendly, attentive and gave me a very detailed treatment plan.",
    doctorReply: null,
  },
  {
    id: "r4",
    patientName: "Karim Ouldbey",
    rating: 3,
    date: "2026-04-28",
    comment: "Good consultation but the clinic was quite crowded. Would appreciate better scheduling.",
    doctorReply: "Thank you for the feedback, Karim. We are working on improving our scheduling system.",
  },
  {
    id: "r5",
    patientName: "Fatima Zahra",
    rating: 5,
    date: "2026-04-20",
    comment: "Exceptional care and follow-up. I felt truly heard during the entire visit.",
    doctorReply: null,
  },
  {
    id: "r6",
    patientName: "Youssef Hamdi",
    rating: 2,
    date: "2026-04-15",
    comment: "The appointment was too short and I felt some of my concerns were not fully addressed.",
    doctorReply: null,
  },
]

// ── Derived Stats ─────────────────────────────────────────────────────────────

const totalReviews = staticReviews.length
const averageRating = staticReviews.reduce((acc, r) => acc + r.rating, 0) / totalReviews
const positivePercent = Math.round(
  (staticReviews.filter(r => r.rating >= 4).length / totalReviews) * 100
)
const ratingDistribution = [5, 4, 3, 2, 1].map(rating => ({
  rating,
  count: staticReviews.filter(r => r.rating === rating).length,
  percentage: (staticReviews.filter(r => r.rating === rating).length / totalReviews) * 100,
}))

// ── Component ─────────────────────────────────────────────────────────────────

export default function DoctorReviewsPage() {
  const [replyingTo, setReplyingTo] = useState<string | null>(null)
  const [replyText, setReplyText] = useState("")
  const [filter, setFilter] = useState("all")
  const [replies, setReplies] = useState<Record<string, string>>(
    Object.fromEntries(
      staticReviews
        .filter(r => r.doctorReply)
        .map(r => [r.id, r.doctorReply as string])
    )
  )

  const filteredReviews =
    filter === "all"
      ? staticReviews
      : staticReviews.filter(r => r.rating === parseInt(filter))

  const handleReply = (reviewId: string) => {
    if (!replyText.trim()) return
    setReplies(prev => ({ ...prev, [reviewId]: replyText }))
    setReplyingTo(null)
    setReplyText("")
  }

  const ReviewCard = ({ review }: { review: typeof staticReviews[0] }) => (
    <div className="rounded-lg border border-border p-4 space-y-3">
      <div className="flex items-start justify-between">
        <div className="flex items-center gap-3">
          <Avatar>
            <AvatarFallback>
              {review.patientName.split(" ").map(n => n[0]).join("")}
            </AvatarFallback>
          </Avatar>
          <div>
            <h4 className="font-medium text-foreground">{review.patientName}</h4>
            <p className="text-xs text-muted-foreground">
              {new Date(review.date).toLocaleDateString()}
            </p>
          </div>
        </div>
        <RatingStars rating={review.rating} size="sm" />
      </div>

      <p className="text-sm text-foreground">{review.comment}</p>

      {replies[review.id] ? (
        <div className="ml-8 rounded-lg bg-muted/50 p-3">
          <p className="text-xs font-medium text-primary mb-1">Your Reply</p>
          <p className="text-sm text-muted-foreground">{replies[review.id]}</p>
        </div>
      ) : replyingTo === review.id ? (
        <div className="ml-8 space-y-2">
          <Textarea
            placeholder="Write your reply..."
            value={replyText}
            onChange={e => setReplyText(e.target.value)}
            rows={3}
          />
          <div className="flex gap-2">
            <Button size="sm" onClick={() => handleReply(review.id)}>
              Submit Reply
            </Button>
            <Button
              size="sm"
              variant="outline"
              onClick={() => { setReplyingTo(null); setReplyText("") }}
            >
              Cancel
            </Button>
          </div>
        </div>
      ) : (
        <Button size="sm" variant="outline" onClick={() => setReplyingTo(review.id)}>
          <MessageSquare className="mr-2 h-4 w-4" />
          Reply
        </Button>
      )}
    </div>
  )

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold tracking-tight text-foreground">Patient Reviews</h1>
        <p className="text-muted-foreground">See what your patients are saying about you</p>
      </div>

      {/* Stats Overview */}
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <Card>
          <CardContent className="pt-6">
            <div className="flex items-center gap-4">
              <div className="flex h-12 w-12 items-center justify-center rounded-full bg-accent/20">
                <Star className="h-6 w-6 text-accent" />
              </div>
              <div>
                <p className="text-2xl font-bold text-foreground">{averageRating.toFixed(1)}</p>
                <p className="text-sm text-muted-foreground">Average Rating</p>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="pt-6">
            <div className="flex items-center gap-4">
              <div className="flex h-12 w-12 items-center justify-center rounded-full bg-primary/10">
                <MessageSquare className="h-6 w-6 text-primary" />
              </div>
              <div>
                <p className="text-2xl font-bold text-foreground">{totalReviews}</p>
                <p className="text-sm text-muted-foreground">Total Reviews</p>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="pt-6">
            <div className="flex items-center gap-4">
              <div className="flex h-12 w-12 items-center justify-center rounded-full bg-success/20">
                <ThumbsUp className="h-6 w-6 text-success" />
              </div>
              <div>
                <p className="text-2xl font-bold text-foreground">{positivePercent}%</p>
                <p className="text-sm text-muted-foreground">Positive Reviews</p>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="pt-6">
            <div className="flex items-center gap-4">
              <div className="flex h-12 w-12 items-center justify-center rounded-full bg-secondary/20">
                <TrendingUp className="h-6 w-6 text-secondary" />
              </div>
              <div>
                <p className="text-2xl font-bold text-foreground">+12%</p>
                <p className="text-sm text-muted-foreground">This Month</p>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      <div className="grid gap-6 lg:grid-cols-3">
        {/* Rating Distribution */}
        <Card>
          <CardHeader>
            <CardTitle>Rating Distribution</CardTitle>
            <CardDescription>Breakdown of your ratings</CardDescription>
          </CardHeader>
          <CardContent className="space-y-3">
            {ratingDistribution.map(({ rating, count, percentage }) => (
              <div key={rating} className="flex items-center gap-3">
                <span className="w-3 text-sm font-medium text-foreground">{rating}</span>
                <Star className="h-4 w-4 text-accent fill-accent" />
                <div className="flex-1 h-2 rounded-full bg-muted overflow-hidden">
                  <div
                    className="h-full rounded-full bg-accent transition-all"
                    style={{ width: `${percentage}%` }}
                  />
                </div>
                <span className="w-8 text-sm text-muted-foreground">{count}</span>
              </div>
            ))}
          </CardContent>
        </Card>

        {/* Reviews List */}
        <Card className="lg:col-span-2">
          <CardHeader>
            <div className="flex items-center justify-between">
              <div>
                <CardTitle>Recent Reviews</CardTitle>
                <CardDescription>Respond to patient feedback</CardDescription>
              </div>
              <Select value={filter} onValueChange={setFilter}>
                <SelectTrigger className="w-32">
                  <Filter className="mr-2 h-4 w-4" />
                  <SelectValue placeholder="Filter" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All Ratings</SelectItem>
                  <SelectItem value="5">5 Stars</SelectItem>
                  <SelectItem value="4">4 Stars</SelectItem>
                  <SelectItem value="3">3 Stars</SelectItem>
                  <SelectItem value="2">2 Stars</SelectItem>
                  <SelectItem value="1">1 Star</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </CardHeader>
          <CardContent>
            <Tabs defaultValue="all" className="space-y-4">
              <TabsList>
                <TabsTrigger value="all">All</TabsTrigger>
                <TabsTrigger value="pending">Pending Reply</TabsTrigger>
                <TabsTrigger value="replied">Replied</TabsTrigger>
              </TabsList>

              <TabsContent value="all" className="space-y-4">
                {filteredReviews.length > 0 ? (
                  filteredReviews.map(review => (
                    <ReviewCard key={review.id} review={review} />
                  ))
                ) : (
                  <div className="py-8 text-center text-muted-foreground">
                    <Star className="mx-auto h-12 w-12 mb-4 opacity-50" />
                    <p>No reviews for this rating</p>
                  </div>
                )}
              </TabsContent>

              <TabsContent value="pending" className="space-y-4">
                {staticReviews.filter(r => !replies[r.id]).length > 0 ? (
                  staticReviews
                    .filter(r => !replies[r.id])
                    .map(review => <ReviewCard key={review.id} review={review} />)
                ) : (
                  <div className="py-8 text-center text-muted-foreground">
                    <MessageSquare className="mx-auto h-12 w-12 mb-4 opacity-50" />
                    <p>No pending replies</p>
                  </div>
                )}
              </TabsContent>

              <TabsContent value="replied" className="space-y-4">
                {staticReviews.filter(r => replies[r.id]).length > 0 ? (
                  staticReviews
                    .filter(r => replies[r.id])
                    .map(review => (
                      <div key={review.id} className="rounded-lg border border-border p-4 space-y-3">
                        <div className="flex items-start justify-between">
                          <div className="flex items-center gap-3">
                            <Avatar>
                              <AvatarFallback>
                                {review.patientName.split(" ").map(n => n[0]).join("")}
                              </AvatarFallback>
                            </Avatar>
                            <div>
                              <h4 className="font-medium text-foreground">{review.patientName}</h4>
                              <p className="text-xs text-muted-foreground">
                                {new Date(review.date).toLocaleDateString()}
                              </p>
                            </div>
                          </div>
                          <Badge variant="secondary">Replied</Badge>
                        </div>
                        <p className="text-sm text-foreground">{review.comment}</p>
                        <div className="ml-8 rounded-lg bg-muted/50 p-3">
                          <p className="text-xs font-medium text-primary mb-1">Your Reply</p>
                          <p className="text-sm text-muted-foreground">{replies[review.id]}</p>
                        </div>
                      </div>
                    ))
                ) : (
                  <div className="py-8 text-center text-muted-foreground">
                    <MessageSquare className="mx-auto h-12 w-12 mb-4 opacity-50" />
                    <p>No replied reviews yet</p>
                  </div>
                )}
              </TabsContent>
            </Tabs>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}