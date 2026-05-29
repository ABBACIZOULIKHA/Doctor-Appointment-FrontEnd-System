"use client";

import { useState } from "react";
import { Header } from "@/components/dashboard/header";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Label } from "@/components/ui/label";
import { Switch } from "@/components/ui/switch";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Separator } from "@/components/ui/separator";
import { Badge } from "@/components/ui/badge";
import { currentDoctor, formatTime } from "@/lib/mock-data";
import { Clock, Save, Loader2 } from "lucide-react";
import { useToast } from "@/hooks/use-toast";

const dayNames = [
  "Sunday",
  "Monday",
  "Tuesday",
  "Wednesday",
  "Thursday",
  "Friday",
  "Saturday",
];

const timeOptions = Array.from({ length: 48 }, (_, i) => {
  const hours = Math.floor(i / 2);
  const minutes = i % 2 === 0 ? "00" : "30";
  return `${String(hours).padStart(2, "0")}:${minutes}`;
});

const slotDurations = [15, 20, 25, 30, 45, 60];

interface WorkingHoursState {
  dayOfWeek: number;
  startTime: string;
  endTime: string;
  slotDuration: number;
  isActive: boolean;
}

export default function AvailabilityPage() {
  const { toast } = useToast();
  const [isLoading, setIsLoading] = useState(false);
  const [workingHours, setWorkingHours] = useState<WorkingHoursState[]>(
    currentDoctor.workingHours.map((wh) => ({
      dayOfWeek: wh.dayOfWeek,
      startTime: wh.startTime,
      endTime: wh.endTime,
      slotDuration: wh.slotDuration,
      isActive: wh.isActive,
    }))
  );

  const updateDay = (
    dayOfWeek: number,
    field: keyof WorkingHoursState,
    value: string | number | boolean
  ) => {
    setWorkingHours((prev) =>
      prev.map((wh) =>
        wh.dayOfWeek === dayOfWeek ? { ...wh, [field]: value } : wh
      )
    );
  };

  const handleSave = async () => {
    setIsLoading(true);
    // Simulate API call
    await new Promise((resolve) => setTimeout(resolve, 1000));
    setIsLoading(false);
    toast({
      title: "Availability Updated",
      description: "Your schedule has been saved successfully.",
    });
  };

  return (
    <>
      <Header
        breadcrumbs={[
          { label: "Doctor", href: "/doctor" },
          { label: "Availability" },
        ]}
      />

      <div className="flex-1 space-y-6 p-4 md:p-6">
        {/* Page Header */}
        <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <h1 className="text-2xl font-bold tracking-tight">Availability Settings</h1>
            <p className="text-muted-foreground">
              Configure your working hours and appointment slots
            </p>
          </div>
          <Button onClick={handleSave} disabled={isLoading}>
            {isLoading ? (
              <>
                <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                Saving...
              </>
            ) : (
              <>
                <Save className="mr-2 h-4 w-4" />
                Save Changes
              </>
            )}
          </Button>
        </div>

        {/* Info Card */}
        <Card className="border-primary/20 bg-primary/5">
          <CardContent className="flex items-start gap-3 pt-6">
            <Clock className="h-5 w-5 text-primary mt-0.5" />
            <div>
              <p className="font-medium">About Your Availability</p>
              <p className="text-sm text-muted-foreground">
                Patients can only book appointments during your available hours.
                Make sure to keep your schedule up to date to avoid conflicts.
              </p>
            </div>
          </CardContent>
        </Card>

        {/* Working Hours */}
        <Card>
          <CardHeader>
            <CardTitle>Weekly Schedule</CardTitle>
            <CardDescription>
              Set your working hours for each day of the week
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            {workingHours.map((day) => (
              <div key={day.dayOfWeek}>
                <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between py-4">
                  <div className="flex items-center gap-4 min-w-[140px]">
                    <Switch
                      checked={day.isActive}
                      onCheckedChange={(checked) =>
                        updateDay(day.dayOfWeek, "isActive", checked)
                      }
                    />
                    <span
                      className={`font-medium ${
                        !day.isActive && "text-muted-foreground"
                      }`}
                    >
                      {dayNames[day.dayOfWeek]}
                    </span>
                  </div>

                  {day.isActive ? (
                    <div className="flex flex-wrap items-center gap-3">
                      <div className="flex items-center gap-2">
                        <Label className="text-xs text-muted-foreground whitespace-nowrap">
                          From
                        </Label>
                        <Select
                          value={day.startTime}
                          onValueChange={(v) =>
                            updateDay(day.dayOfWeek, "startTime", v)
                          }
                        >
                          <SelectTrigger className="w-[100px]">
                            <SelectValue />
                          </SelectTrigger>
                          <SelectContent>
                            {timeOptions.map((time) => (
                              <SelectItem key={time} value={time}>
                                {formatTime(time)}
                              </SelectItem>
                            ))}
                          </SelectContent>
                        </Select>
                      </div>

                      <div className="flex items-center gap-2">
                        <Label className="text-xs text-muted-foreground whitespace-nowrap">
                          To
                        </Label>
                        <Select
                          value={day.endTime}
                          onValueChange={(v) =>
                            updateDay(day.dayOfWeek, "endTime", v)
                          }
                        >
                          <SelectTrigger className="w-[100px]">
                            <SelectValue />
                          </SelectTrigger>
                          <SelectContent>
                            {timeOptions.map((time) => (
                              <SelectItem key={time} value={time}>
                                {formatTime(time)}
                              </SelectItem>
                            ))}
                          </SelectContent>
                        </Select>
                      </div>

                      <div className="flex items-center gap-2">
                        <Label className="text-xs text-muted-foreground whitespace-nowrap">
                          Slot
                        </Label>
                        <Select
                          value={String(day.slotDuration)}
                          onValueChange={(v) =>
                            updateDay(day.dayOfWeek, "slotDuration", parseInt(v))
                          }
                        >
                          <SelectTrigger className="w-[90px]">
                            <SelectValue />
                          </SelectTrigger>
                          <SelectContent>
                            {slotDurations.map((duration) => (
                              <SelectItem key={duration} value={String(duration)}>
                                {duration} min
                              </SelectItem>
                            ))}
                          </SelectContent>
                        </Select>
                      </div>
                    </div>
                  ) : (
                    <Badge variant="secondary">Closed</Badge>
                  )}
                </div>
                {day.dayOfWeek < 6 && <Separator />}
              </div>
            ))}
          </CardContent>
        </Card>

        {/* Summary */}
        <Card>
          <CardHeader>
            <CardTitle>Schedule Summary</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid gap-4 sm:grid-cols-3">
              <div className="rounded-lg bg-muted/50 p-4 text-center">
                <p className="text-2xl font-bold">
                  {workingHours.filter((d) => d.isActive).length}
                </p>
                <p className="text-sm text-muted-foreground">Working Days</p>
              </div>
              <div className="rounded-lg bg-muted/50 p-4 text-center">
                <p className="text-2xl font-bold">
                  {workingHours
                    .filter((d) => d.isActive)
                    .reduce((acc, d) => {
                      const start = parseInt(d.startTime.split(":")[0]);
                      const end = parseInt(d.endTime.split(":")[0]);
                      return acc + (end - start);
                    }, 0)}
                </p>
                <p className="text-sm text-muted-foreground">Hours/Week</p>
              </div>
              <div className="rounded-lg bg-muted/50 p-4 text-center">
                <p className="text-2xl font-bold">
                  {workingHours[0]?.slotDuration || 30}
                </p>
                <p className="text-sm text-muted-foreground">Avg. Slot Duration</p>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </>
  );
}
