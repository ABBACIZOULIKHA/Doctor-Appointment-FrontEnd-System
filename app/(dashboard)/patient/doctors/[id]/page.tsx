"use client";

import { useState, use } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import {
  Star,
  MapPin,
  Clock,
  BadgeCheck,
  Globe,
  Phone,
  Mail,
  Calendar,
  ArrowLeft,
  Loader2,
} from "lucide-react";
import { Header } from "@/components/dashboard/header";
import { TimeSlotPicker } from "@/components/appointments/time-slot-picker";
import { ReviewCard } from "@/components/reviews/review-card";
import { RatingStars } from "@/components/reviews/rating-stars";
import { Button } from "@/components/ui/button";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { Separator } from "@/components/ui/separator";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import {
  getDoctorById,
  getReviewsByDoctor,
  formatCurrency,
  formatTime,
  doctors,
} from "@/lib/mock-data";
import Link from "next/link";
import { format } from "date-fns";

export default function DoctorProfilePage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = use(params);
  const router = useRouter();
  const searchParams = useSearchParams();
  const showBooking = searchParams.get("book") === "true";

  const [activeTab, setActiveTab] = useState(showBooking ? "book" : "about");
  const [selectedDate, setSelectedDate] = useState<Date | undefined>();
  const [selectedTime, setSelectedTime] = useState<string | undefined>();
  const [reason, setReason] = useState("");
  const [isBooking, setIsBooking] = useState(false);
  const [showConfirmDialog, setShowConfirmDialog] = useState(false);
  const [bookingSuccess, setBookingSuccess] = useState(false);

  const doctor = getDoctorById(id);
  const reviews = doctor ? getReviewsByDoctor(doctor.id) : [];

  if (!doctor) {
    return (
      <>
        <Header
          breadcrumbs={[
            { label: "Patient", href: "/patient" },
            { label: "Find Doctors", href: "/patient/doctors" },
            { label: "Not Found" },
          ]}
        />
        <div className="flex flex-1 flex-col items-center justify-center p-8">
          <h1 className="text-2xl font-bold">Doctor Not Found</h1>
          <p className="mt-2 text-muted-foreground">
            The doctor you&apos;re looking for doesn&apos;t exist.
          </p>
          <Button className="mt-4" asChild>
            <Link href="/patient/doctors">Browse Doctors</Link>
          </Button>
        </div>
      </>
    );
  }

  const handleBookAppointment = async () => {
    if (!selectedDate || !selectedTime) return;

    setIsBooking(true);
    // Simulate API call
    await new Promise((resolve) => setTimeout(resolve, 1500));
    setIsBooking(false);
    setShowConfirmDialog(false);
    setBookingSuccess(true);
  };

  const dayNames = [
    "Sunday",
    "Monday",
    "Tuesday",
    "Wednesday",
    "Thursday",
    "Friday",
    "Saturday",
  ];

  return (
    <>
      <Header
        breadcrumbs={[
          { label: "Patient", href: "/patient" },
          { label: "Find Doctors", href: "/patient/doctors" },
          { label: doctor.name },
        ]}
      />

      <div className="flex-1 p-4 md:p-6">
        {/* Back Button */}
        <Button
          variant="ghost"
          size="sm"
          className="mb-4"
          onClick={() => router.back()}
        >
          <ArrowLeft className="mr-2 h-4 w-4" />
          Back
        </Button>

        {/* Doctor Header */}
        <Card className="mb-6">
          <CardContent className="p-6">
            <div className="flex flex-col gap-6 md:flex-row">
              {/* Avatar */}
              <div className="flex flex-col items-center gap-4">
                <Avatar className="h-32 w-32 border-4 border-background shadow-lg">
                  <AvatarImage src={doctor.avatar} alt={doctor.name} />
                  <AvatarFallback className="text-3xl">
                    {doctor.name
                      .split(" ")
                      .map((n) => n[0])
                      .join("")}
                  </AvatarFallback>
                </Avatar>
                {doctor.isVerified && (
                  <Badge className="gap-1 bg-primary/10 text-primary border-primary/20">
                    <BadgeCheck className="h-3 w-3" />
                    Verified Doctor
                  </Badge>
                )}
              </div>

              {/* Info */}
              <div className="flex-1 space-y-4">
                <div>
                  <h1 className="text-2xl font-bold">{doctor.name}</h1>
                  <p className="text-lg text-primary font-medium">
                    {doctor.specialty}
                    {doctor.subSpecialty && (
                      <span className="text-muted-foreground">
                        {" "}
                        / {doctor.subSpecialty}
                      </span>
                    )}
                  </p>
                </div>

                <div className="flex flex-wrap items-center gap-4">
                  <div className="flex items-center gap-1">
                    <RatingStars rating={doctor.rating} />
                    <span className="font-semibold">{doctor.rating}</span>
                    <span className="text-sm text-muted-foreground">
                      ({doctor.reviewCount} reviews)
                    </span>
                  </div>
                  <Badge variant="outline" className="gap-1">
                    <Clock className="h-3 w-3" />
                    {doctor.experience} years experience
                  </Badge>
                </div>

                <div className="flex flex-wrap gap-2">
                  {doctor.qualifications.map((qual) => (
                    <Badge key={qual} variant="secondary">
                      {qual}
                    </Badge>
                  ))}
                </div>

                <div className="grid gap-2 text-sm sm:grid-cols-2">
                  <div className="flex items-center gap-2">
                    <MapPin className="h-4 w-4 text-muted-foreground" />
                    <span>
                      {doctor.clinicName}, {doctor.wilaya}
                    </span>
                  </div>
                  <div className="flex items-center gap-2">
                    <Globe className="h-4 w-4 text-muted-foreground" />
                    <span>{doctor.languages.join(", ")}</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <Phone className="h-4 w-4 text-muted-foreground" />
                    <span>{doctor.phone}</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <Mail className="h-4 w-4 text-muted-foreground" />
                    <span>{doctor.email}</span>
                  </div>
                </div>
              </div>

              {/* Consultation Fee & CTA */}
              <div className="flex flex-col items-center justify-center gap-3 rounded-lg bg-primary/5 p-6 min-w-[200px]">
                <p className="text-sm text-muted-foreground">Consultation Fee</p>
                <p className="text-3xl font-bold text-primary">
                  {formatCurrency(doctor.consultationFee)}
                </p>
                <Button
                  size="lg"
                  className="w-full"
                  onClick={() => setActiveTab("book")}
                  disabled={!doctor.isAvailable}
                >
                  <Calendar className="mr-2 h-4 w-4" />
                  {doctor.isAvailable ? "Book Appointment" : "Currently Unavailable"}
                </Button>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Tabs */}
        <Tabs value={activeTab} onValueChange={setActiveTab}>
          <TabsList className="grid w-full grid-cols-3 lg:w-[400px]">
            <TabsTrigger value="about">About</TabsTrigger>
            <TabsTrigger value="reviews">Reviews ({reviews.length})</TabsTrigger>
            <TabsTrigger value="book">Book Now</TabsTrigger>
          </TabsList>

          {/* About Tab */}
          <TabsContent value="about" className="mt-6 space-y-6">
            <Card>
              <CardHeader>
                <CardTitle>About Dr. {doctor.name.split(" ").pop()}</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-muted-foreground leading-relaxed">
                  {doctor.bio}
                </p>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Working Hours</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="grid gap-2">
                  {doctor.workingHours.map((wh) => (
                    <div
                      key={wh.dayOfWeek}
                      className="flex items-center justify-between rounded-lg border p-3"
                    >
                      <span className="font-medium">{dayNames[wh.dayOfWeek]}</span>
                      {wh.isActive ? (
                        <span className="text-sm">
                          {formatTime(wh.startTime)} - {formatTime(wh.endTime)}
                        </span>
                      ) : (
                        <Badge variant="secondary">Closed</Badge>
                      )}
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Clinic Location</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="font-medium">{doctor.clinicName}</p>
                <p className="text-sm text-muted-foreground">
                  {doctor.clinicAddress}
                </p>
                <p className="text-sm text-muted-foreground">{doctor.wilaya}</p>
              </CardContent>
            </Card>
          </TabsContent>

          {/* Reviews Tab */}
          <TabsContent value="reviews" className="mt-6 space-y-4">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="text-4xl font-bold">{doctor.rating}</div>
                <div>
                  <RatingStars rating={doctor.rating} size="lg" />
                  <p className="text-sm text-muted-foreground">
                    Based on {doctor.reviewCount} reviews
                  </p>
                </div>
              </div>
            </div>

            <Separator />

            {reviews.length > 0 ? (
              <div className="space-y-3">
                {reviews.map((review) => (
                  <ReviewCard key={review.id} review={review} />
                ))}
              </div>
            ) : (
              <div className="flex flex-col items-center justify-center py-12 text-center">
                <Star className="h-12 w-12 text-muted-foreground/30" />
                <h3 className="mt-4 font-semibold">No reviews yet</h3>
                <p className="mt-1 text-sm text-muted-foreground">
                  Be the first to review this doctor
                </p>
              </div>
            )}
          </TabsContent>

          {/* Book Tab */}
          <TabsContent value="book" className="mt-6 space-y-6">
            {bookingSuccess ? (
              <Card>
                <CardContent className="flex flex-col items-center justify-center py-12 text-center">
                  <div className="rounded-full bg-success/10 p-4">
                    <Calendar className="h-8 w-8 text-success" />
                  </div>
                  <h3 className="mt-4 text-xl font-semibold">
                    Appointment Booked Successfully!
                  </h3>
                  <p className="mt-2 text-muted-foreground max-w-md">
                    Your appointment with {doctor.name} has been confirmed. You
                    will receive a confirmation email shortly.
                  </p>
                  <div className="mt-6 flex gap-3">
                    <Button asChild>
                      <Link href="/patient/appointments">View My Appointments</Link>
                    </Button>
                    <Button variant="outline" asChild>
                      <Link href="/patient/doctors">Find More Doctors</Link>
                    </Button>
                  </div>
                </CardContent>
              </Card>
            ) : (
              <>
                <TimeSlotPicker
                  doctor={doctor}
                  selectedDate={selectedDate}
                  onDateChange={(date) => {
                    setSelectedDate(date);
                    setSelectedTime(undefined);
                  }}
                  selectedTime={selectedTime}
                  onTimeChange={setSelectedTime}
                />

                {selectedDate && selectedTime && (
                  <Card>
                    <CardHeader>
                      <CardTitle>Appointment Details</CardTitle>
                    </CardHeader>
                    <CardContent className="space-y-4">
                      <div className="space-y-2">
                        <Label htmlFor="reason">
                          Reason for Visit (Optional)
                        </Label>
                        <Textarea
                          id="reason"
                          placeholder="Describe your symptoms or reason for booking..."
                          value={reason}
                          onChange={(e) => setReason(e.target.value)}
                          rows={3}
                        />
                      </div>

                      <Separator />

                      <div className="space-y-2 text-sm">
                        <div className="flex justify-between">
                          <span className="text-muted-foreground">Doctor</span>
                          <span className="font-medium">{doctor.name}</span>
                        </div>
                        <div className="flex justify-between">
                          <span className="text-muted-foreground">Date</span>
                          <span className="font-medium">
                            {format(selectedDate, "EEEE, MMMM d, yyyy")}
                          </span>
                        </div>
                        <div className="flex justify-between">
                          <span className="text-muted-foreground">Time</span>
                          <span className="font-medium">
                            {formatTime(selectedTime)}
                          </span>
                        </div>
                        <div className="flex justify-between">
                          <span className="text-muted-foreground">
                            Consultation Fee
                          </span>
                          <span className="font-medium text-primary">
                            {formatCurrency(doctor.consultationFee)}
                          </span>
                        </div>
                      </div>

                      <Button
                        size="lg"
                        className="w-full"
                        onClick={() => setShowConfirmDialog(true)}
                      >
                        Confirm Booking
                      </Button>
                    </CardContent>
                  </Card>
                )}
              </>
            )}
          </TabsContent>
        </Tabs>
      </div>

      {/* Confirmation Dialog */}
      <Dialog open={showConfirmDialog} onOpenChange={setShowConfirmDialog}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Confirm Your Appointment</DialogTitle>
            <DialogDescription>
              Please review your appointment details before confirming.
            </DialogDescription>
          </DialogHeader>

          {selectedDate && selectedTime && (
            <div className="space-y-3 py-4">
              <div className="flex items-center gap-3">
                <Avatar>
                  <AvatarImage src={doctor.avatar} alt={doctor.name} />
                  <AvatarFallback>
                    {doctor.name
                      .split(" ")
                      .map((n) => n[0])
                      .join("")}
                  </AvatarFallback>
                </Avatar>
                <div>
                  <p className="font-medium">{doctor.name}</p>
                  <p className="text-sm text-muted-foreground">
                    {doctor.specialty}
                  </p>
                </div>
              </div>

              <Separator />

              <div className="space-y-1 text-sm">
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Date & Time</span>
                  <span>
                    {format(selectedDate, "MMM d, yyyy")} at{" "}
                    {formatTime(selectedTime)}
                  </span>
                </div>
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Location</span>
                  <span>{doctor.clinicName}</span>
                </div>
                <div className="flex justify-between font-medium">
                  <span>Total</span>
                  <span className="text-primary">
                    {formatCurrency(doctor.consultationFee)}
                  </span>
                </div>
              </div>
            </div>
          )}

          <DialogFooter>
            <Button
              variant="outline"
              onClick={() => setShowConfirmDialog(false)}
              disabled={isBooking}
            >
              Cancel
            </Button>
            <Button onClick={handleBookAppointment} disabled={isBooking}>
              {isBooking ? (
                <>
                  <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                  Booking...
                </>
              ) : (
                "Confirm & Pay"
              )}
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </>
  );
}
