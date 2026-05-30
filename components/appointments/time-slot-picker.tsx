"use client";

import { useState, useEffect } from "react";
import { Calendar } from "@/components/ui/calendar";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { cn } from "@/lib/utils";
import { Clock, CalendarDays, Loader2 } from "lucide-react";
import { format, addDays, isBefore, isSameDay, isAfter, startOfDay } from "date-fns";
import { apiClient } from "@/lib/api-client";

// ── Types ─────────────────────────────────────────────────────────────────────

interface WorkingHour {
  dayOfWeek: number;
  startTime: string;
  endTime: string;
  slotDurationMins: number;
  isActive: boolean;
}

interface DoctorForPicker {
  userId: string;
  workingHours: WorkingHour[];
}

interface TimeSlot {
  startTime: string;
  endTime: string;
}

interface TimeSlotPickerProps {
  doctor: DoctorForPicker;
  selectedDate: Date | undefined;
  onDateChange: (date: Date | undefined) => void;
  selectedTime: string | undefined;
  onTimeChange: (time: string | undefined) => void;
}

// ── Helper ────────────────────────────────────────────────────────────────────

function formatTime(time: string): string {
  const [h, m] = time.split(":").map(Number);
  const period = h >= 12 ? "PM" : "AM";
  const hour = h % 12 || 12;
  return `${hour}:${String(m).padStart(2, "0")} ${period}`;
}

// ── Component ─────────────────────────────────────────────────────────────────

export function TimeSlotPicker({
  doctor,
  selectedDate,
  onDateChange,
  selectedTime,
  onTimeChange,
}: TimeSlotPickerProps) {
  const today   = startOfDay(new Date());
  const maxDate = addDays(today, 30);

  const [slots, setSlots]         = useState<TimeSlot[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const [slotsError, setSlotsError] = useState("");

  // ── Fetch real slots from API when date changes ───────────────────────────

  useEffect(() => {
    if (!selectedDate) {
      setSlots([]);
      return;
    }
  
    const fetchSlots = async () => {
      setIsLoading(true);
      setSlotsError("");
      setSlots([]);
  
      try {
        const dateStr = format(selectedDate, "yyyy-MM-dd");
        const data = await apiClient<TimeSlot[]>(
          `/doctors/${doctor.userId}/slots/${dateStr}`  // ← check this path
        );
        setSlots(data);
      } catch (err) {
        setSlotsError(
          err instanceof Error ? err.message : "Failed to load available slots"
        );
      } finally {
        setIsLoading(false);
      }
    };
  
    fetchSlots();
  }, [selectedDate, doctor.userId]); // ← remove onTimeChange from deps

  // ── Date availability (based on workingHours) ─────────────────────────────

  const isDateAvailable = (date: Date): boolean => {
    const dayOfWeek = date.getDay();
    return (doctor.workingHours ?? []).some(
      (wh) => wh.dayOfWeek === dayOfWeek && wh.isActive
    );
  };

  const disabledDays = (date: Date): boolean =>
    isBefore(date, today) ||
    isAfter(date, maxDate) ||
    !isDateAvailable(date);

  // ── Slot duration for badge ───────────────────────────────────────────────

  const slotDuration = selectedDate
    ? (doctor.workingHours ?? []).find(
        (wh) => wh.dayOfWeek === selectedDate.getDay()
      )?.slotDurationMins ?? 30
    : 30;

  // ── Render ────────────────────────────────────────────────────────────────

  return (
    <div className="grid gap-6 md:grid-cols-2">

      {/* Calendar */}
      <Card>
        <CardHeader className="pb-3">
          <CardTitle className="text-base flex items-center gap-2">
            <CalendarDays className="h-4 w-4 text-primary" />
            Select Date
          </CardTitle>
        </CardHeader>
        <CardContent>
          <Calendar
            mode="single"
            selected={selectedDate}
            onSelect={onDateChange}
            disabled={disabledDays}
            className="rounded-md border"
            modifiers={{
              available: (date) =>
                isDateAvailable(date) && !isBefore(date, today) && !isAfter(date, maxDate),
            }}
            modifiersClassNames={{
              available: "bg-primary/5 font-medium",
            }}
          />
          <div className="mt-3 flex items-center gap-4 text-xs text-muted-foreground">
            <div className="flex items-center gap-1.5">
              <div className="h-3 w-3 rounded bg-primary/10" />
              <span>Available</span>
            </div>
            <div className="flex items-center gap-1.5">
              <div className="h-3 w-3 rounded bg-muted" />
              <span>Unavailable</span>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Time Slots */}
      <Card>
        <CardHeader className="pb-3">
          <CardTitle className="text-base flex items-center gap-2">
            <Clock className="h-4 w-4 text-primary" />
            Select Time
          </CardTitle>
        </CardHeader>
        <CardContent>
          {!selectedDate ? (
            <div className="flex flex-col items-center justify-center py-8 text-center">
              <CalendarDays className="h-8 w-8 text-muted-foreground/30" />
              <p className="mt-2 text-sm text-muted-foreground">
                Please select a date first
              </p>
            </div>
          ) : isLoading ? (
            <div className="flex items-center justify-center py-8">
              <Loader2 className="h-6 w-6 animate-spin text-muted-foreground" />
            </div>
          ) : slotsError ? (
            <div className="flex flex-col items-center justify-center py-8 text-center gap-2">
              <p className="text-sm text-destructive">{slotsError}</p>
              <Button
                variant="outline"
                size="sm"
                onClick={() => {
                  // re-trigger by toggling date
                  const d = selectedDate;
                  onDateChange(undefined);
                  setTimeout(() => onDateChange(d), 0);
                }}
              >
                Retry
              </Button>
            </div>
          ) : (
            <>
              <p className="mb-3 text-sm text-muted-foreground">
                Available slots for{" "}
                <span className="font-medium text-foreground">
                  {format(selectedDate, "EEEE, MMMM d")}
                </span>
              </p>

              {slots.length > 0 ? (
                <div className="grid grid-cols-3 gap-2">
                  {slots.map((slot) => (
                    <Button
                      key={slot.startTime}
                      variant={selectedTime === slot.startTime ? "default" : "outline"}
                      size="sm"
                      onClick={() => onTimeChange(slot.startTime)}
                      className={cn(
                        "h-9",
                        selectedTime === slot.startTime &&
                          "ring-2 ring-primary ring-offset-2"
                      )}
                    >
                      {formatTime(slot.startTime)}
                    </Button>
                  ))}
                </div>
              ) : (
                <div className="flex flex-col items-center justify-center py-8 text-center">
                  <Clock className="h-8 w-8 text-muted-foreground/30" />
                  <p className="mt-2 text-sm text-muted-foreground">
                    No available slots for this date
                  </p>
                  <p className="mt-1 text-xs text-muted-foreground">
                    Try selecting another date
                  </p>
                </div>
              )}
            </>
          )}

          {selectedDate && selectedTime && !isLoading && (
            <div className="mt-4 rounded-lg bg-primary/5 p-3">
              <p className="text-sm font-medium">Selected Appointment</p>
              <p className="text-sm text-muted-foreground">
                {format(selectedDate, "EEEE, MMMM d, yyyy")} at{" "}
                {formatTime(selectedTime)}
              </p>
              <Badge className="mt-2" variant="secondary">
                {slotDuration} min consultation
              </Badge>
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  );
}