"use client";

import Link from "next/link";
import { Star, MapPin, Clock, BadgeCheck, Globe } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { cn } from "@/lib/utils";

// ── Type matching the API response from GET /doctors ──────────────────────────

interface DoctorClinic {
  clinicId: string;
  consultationFee: number;
  name: string | null;
  address: string | null;
}

interface Doctor {
  userId: string;
  name: string;
  specialization: string;
  wilaya: string | null;
  experienceYears: number;
  bio: string | null;
  avatarUrl: string | null;
  licenseNumber: string | null;
  languages: string[] | null;
  ratingAverage: number;
  totalReviews: number;
  clinics: DoctorClinic[];
}

interface DoctorCardProps {
  doctor: Doctor;
  className?: string;
}

function formatCurrency(amount: number): string {
  return new Intl.NumberFormat("fr-DZ", {
    style: "currency",
    currency: "DZD",
    maximumFractionDigits: 0,
  }).format(amount);
}

// ── Component ─────────────────────────────────────────────────────────────────

export function DoctorCard({ doctor, className }: DoctorCardProps) {
  const primaryClinic   = doctor.clinics?.[0] ?? null;
  const consultationFee = primaryClinic?.consultationFee ?? 0;
  const languages       = doctor.languages ?? [];

  return (
    <Card
      className={cn(
        "group overflow-hidden transition-all hover:shadow-lg hover:border-primary/20",
        className
      )}
    >
      <CardContent className="p-0">
        <div className="flex flex-col sm:flex-row">

          {/* Avatar */}
          <div className="relative flex items-center justify-center bg-gradient-to-br from-primary/5 to-secondary/5 p-6 sm:w-48">
            <Avatar className="h-24 w-24 border-4 border-background shadow-lg">
              <AvatarImage src={doctor.avatarUrl ?? undefined} alt={doctor.name} />
              <AvatarFallback className="text-2xl">
                {doctor.name.split(" ").map((n) => n[0]).join("").slice(0, 2)}
              </AvatarFallback>
            </Avatar>
            {doctor.licenseNumber && (
              <div className="absolute bottom-4 right-4 sm:bottom-2 sm:right-2">
                <Badge variant="secondary" className="gap-1 bg-primary/10 text-primary">
                  <BadgeCheck className="h-3 w-3" />
                  Verified
                </Badge>
              </div>
            )}
          </div>

          {/* Details */}
          <div className="flex flex-1 flex-col p-4 sm:p-5">
            <div className="flex items-start justify-between gap-2">
              <div>
                <Link
                  href={`/patient/doctors/${doctor.userId}`}
                  className="text-lg font-semibold hover:text-primary transition-colors"
                >
                  {doctor.name}
                </Link>
                <p className="text-sm text-primary font-medium">
                  {doctor.specialization}
                </p>
              </div>
              <div className="flex items-center gap-1 rounded-lg bg-accent/50 px-2 py-1">
                <Star className="h-4 w-4 fill-accent text-accent" />
                <span className="font-semibold">
                  {Number(doctor.ratingAverage).toFixed(1)}
                </span>
                <span className="text-xs text-muted-foreground">
                  ({doctor.totalReviews})
                </span>
              </div>
            </div>

            <div className="mt-3 flex flex-wrap gap-2">
              <Badge variant="outline" className="gap-1">
                <Clock className="h-3 w-3" />
                {doctor.experienceYears} years exp.
              </Badge>

              {doctor.wilaya && (
                <Badge variant="outline" className="gap-1">
                  <MapPin className="h-3 w-3" />
                  {doctor.wilaya}
                </Badge>
              )}

              {languages.length > 0 && (
                <Badge variant="outline" className="gap-1">
                  <Globe className="h-3 w-3" />
                  {languages.slice(0, 2).join(", ")}
                  {languages.length > 2 && "..."}
                </Badge>
              )}
            </div>

            {doctor.bio && (
              <p className="mt-3 text-sm text-muted-foreground line-clamp-2">
                {doctor.bio}
              </p>
            )}

            <div className="mt-auto flex items-center justify-between border-t pt-4 mt-4">
              <div>
                <p className="text-xs text-muted-foreground">Consultation Fee</p>
                <p className="text-lg font-bold text-primary">
                  {formatCurrency(consultationFee)}
                </p>
              </div>
              <div className="flex gap-2">
                <Button variant="outline" size="sm" asChild>
                  <Link href={`/patient/doctors/${doctor.userId}`}>
                    View Profile
                  </Link>
                </Button>
                <Button size="sm" asChild>
                  <Link href={`/patient/doctors/${doctor.userId}?book=true`}>
                    Book Now
                  </Link>
                </Button>
              </div>
            </div>
          </div>

        </div>
      </CardContent>
    </Card>
  );
}