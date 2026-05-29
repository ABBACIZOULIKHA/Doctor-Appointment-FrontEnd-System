"use client";

import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Textarea } from "@/components/ui/textarea";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Loader2, Save, User, Phone, MapPin, Heart, AlertTriangle } from "lucide-react";
import { apiClient } from "@/lib/api-client";
import { PatientProfile } from "@/lib/profile/types";
import { toast } from "sonner";

interface ProfileFormProps {
  profile: PatientProfile;
  onUpdate: (profile: PatientProfile) => void;
}

const bloodTypeValues = ["A+", "A-", "B+", "B-", "AB+", "AB-", "O+", "O-"] as const;
type BloodTypeValue = (typeof bloodTypeValues)[number];

const formSchema = z.object({
  name: z.string().min(2, "Name must be at least 2 characters"),
  dob: z.string().regex(/^\d{4}-\d{2}-\d{2}$/, "Invalid date format (YYYY-MM-DD)"),
  gender: z.enum(["male", "female", "other"]),
  address: z.string().nullable(),
  emergencyContactName: z.string().nullable(),
  emergencyContactPhone: z
    .string()
    .nullable()
    .refine((val) => !val || /^\+?[\d\s-]{8,}$/.test(val), {
      message: "Invalid phone number",
    }),
  bloodType: z.string().nullable(),
  allergies: z.string().nullable(),
});

type FormData = z.infer<typeof formSchema>;

export function ProfileForm({ profile, onUpdate }: ProfileFormProps) {
  const [isSubmitting, setIsSubmitting] = useState(false);

  const {
    register,
    handleSubmit,
    setValue,
    watch,
    formState: { errors, isDirty },
  } = useForm<FormData>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      name: profile.name,
      dob: profile.dob,
      gender: profile.gender,
      address: profile.address,
      emergencyContactName: profile.emergencyContactName,
      emergencyContactPhone: profile.emergencyContactPhone,
      bloodType: profile.bloodType,
      allergies: profile.allergies,
    },
  });

  const onSubmit = handleSubmit(async (data: FormData) => {
    setIsSubmitting(true);
    try {
      const payload = {
        name: data.name,
        dob: data.dob,
        gender: data.gender,
        address: data.address || null,
        avatarUrl: profile.avatarUrl,
        emergencyContactName: data.emergencyContactName || null,
        emergencyContactPhone: data.emergencyContactPhone || null,
        bloodType: data.bloodType,
        allergies: data.allergies || null,
      };

      const updated = await apiClient<PatientProfile>("/patients/profile", {
        method: "PUT",
        body: JSON.stringify(payload),
      });

      onUpdate(updated);
      toast.success("Profile updated successfully");
    } catch (err) {
      toast.error(err instanceof Error ? err.message : "Failed to update profile");
    } finally {
      setIsSubmitting(false);
    }
  });

  const currentBloodType = watch("bloodType");
  const selectBloodTypeValue = currentBloodType ?? "none";

  return (
    <Card>
      <CardHeader>
        <CardTitle className="flex items-center gap-2 text-lg">
          <User className="h-5 w-5 text-primary" />
          Personal Information
        </CardTitle>
      </CardHeader>
      <CardContent>
        <form onSubmit={onSubmit} className="space-y-4">
          <div className="grid gap-4 sm:grid-cols-2">
            <div className="space-y-2">
              <Label htmlFor="name">Full Name</Label>
              <Input id="name" {...register("name")} />
              {errors.name && (
                <p className="text-xs text-destructive">{errors.name.message}</p>
              )}
            </div>

            <div className="space-y-2">
              <Label htmlFor="dob">Date of Birth</Label>
              <Input id="dob" type="date" {...register("dob")} />
              {errors.dob && (
                <p className="text-xs text-destructive">{errors.dob.message}</p>
              )}
            </div>

            <div className="space-y-2">
              <Label htmlFor="gender">Gender</Label>
              <Select
                value={watch("gender")}
                onValueChange={(val) =>
                  setValue("gender", val as "male" | "female" | "other", {
                    shouldDirty: true,
                  })
                }
              >
                <SelectTrigger id="gender">
                  <SelectValue placeholder="Select gender" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="male">Male</SelectItem>
                  <SelectItem value="female">Female</SelectItem>
                  <SelectItem value="other">Other</SelectItem>
                </SelectContent>
              </Select>
            </div>

            <div className="space-y-2">
              <Label htmlFor="bloodType" className="flex items-center gap-1">
                <Heart className="h-3.5 w-3.5 text-red-500" />
                Blood Type
              </Label>
              <Select
                value={selectBloodTypeValue}
                onValueChange={(val) =>
                  setValue(
                    "bloodType",
                    val === "none" ? null : val,
                    { shouldDirty: true }
                  )
                }
              >
                <SelectTrigger id="bloodType">
                  <SelectValue placeholder="Select blood type" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="none">Not specified</SelectItem>
                  {bloodTypeValues.map((type) => (
                    <SelectItem key={type} value={type}>
                      {type}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
          </div>

          <div className="space-y-2">
            <Label htmlFor="address" className="flex items-center gap-1">
              <MapPin className="h-3.5 w-3.5" />
              Address
            </Label>
            <Textarea id="address" {...register("address")} rows={2} />
          </div>

          <div className="grid gap-4 sm:grid-cols-2">
            <div className="space-y-2">
              <Label htmlFor="emergencyContactName">Emergency Contact Name</Label>
              <Input
                id="emergencyContactName"
                {...register("emergencyContactName")}
              />
            </div>

            <div className="space-y-2">
              <Label
                htmlFor="emergencyContactPhone"
                className="flex items-center gap-1"
              >
                <Phone className="h-3.5 w-3.5" />
                Emergency Contact Phone
              </Label>
              <Input
                id="emergencyContactPhone"
                {...register("emergencyContactPhone")}
              />
              {errors.emergencyContactPhone && (
                <p className="text-xs text-destructive">
                  {errors.emergencyContactPhone.message}
                </p>
              )}
            </div>
          </div>

          <div className="space-y-2">
            <Label
              htmlFor="allergies"
              className="flex items-center gap-1 text-destructive"
            >
              <AlertTriangle className="h-3.5 w-3.5" />
              Allergies & Medical Alerts
            </Label>
            <Textarea
              id="allergies"
              {...register("allergies")}
              rows={2}
              placeholder="List any allergies or important medical conditions..."
            />
          </div>

          <div className="flex justify-end pt-2">
            <Button type="submit" disabled={!isDirty || isSubmitting}>
              {isSubmitting ? (
                <Loader2 className="mr-2 h-4 w-4 animate-spin" />
              ) : (
                <Save className="mr-2 h-4 w-4" />
              )}
              Save Changes
            </Button>
          </div>
        </form>
      </CardContent>
    </Card>
  );
}