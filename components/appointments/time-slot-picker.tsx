"use client";

import { useState, useMemo } from "react";
import { Calendar } from "@/components/ui/calendar";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { cn } from "@/lib/utils";
import { type Doctor, formatTime } from "@/lib/mock-data";
import { Clock, CalendarDays } from "lucide-react";
import { format, addDays, isSameDay, isAfter, isBefore, startOfDay } from "date-fns";

interface TimeSlotPickerProps {
  doctor: Doctor;
  selectedDate: Date | undefined;
  onDateChange: (date: Date | undefined) => void;
  selectedTime: string | undefined;
  onTimeChange: (time: string | undefined) => void;
}

export function TimeSlotPicker({
  doctor,
  selectedDate,
  onDateChange,
  selectedTime,
  onTimeChange,
}: TimeSlotPickerProps) {
  const today = startOfDay(new Date());
  const maxDate = addDays(today, 30); // Allow booking up to 30 days ahead

  // Get available time slots for the selected date
  const availableSlots = useMemo(() => {
    if (!selectedDate) return [];

    const dayOfWeek = selectedDate.getDay();
    const workingHours = doctor.workingHours.find(
      (wh) => wh.dayOfWeek === dayOfWeek && wh.isActive
    );

    if (!workingHours) return [];

    const slots: string[] = [];
    const [startHour, startMinute] = workingHours.startTime.split(":").map(Number);
    const [endHour, endMinute] = workingHours.endTime.split(":").map(Number);

    let currentHour = startHour;
    let currentMinute = startMinute;

    while (
      currentHour < endHour ||
      (currentHour === endHour && currentMinute < endMinute)
    ) {
      const timeString = `${String(currentHour).padStart(2, "0")}:${String(
        currentMinute
      ).padStart(2, "0")}`;
      
      // Skip past times for today
      if (isSameDay(selectedDate, today)) {
        const now = new Date();
        const slotTime = new Date(selectedDate);
        slotTime.setHours(currentHour, currentMinute);
        if (isAfter(slotTime, now)) {
          slots.push(timeString);
        }
      } else {
        slots.push(timeString);
      }

      currentMinute += workingHours.slotDuration;
      if (currentMinute >= 60) {
        currentHour += Math.floor(currentMinute / 60);
        currentMinute = currentMinute % 60;
      }
    }

    // Simulate some slots being taken (for demo purposes)
    const takenSlots = new Set(["10:00", "11:30", "14:00", "15:30"]);
    return slots.filter((slot) => !takenSlots.has(slot));
  }, [selectedDate, doctor.workingHours, today]);

  // Check if a date is available (has working hours)
  const isDateAvailable = (date: Date) => {
    const dayOfWeek = date.getDay();
    return doctor.workingHours.some(
      (wh) => wh.dayOfWeek === dayOfWeek && wh.isActive
    );
  };

  // Disable dates that are unavailable
  const disabledDays = (date: Date) => {
    return (
      isBefore(date, today) ||
      isAfter(date, maxDate) ||
      !isDateAvailable(date)
    );
  };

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
              available: (date) => isDateAvailable(date) && !isBefore(date, today),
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
          {selectedDate ? (
            <>
              <p className="mb-3 text-sm text-muted-foreground">
                Available slots for{" "}
                <span className="font-medium text-foreground">
                  {format(selectedDate, "EEEE, MMMM d")}
                </span>
              </p>
              {availableSlots.length > 0 ? (
                <div className="grid grid-cols-3 gap-2">
                  {availableSlots.map((slot) => (
                    <Button
                      key={slot}
                      variant={selectedTime === slot ? "default" : "outline"}
                      size="sm"
                      onClick={() => onTimeChange(slot)}
                      className={cn(
                        "h-9",
                        selectedTime === slot && "ring-2 ring-primary ring-offset-2"
                      )}
                    >
                      {formatTime(slot)}
                    </Button>
                  ))}
                </div>
              ) : (
                <div className="flex flex-col items-center justify-center py-8 text-center">
                  <Clock className="h-8 w-8 text-muted-foreground/30" />
                  <p className="mt-2 text-sm text-muted-foreground">
                    No available slots for this date
                  </p>
                </div>
              )}
            </>
          ) : (
            <div className="flex flex-col items-center justify-center py-8 text-center">
              <CalendarDays className="h-8 w-8 text-muted-foreground/30" />
              <p className="mt-2 text-sm text-muted-foreground">
                Please select a date first
              </p>
            </div>
          )}

          {selectedDate && selectedTime && (
            <div className="mt-4 rounded-lg bg-primary/5 p-3">
              <p className="text-sm font-medium">Selected Appointment</p>
              <p className="text-sm text-muted-foreground">
                {format(selectedDate, "EEEE, MMMM d, yyyy")} at{" "}
                {formatTime(selectedTime)}
              </p>
              <Badge className="mt-2" variant="secondary">
                {doctor.workingHours.find(
                  (wh) => wh.dayOfWeek === selectedDate.getDay()
                )?.slotDuration || 30}{" "}
                min consultation
              </Badge>
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  );
}
