// Mock data for Doctor Appointment System

export type UserRole = "patient" | "doctor" | "admin";

export interface User {
  id: string;
  email: string;
  name: string;
  role: UserRole;
  avatar: string;
  phone: string;
  createdAt: string;
}

export interface Doctor extends User {
  role: "doctor";
  specialty: string;
  subSpecialty?: string;
  qualifications: string[];
  experience: number;
  bio: string;
  clinicName: string;
  clinicAddress: string;
  wilaya: string;
  consultationFee: number;
  rating: number;
  reviewCount: number;
  isVerified: boolean;
  isAvailable: boolean;
  languages: string[];
  workingHours: WorkingHours[];
}

export interface Patient extends User {
  role: "patient";
  dateOfBirth: string;
  gender: "male" | "female";
  bloodType?: string;
  allergies?: string[];
  medicalHistory?: string[];
  emergencyContact?: {
    name: string;
    phone: string;
    relationship: string;
  };
}

export interface WorkingHours {
  dayOfWeek: number; // 0-6, Sunday-Saturday
  startTime: string; // "09:00"
  endTime: string; // "17:00"
  slotDuration: number; // minutes
  isActive: boolean;
}

export interface TimeSlot {
  id: string;
  doctorId: string;
  date: string;
  startTime: string;
  endTime: string;
  isAvailable: boolean;
}

export type AppointmentStatus =
  | "pending"
  | "confirmed"
  | "completed"
  | "cancelled"
  | "no-show";

export type PaymentStatus = "pending" | "paid" | "refunded" | "failed";

export interface Appointment {
  id: string;
  patientId: string;
  doctorId: string;
  date: string;
  startTime: string;
  endTime: string;
  status: AppointmentStatus;
  paymentStatus: PaymentStatus;
  reason: string;
  notes?: string;
  createdAt: string;
}

export interface Review {
  id: string;
  patientId: string;
  doctorId: string;
  appointmentId: string;
  rating: number;
  comment: string;
  createdAt: string;
  isAnonymous: boolean;
}

export interface Notification {
  id: string;
  userId: string;
  title: string;
  message: string;
  type: "appointment" | "reminder" | "system" | "review";
  isRead: boolean;
  createdAt: string;
}

// Specialties
export const specialties = [
  "General Medicine",
  "Cardiology",
  "Dermatology",
  "Endocrinology",
  "Gastroenterology",
  "Gynecology",
  "Neurology",
  "Oncology",
  "Ophthalmology",
  "Orthopedics",
  "Pediatrics",
  "Psychiatry",
  "Pulmonology",
  "Radiology",
  "Urology",
];

// Wilayas of Algeria
export const wilayas = [
  "Adrar",
  "Chlef",
  "Laghouat",
  "Oum El Bouaghi",
  "Batna",
  "Bejaia",
  "Biskra",
  "Bechar",
  "Blida",
  "Bouira",
  "Tamanrasset",
  "Tebessa",
  "Tlemcen",
  "Tiaret",
  "Tizi Ouzou",
  "Algiers",
  "Djelfa",
  "Jijel",
  "Setif",
  "Saida",
  "Skikda",
  "Sidi Bel Abbes",
  "Annaba",
  "Guelma",
  "Constantine",
  "Medea",
  "Mostaganem",
  "MSila",
  "Mascara",
  "Ouargla",
  "Oran",
  "El Bayadh",
  "Illizi",
  "Bordj Bou Arreridj",
  "Boumerdes",
  "El Tarf",
  "Tindouf",
  "Tissemsilt",
  "El Oued",
  "Khenchela",
  "Souk Ahras",
  "Tipaza",
  "Mila",
  "Ain Defla",
  "Naama",
  "Ain Temouchent",
  "Ghardaia",
  "Relizane",
];

// Mock Doctors
export const doctors: Doctor[] = [
  {
    id: "doc-1",
    email: "dr.amina.benali@example.com",
    name: "Dr. Amina Benali",
    role: "doctor",
    avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=Amina",
    phone: "+213 555 123 456",
    specialty: "Cardiology",
    subSpecialty: "Interventional Cardiology",
    qualifications: ["MD", "PhD", "FACC"],
    experience: 15,
    bio: "Dr. Amina Benali is a renowned cardiologist with over 15 years of experience in treating complex heart conditions. She specializes in interventional cardiology and has performed over 2000 successful procedures.",
    clinicName: "Heart Care Center",
    clinicAddress: "123 Medical District, Block A",
    wilaya: "Algiers",
    consultationFee: 3500,
    rating: 4.9,
    reviewCount: 234,
    isVerified: true,
    isAvailable: true,
    languages: ["Arabic", "French", "English"],
    workingHours: [
      { dayOfWeek: 0, startTime: "09:00", endTime: "14:00", slotDuration: 30, isActive: true },
      { dayOfWeek: 1, startTime: "09:00", endTime: "17:00", slotDuration: 30, isActive: true },
      { dayOfWeek: 2, startTime: "09:00", endTime: "17:00", slotDuration: 30, isActive: true },
      { dayOfWeek: 3, startTime: "09:00", endTime: "17:00", slotDuration: 30, isActive: true },
      { dayOfWeek: 4, startTime: "09:00", endTime: "17:00", slotDuration: 30, isActive: true },
      { dayOfWeek: 5, startTime: "09:00", endTime: "12:00", slotDuration: 30, isActive: true },
      { dayOfWeek: 6, startTime: "00:00", endTime: "00:00", slotDuration: 30, isActive: false },
    ],
    createdAt: "2020-03-15T10:00:00Z",
  },
  {
    id: "doc-2",
    email: "dr.karim.meziane@example.com",
    name: "Dr. Karim Meziane",
    role: "doctor",
    avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=Karim",
    phone: "+213 555 234 567",
    specialty: "Dermatology",
    qualifications: ["MD", "Board Certified Dermatologist"],
    experience: 10,
    bio: "Dr. Karim Meziane is an expert dermatologist specializing in cosmetic dermatology and skin cancer treatment. He uses the latest techniques in laser therapy and skin rejuvenation.",
    clinicName: "Skin Health Clinic",
    clinicAddress: "45 Avenue de la Sante",
    wilaya: "Oran",
    consultationFee: 2500,
    rating: 4.7,
    reviewCount: 189,
    isVerified: true,
    isAvailable: true,
    languages: ["Arabic", "French"],
    workingHours: [
      { dayOfWeek: 0, startTime: "00:00", endTime: "00:00", slotDuration: 20, isActive: false },
      { dayOfWeek: 1, startTime: "08:00", endTime: "16:00", slotDuration: 20, isActive: true },
      { dayOfWeek: 2, startTime: "08:00", endTime: "16:00", slotDuration: 20, isActive: true },
      { dayOfWeek: 3, startTime: "08:00", endTime: "16:00", slotDuration: 20, isActive: true },
      { dayOfWeek: 4, startTime: "08:00", endTime: "16:00", slotDuration: 20, isActive: true },
      { dayOfWeek: 5, startTime: "08:00", endTime: "12:00", slotDuration: 20, isActive: true },
      { dayOfWeek: 6, startTime: "00:00", endTime: "00:00", slotDuration: 20, isActive: false },
    ],
    createdAt: "2021-06-20T10:00:00Z",
  },
  {
    id: "doc-3",
    email: "dr.fatima.ouahab@example.com",
    name: "Dr. Fatima Ouahab",
    role: "doctor",
    avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=Fatima",
    phone: "+213 555 345 678",
    specialty: "Pediatrics",
    subSpecialty: "Neonatology",
    qualifications: ["MD", "Pediatric Specialist", "NICU Certified"],
    experience: 12,
    bio: "Dr. Fatima Ouahab is a compassionate pediatrician with special expertise in newborn care. She has helped thousands of families ensure their children grow up healthy and strong.",
    clinicName: "Children's Wellness Center",
    clinicAddress: "78 Rue des Enfants",
    wilaya: "Constantine",
    consultationFee: 2000,
    rating: 4.8,
    reviewCount: 312,
    isVerified: true,
    isAvailable: true,
    languages: ["Arabic", "French", "English"],
    workingHours: [
      { dayOfWeek: 0, startTime: "10:00", endTime: "14:00", slotDuration: 25, isActive: true },
      { dayOfWeek: 1, startTime: "09:00", endTime: "17:00", slotDuration: 25, isActive: true },
      { dayOfWeek: 2, startTime: "09:00", endTime: "17:00", slotDuration: 25, isActive: true },
      { dayOfWeek: 3, startTime: "09:00", endTime: "17:00", slotDuration: 25, isActive: true },
      { dayOfWeek: 4, startTime: "09:00", endTime: "17:00", slotDuration: 25, isActive: true },
      { dayOfWeek: 5, startTime: "00:00", endTime: "00:00", slotDuration: 25, isActive: false },
      { dayOfWeek: 6, startTime: "00:00", endTime: "00:00", slotDuration: 25, isActive: false },
    ],
    createdAt: "2019-01-10T10:00:00Z",
  },
  {
    id: "doc-4",
    email: "dr.youcef.hamidi@example.com",
    name: "Dr. Youcef Hamidi",
    role: "doctor",
    avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=Youcef",
    phone: "+213 555 456 789",
    specialty: "Orthopedics",
    subSpecialty: "Sports Medicine",
    qualifications: ["MD", "Orthopedic Surgeon", "Sports Medicine Specialist"],
    experience: 18,
    bio: "Dr. Youcef Hamidi is a leading orthopedic surgeon specializing in sports injuries and joint replacement. He has worked with professional athletes and helped them return to peak performance.",
    clinicName: "Bone & Joint Institute",
    clinicAddress: "234 Sports Medicine Complex",
    wilaya: "Algiers",
    consultationFee: 4000,
    rating: 4.9,
    reviewCount: 178,
    isVerified: true,
    isAvailable: true,
    languages: ["Arabic", "French", "English", "Spanish"],
    workingHours: [
      { dayOfWeek: 0, startTime: "00:00", endTime: "00:00", slotDuration: 30, isActive: false },
      { dayOfWeek: 1, startTime: "08:00", endTime: "15:00", slotDuration: 30, isActive: true },
      { dayOfWeek: 2, startTime: "08:00", endTime: "15:00", slotDuration: 30, isActive: true },
      { dayOfWeek: 3, startTime: "08:00", endTime: "15:00", slotDuration: 30, isActive: true },
      { dayOfWeek: 4, startTime: "08:00", endTime: "15:00", slotDuration: 30, isActive: true },
      { dayOfWeek: 5, startTime: "08:00", endTime: "12:00", slotDuration: 30, isActive: true },
      { dayOfWeek: 6, startTime: "00:00", endTime: "00:00", slotDuration: 30, isActive: false },
    ],
    createdAt: "2018-05-22T10:00:00Z",
  },
  {
    id: "doc-5",
    email: "dr.nadia.khelifi@example.com",
    name: "Dr. Nadia Khelifi",
    role: "doctor",
    avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=Nadia",
    phone: "+213 555 567 890",
    specialty: "Gynecology",
    subSpecialty: "Reproductive Medicine",
    qualifications: ["MD", "OB-GYN Specialist", "Fertility Expert"],
    experience: 14,
    bio: "Dr. Nadia Khelifi is a dedicated gynecologist with expertise in reproductive health and fertility treatments. She provides comprehensive care for women at all stages of life.",
    clinicName: "Women's Health Clinic",
    clinicAddress: "56 Avenue de la Femme",
    wilaya: "Blida",
    consultationFee: 3000,
    rating: 4.8,
    reviewCount: 267,
    isVerified: true,
    isAvailable: true,
    languages: ["Arabic", "French"],
    workingHours: [
      { dayOfWeek: 0, startTime: "00:00", endTime: "00:00", slotDuration: 30, isActive: false },
      { dayOfWeek: 1, startTime: "09:00", endTime: "16:00", slotDuration: 30, isActive: true },
      { dayOfWeek: 2, startTime: "09:00", endTime: "16:00", slotDuration: 30, isActive: true },
      { dayOfWeek: 3, startTime: "09:00", endTime: "16:00", slotDuration: 30, isActive: true },
      { dayOfWeek: 4, startTime: "09:00", endTime: "16:00", slotDuration: 30, isActive: true },
      { dayOfWeek: 5, startTime: "09:00", endTime: "13:00", slotDuration: 30, isActive: true },
      { dayOfWeek: 6, startTime: "00:00", endTime: "00:00", slotDuration: 30, isActive: false },
    ],
    createdAt: "2020-09-01T10:00:00Z",
  },
  {
    id: "doc-6",
    email: "dr.said.bouchama@example.com",
    name: "Dr. Said Bouchama",
    role: "doctor",
    avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=Said",
    phone: "+213 555 678 901",
    specialty: "Neurology",
    subSpecialty: "Epilepsy",
    qualifications: ["MD", "PhD Neurology", "Epilepsy Specialist"],
    experience: 20,
    bio: "Dr. Said Bouchama is a distinguished neurologist with two decades of experience in treating neurological disorders. He is particularly renowned for his work in epilepsy management.",
    clinicName: "Brain & Spine Center",
    clinicAddress: "89 Neurological Institute",
    wilaya: "Setif",
    consultationFee: 4500,
    rating: 4.9,
    reviewCount: 145,
    isVerified: true,
    isAvailable: false,
    languages: ["Arabic", "French", "English", "German"],
    workingHours: [
      { dayOfWeek: 0, startTime: "00:00", endTime: "00:00", slotDuration: 45, isActive: false },
      { dayOfWeek: 1, startTime: "10:00", endTime: "16:00", slotDuration: 45, isActive: true },
      { dayOfWeek: 2, startTime: "10:00", endTime: "16:00", slotDuration: 45, isActive: true },
      { dayOfWeek: 3, startTime: "10:00", endTime: "16:00", slotDuration: 45, isActive: true },
      { dayOfWeek: 4, startTime: "10:00", endTime: "16:00", slotDuration: 45, isActive: true },
      { dayOfWeek: 5, startTime: "00:00", endTime: "00:00", slotDuration: 45, isActive: false },
      { dayOfWeek: 6, startTime: "00:00", endTime: "00:00", slotDuration: 45, isActive: false },
    ],
    createdAt: "2017-02-14T10:00:00Z",
  },
  {
    id: "doc-7",
    email: "dr.leila.mansouri@example.com",
    name: "Dr. Leila Mansouri",
    role: "doctor",
    avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=Leila",
    phone: "+213 555 789 012",
    specialty: "Psychiatry",
    subSpecialty: "Anxiety Disorders",
    qualifications: ["MD", "Psychiatry Board Certified", "CBT Specialist"],
    experience: 11,
    bio: "Dr. Leila Mansouri is a compassionate psychiatrist specializing in anxiety and mood disorders. She combines medication management with cognitive behavioral therapy for optimal outcomes.",
    clinicName: "Mind Wellness Center",
    clinicAddress: "12 Mental Health Boulevard",
    wilaya: "Annaba",
    consultationFee: 3500,
    rating: 4.7,
    reviewCount: 198,
    isVerified: true,
    isAvailable: true,
    languages: ["Arabic", "French", "English"],
    workingHours: [
      { dayOfWeek: 0, startTime: "00:00", endTime: "00:00", slotDuration: 60, isActive: false },
      { dayOfWeek: 1, startTime: "09:00", endTime: "17:00", slotDuration: 60, isActive: true },
      { dayOfWeek: 2, startTime: "09:00", endTime: "17:00", slotDuration: 60, isActive: true },
      { dayOfWeek: 3, startTime: "09:00", endTime: "17:00", slotDuration: 60, isActive: true },
      { dayOfWeek: 4, startTime: "09:00", endTime: "17:00", slotDuration: 60, isActive: true },
      { dayOfWeek: 5, startTime: "09:00", endTime: "14:00", slotDuration: 60, isActive: true },
      { dayOfWeek: 6, startTime: "00:00", endTime: "00:00", slotDuration: 60, isActive: false },
    ],
    createdAt: "2021-03-08T10:00:00Z",
  },
  {
    id: "doc-8",
    email: "dr.omar.zerhouni@example.com",
    name: "Dr. Omar Zerhouni",
    role: "doctor",
    avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=Omar",
    phone: "+213 555 890 123",
    specialty: "General Medicine",
    qualifications: ["MD", "Family Medicine Certified"],
    experience: 8,
    bio: "Dr. Omar Zerhouni is a dedicated family physician providing comprehensive primary care. He believes in preventive medicine and building long-term relationships with his patients.",
    clinicName: "Family Care Clinic",
    clinicAddress: "34 Community Health Center",
    wilaya: "Tizi Ouzou",
    consultationFee: 1500,
    rating: 4.6,
    reviewCount: 423,
    isVerified: true,
    isAvailable: true,
    languages: ["Arabic", "French", "Berber"],
    workingHours: [
      { dayOfWeek: 0, startTime: "08:00", endTime: "12:00", slotDuration: 20, isActive: true },
      { dayOfWeek: 1, startTime: "08:00", endTime: "18:00", slotDuration: 20, isActive: true },
      { dayOfWeek: 2, startTime: "08:00", endTime: "18:00", slotDuration: 20, isActive: true },
      { dayOfWeek: 3, startTime: "08:00", endTime: "18:00", slotDuration: 20, isActive: true },
      { dayOfWeek: 4, startTime: "08:00", endTime: "18:00", slotDuration: 20, isActive: true },
      { dayOfWeek: 5, startTime: "08:00", endTime: "14:00", slotDuration: 20, isActive: true },
      { dayOfWeek: 6, startTime: "00:00", endTime: "00:00", slotDuration: 20, isActive: false },
    ],
    createdAt: "2022-01-15T10:00:00Z",
  },
];

// Mock Patients
export const patients: Patient[] = [
  {
    id: "pat-1",
    email: "ahmed.bendjama@example.com",
    name: "Ahmed Bendjama",
    role: "patient",
    avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=Ahmed",
    phone: "+213 555 111 222",
    dateOfBirth: "1985-06-15",
    gender: "male",
    bloodType: "A+",
    allergies: ["Penicillin"],
    medicalHistory: ["Hypertension", "Type 2 Diabetes"],
    emergencyContact: {
      name: "Fatima Bendjama",
      phone: "+213 555 111 223",
      relationship: "Wife",
    },
    createdAt: "2023-01-10T10:00:00Z",
  },
  {
    id: "pat-2",
    email: "sara.hadj@example.com",
    name: "Sara Hadj",
    role: "patient",
    avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=Sara",
    phone: "+213 555 222 333",
    dateOfBirth: "1992-03-22",
    gender: "female",
    bloodType: "O-",
    allergies: [],
    medicalHistory: [],
    emergencyContact: {
      name: "Mohamed Hadj",
      phone: "+213 555 222 334",
      relationship: "Father",
    },
    createdAt: "2023-02-14T10:00:00Z",
  },
  {
    id: "pat-3",
    email: "kamel.boudiaf@example.com",
    name: "Kamel Boudiaf",
    role: "patient",
    avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=Kamel",
    phone: "+213 555 333 444",
    dateOfBirth: "1978-11-30",
    gender: "male",
    bloodType: "B+",
    allergies: ["Aspirin", "Sulfa drugs"],
    medicalHistory: ["Asthma", "Arthritis"],
    emergencyContact: {
      name: "Yamina Boudiaf",
      phone: "+213 555 333 445",
      relationship: "Wife",
    },
    createdAt: "2023-03-05T10:00:00Z",
  },
];

// Current logged in user (for demo purposes)
export const currentPatient: Patient = patients[0];
export const currentDoctor: Doctor = doctors[0];
export const currentAdmin: User = {
  id: "admin-1",
  email: "admin@docbook.dz",
  name: "System Administrator",
  role: "admin",
  avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=Admin",
  phone: "+213 555 000 000",
  createdAt: "2020-01-01T10:00:00Z",
};

// Mock Appointments
export const appointments: Appointment[] = [
  {
    id: "apt-1",
    patientId: "pat-1",
    doctorId: "doc-1",
    date: "2026-04-20",
    startTime: "10:00",
    endTime: "10:30",
    status: "confirmed",
    paymentStatus: "paid",
    reason: "Regular heart checkup",
    notes: "Patient has been experiencing occasional chest pain",
    createdAt: "2026-04-15T10:00:00Z",
  },
  {
    id: "apt-2",
    patientId: "pat-1",
    doctorId: "doc-3",
    date: "2026-04-22",
    startTime: "14:00",
    endTime: "14:25",
    status: "pending",
    paymentStatus: "pending",
    reason: "Child vaccination",
    createdAt: "2026-04-16T10:00:00Z",
  },
  {
    id: "apt-3",
    patientId: "pat-2",
    doctorId: "doc-2",
    date: "2026-04-18",
    startTime: "09:00",
    endTime: "09:20",
    status: "completed",
    paymentStatus: "paid",
    reason: "Skin rash examination",
    notes: "Prescribed topical cream for eczema",
    createdAt: "2026-04-10T10:00:00Z",
  },
  {
    id: "apt-4",
    patientId: "pat-3",
    doctorId: "doc-4",
    date: "2026-04-19",
    startTime: "11:00",
    endTime: "11:30",
    status: "confirmed",
    paymentStatus: "paid",
    reason: "Knee pain follow-up",
    createdAt: "2026-04-12T10:00:00Z",
  },
  {
    id: "apt-5",
    patientId: "pat-1",
    doctorId: "doc-5",
    date: "2026-04-15",
    startTime: "15:00",
    endTime: "15:30",
    status: "completed",
    paymentStatus: "paid",
    reason: "Annual gynecological exam",
    createdAt: "2026-04-08T10:00:00Z",
  },
  {
    id: "apt-6",
    patientId: "pat-2",
    doctorId: "doc-7",
    date: "2026-04-25",
    startTime: "10:00",
    endTime: "11:00",
    status: "pending",
    paymentStatus: "pending",
    reason: "Anxiety consultation",
    createdAt: "2026-04-17T10:00:00Z",
  },
  {
    id: "apt-7",
    patientId: "pat-1",
    doctorId: "doc-8",
    date: "2026-04-10",
    startTime: "08:30",
    endTime: "08:50",
    status: "cancelled",
    paymentStatus: "refunded",
    reason: "General health checkup",
    createdAt: "2026-04-05T10:00:00Z",
  },
];

// Mock Reviews
export const reviews: Review[] = [
  {
    id: "rev-1",
    patientId: "pat-1",
    doctorId: "doc-1",
    appointmentId: "apt-1",
    rating: 5,
    comment:
      "Dr. Benali is an excellent cardiologist. She took the time to explain everything thoroughly and made me feel at ease. Highly recommended!",
    createdAt: "2026-03-20T10:00:00Z",
    isAnonymous: false,
  },
  {
    id: "rev-2",
    patientId: "pat-2",
    doctorId: "doc-2",
    appointmentId: "apt-3",
    rating: 4,
    comment:
      "Great experience with Dr. Meziane. The treatment was effective and the clinic was very clean. Only minor wait time.",
    createdAt: "2026-04-18T15:00:00Z",
    isAnonymous: false,
  },
  {
    id: "rev-3",
    patientId: "pat-3",
    doctorId: "doc-3",
    appointmentId: "apt-2",
    rating: 5,
    comment:
      "Dr. Ouahab is wonderful with children. My kids actually look forward to their checkups now!",
    createdAt: "2026-03-25T10:00:00Z",
    isAnonymous: false,
  },
  {
    id: "rev-4",
    patientId: "pat-1",
    doctorId: "doc-4",
    appointmentId: "apt-4",
    rating: 5,
    comment:
      "After years of knee problems, Dr. Hamidi finally helped me find relief. His expertise in sports medicine is unmatched.",
    createdAt: "2026-04-01T10:00:00Z",
    isAnonymous: true,
  },
  {
    id: "rev-5",
    patientId: "pat-2",
    doctorId: "doc-1",
    appointmentId: "apt-5",
    rating: 5,
    comment:
      "Professional, knowledgeable, and caring. Dr. Benali is the best cardiologist in Algiers.",
    createdAt: "2026-03-15T10:00:00Z",
    isAnonymous: false,
  },
];

// Mock Notifications
export const notifications: Notification[] = [
  {
    id: "notif-1",
    userId: "pat-1",
    title: "Appointment Confirmed",
    message: "Your appointment with Dr. Amina Benali on April 20th at 10:00 AM has been confirmed.",
    type: "appointment",
    isRead: false,
    createdAt: "2026-04-15T12:00:00Z",
  },
  {
    id: "notif-2",
    userId: "pat-1",
    title: "Appointment Reminder",
    message: "Reminder: You have an appointment with Dr. Fatima Ouahab tomorrow at 2:00 PM.",
    type: "reminder",
    isRead: false,
    createdAt: "2026-04-21T09:00:00Z",
  },
  {
    id: "notif-3",
    userId: "pat-1",
    title: "Review Request",
    message: "How was your visit with Dr. Nadia Khelifi? Leave a review to help other patients.",
    type: "review",
    isRead: true,
    createdAt: "2026-04-16T10:00:00Z",
  },
  {
    id: "notif-4",
    userId: "doc-1",
    title: "New Appointment",
    message: "Ahmed Bendjama has booked an appointment for April 20th at 10:00 AM.",
    type: "appointment",
    isRead: false,
    createdAt: "2026-04-15T10:30:00Z",
  },
  {
    id: "notif-5",
    userId: "doc-1",
    title: "New Review",
    message: "You received a 5-star review from a patient. Keep up the great work!",
    type: "review",
    isRead: true,
    createdAt: "2026-03-20T11:00:00Z",
  },
];

// Helper functions
export function getDoctorById(id: string): Doctor | undefined {
  return doctors.find((doc) => doc.id === id);
}

export function getPatientById(id: string): Patient | undefined {
  return patients.find((pat) => pat.id === id);
}

export function getAppointmentsByPatient(patientId: string): Appointment[] {
  return appointments.filter((apt) => apt.patientId === patientId);
}

export function getAppointmentsByDoctor(doctorId: string): Appointment[] {
  return appointments.filter((apt) => apt.doctorId === doctorId);
}

export function getReviewsByDoctor(doctorId: string): Review[] {
  return reviews.filter((rev) => rev.doctorId === doctorId);
}

export function getNotificationsByUser(userId: string): Notification[] {
  return notifications.filter((notif) => notif.userId === userId);
}

export function formatCurrency(amount: number): string {
  return new Intl.NumberFormat("fr-DZ", {
    style: "currency",
    currency: "DZD",
    minimumFractionDigits: 0,
  }).format(amount);
}

export function formatDate(date: string): string {
  return new Date(date).toLocaleDateString("en-US", {
    weekday: "long",
    year: "numeric",
    month: "long",
    day: "numeric",
  });
}

export function formatTime(time: string): string {
  const [hours, minutes] = time.split(":");
  const hour = parseInt(hours);
  const ampm = hour >= 12 ? "PM" : "AM";
  const hour12 = hour % 12 || 12;
  return `${hour12}:${minutes} ${ampm}`;
}

// Stats for dashboards
export const dashboardStats = {
  patient: {
    upcomingAppointments: 2,
    completedAppointments: 5,
    totalDoctorsVisited: 4,
    pendingReviews: 1,
  },
  doctor: {
    todayAppointments: 8,
    weekAppointments: 32,
    monthlyEarnings: 125000,
    totalPatients: 156,
    rating: 4.9,
    pendingAppointments: 3,
  },
  admin: {
    totalUsers: 1250,
    totalDoctors: 48,
    totalPatients: 1200,
    totalAppointments: 3450,
    monthlyRevenue: 4500000,
    activeAppointments: 89,
    pendingVerifications: 5,
    systemHealth: 99.8,
  },
};

// Chart data for admin dashboard
export const appointmentTrends = [
  { month: "Jan", appointments: 245, revenue: 320000 },
  { month: "Feb", appointments: 280, revenue: 365000 },
  { month: "Mar", appointments: 310, revenue: 410000 },
  { month: "Apr", appointments: 295, revenue: 385000 },
  { month: "May", appointments: 340, revenue: 445000 },
  { month: "Jun", appointments: 380, revenue: 495000 },
];

export const specialtyDistribution = [
  { specialty: "General Medicine", count: 12 },
  { specialty: "Cardiology", count: 8 },
  { specialty: "Dermatology", count: 6 },
  { specialty: "Pediatrics", count: 7 },
  { specialty: "Orthopedics", count: 5 },
  { specialty: "Gynecology", count: 6 },
  { specialty: "Other", count: 4 },
];
