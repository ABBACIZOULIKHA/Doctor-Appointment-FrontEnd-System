"use client";

import { MedicalHistoryCard } from "./medical-history-card";
import { FileX } from "lucide-react";
import { MedicalHistoryItem } from "@/lib/profile/types";

interface MedicalHistoryListProps {
  history: MedicalHistoryItem[];
}

export function MedicalHistoryList({ history }: MedicalHistoryListProps) {
  if (history.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center py-12 text-center">
        <FileX className="h-12 w-12 text-muted-foreground/30" />
        <h3 className="mt-3 text-lg font-semibold">No medical history</h3>
        <p className="mt-1 text-sm text-muted-foreground max-w-sm">
          Your medical records will appear here once added by your doctor.
        </p>
      </div>
    );
  }

  return (
    <div className="space-y-3">
      {history.map((item) => (
        <MedicalHistoryCard key={item.id} item={item} />
      ))}
    </div>
  );
}