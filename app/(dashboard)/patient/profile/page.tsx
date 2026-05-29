"use client";

import { useState, useEffect } from "react";
import { Header } from "@/components/dashboard/header";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Loader2, AlertCircle, User, FileText } from "lucide-react";
import { Button } from "@/components/ui/button";
import { apiClient } from "@/lib/api-client";
import { PatientProfile, MedicalHistoryItem } from "@/lib/profile/types";
import { ProfileHeader } from "@/components/profile/profile-header";
import { ProfileForm } from "@/components/profile/profile-form";
import { MedicalHistoryList } from "@/components/profile/medical-history-list";

export default function PatientProfilePage() {
  const [profile, setProfile] = useState<PatientProfile | null>(null);
  const [medicalHistory, setMedicalHistory] = useState<MedicalHistoryItem[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchData = async () => {
      setIsLoading(true);
      setError("");
      try {
        const [profileData, historyData] = await Promise.all([
          apiClient<PatientProfile>("/patients/profile"),
          apiClient<MedicalHistoryItem[]>("/patients/medical-history"),
        ]);
        setProfile(profileData);
        setMedicalHistory(historyData);
      } catch (err) {
        setError(err instanceof Error ? err.message : "Failed to load profile");
      } finally {
        setIsLoading(false);
      }
    };

    fetchData();
  }, []);

  const handleProfileUpdate = (updated: PatientProfile) => {
    setProfile(updated);
  };

  if (isLoading) {
    return (
      <>
        <Header breadcrumbs={[{ label: "Patient", href: "/patient" }, { label: "Profile" }]} />
        <div className="flex-1 flex items-center justify-center py-16">
          <Loader2 className="h-8 w-8 animate-spin text-muted-foreground" />
        </div>
      </>
    );
  }

  if (error || !profile) {
    return (
      <>
        <Header breadcrumbs={[{ label: "Patient", href: "/patient" }, { label: "Profile" }]} />
        <div className="flex flex-col items-center justify-center py-16 text-center gap-3">
          <AlertCircle className="h-10 w-10 text-destructive" />
          <p className="text-sm text-destructive">{error || "Profile not found"}</p>
          <Button variant="outline" onClick={() => window.location.reload()}>
            Try again
          </Button>
        </div>
      </>
    );
  }

  return (
    <>
      <Header
        breadcrumbs={[
          { label: "Patient", href: "/patient" },
          { label: "Profile" },
        ]}
      />

      <div className="flex-1 space-y-6 p-4 md:p-6 max-w-4xl mx-auto">
        <ProfileHeader profile={profile} />

        <Tabs defaultValue="info" className="w-full">
          <TabsList className="grid w-full grid-cols-2 lg:w-[400px]">
            <TabsTrigger value="info" className="gap-2">
              <User className="h-4 w-4" />
              Personal Info
            </TabsTrigger>
            <TabsTrigger value="history" className="gap-2">
              <FileText className="h-4 w-4" />
              Medical History
              {medicalHistory.length > 0 && (
                <span className="ml-1 rounded-full bg-primary/10 px-2 py-0.5 text-xs font-medium text-primary">
                  {medicalHistory.length}
                </span>
              )}
            </TabsTrigger>
          </TabsList>

          <TabsContent value="info" className="mt-6">
            <ProfileForm profile={profile} onUpdate={handleProfileUpdate} />
          </TabsContent>

          <TabsContent value="history" className="mt-6">
            <MedicalHistoryList history={medicalHistory} />
          </TabsContent>
        </Tabs>
      </div>
    </>
  );
}