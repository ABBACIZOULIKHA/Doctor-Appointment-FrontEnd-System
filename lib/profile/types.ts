export interface PatientProfile {
    userId: string;
    name: string;
    dob: string;
    gender: "male" | "female" | "other";
    address: string | null;
    avatarUrl: string | null;
    emergencyContactName: string | null;
    emergencyContactPhone: string | null;
    bloodType: string | null;
    allergies: string | null;
  }
  
  export interface MedicalHistoryItem {
    id: string;
    createdAt: string;
    updatedAt: string;
    patientId: string;
    condition: string;
    diagnosedAt: string;
    notes: string | null;
    createdBy: string;
  }
  
  export type BloodType = "A+" | "A-" | "B+" | "B-" | "AB+" | "AB-" | "O+" | "O-" | null;