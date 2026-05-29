"use client";

import { ProfileAvatar } from "./profile-avatar";
import { Badge } from "@/components/ui/badge";
import { Calendar, MapPin, Droplets, AlertTriangle } from "lucide-react";
import { PatientProfile } from "@/lib/profile/types";
import { format } from "date-fns";

interface ProfileHeaderProps {
  profile: PatientProfile;
}

export function ProfileHeader({ profile }: ProfileHeaderProps) {
  const age = profile.dob
    ? Math.floor(
        (new Date().getTime() - new Date(profile.dob).getTime()) /
          (365.25 * 24 * 60 * 60 * 1000)
      )
    : null;

  return (
    <div className="flex flex-col items-center gap-4 sm:flex-row sm:items-start">
      <ProfileAvatar name={profile.name} avatarUrl={profile.avatarUrl} />
      
      <div className="flex-1 space-y-2 text-center sm:text-left">
        <div className="flex flex-col sm:flex-row sm:items-center gap-2">
          <h2 className="text-2xl font-bold">{profile.name}</h2>
          <Badge variant="outline" className="capitalize w-fit mx-auto sm:mx-0">
            {profile.gender}
          </Badge>
        </div>

        <div className="flex flex-wrap items-center justify-center sm:justify-start gap-3 text-sm text-muted-foreground">
          {age !== null && (
            <span className="flex items-center gap-1">
              <Calendar className="h-3.5 w-3.5" />
              {age} years old
            </span>
          )}
          {profile.address && (
            <span className="flex items-center gap-1">
              <MapPin className="h-3.5 w-3.5" />
              {profile.address}
            </span>
          )}
        </div>

        <div className="flex flex-wrap items-center justify-center sm:justify-start gap-2 pt-1">
          {profile.bloodType && (
            <Badge variant="secondary" className="gap-1">
              <Droplets className="h-3 w-3" />
              {profile.bloodType}
            </Badge>
          )}
          {profile.allergies && (
            <Badge variant="destructive" className="gap-1">
              <AlertTriangle className="h-3 w-3" />
              Allergies
            </Badge>
          )}
        </div>
      </div>
    </div>
  );
}