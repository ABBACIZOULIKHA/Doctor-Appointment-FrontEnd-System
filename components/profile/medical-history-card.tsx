"use client";

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Calendar, FileText, Stethoscope } from "lucide-react";
import { MedicalHistoryItem } from "@/lib/profile/types";
import { format } from "date-fns";

interface MedicalHistoryCardProps {
  item: MedicalHistoryItem;
}

export function MedicalHistoryCard({ item }: MedicalHistoryCardProps) {
  return (
    <Card className="border-l-4 border-l-primary">
      <CardHeader className="pb-3">
        <div className="flex items-start justify-between gap-2">
          <CardTitle className="flex items-center gap-2 text-base font-semibold">
            <Stethoscope className="h-4 w-4 text-primary" />
            {item.condition}
          </CardTitle>
          <Badge variant="outline" className="shrink-0">
            <Calendar className="mr-1 h-3 w-3" />
            Diagnosed {format(new Date(item.diagnosedAt), "MMM yyyy")}
          </Badge>
        </div>
      </CardHeader>
      {item.notes && (
        <CardContent className="pt-0">
          <div className="flex items-start gap-2 text-sm text-muted-foreground">
            <FileText className="mt-0.5 h-4 w-4 shrink-0" />
            <p className="leading-relaxed">{item.notes}</p>
          </div>
        </CardContent>
      )}
    </Card>
  );
}