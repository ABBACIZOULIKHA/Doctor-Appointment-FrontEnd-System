"use client";

import { useState, useEffect, useCallback, useRef } from "react";
import { Header } from "@/components/dashboard/header";
import { DoctorCard } from "@/components/doctors/doctor-card";
import { DoctorFilters } from "@/components/doctors/doctor-filters";
import { Users, Loader2, AlertCircle, ChevronLeft, ChevronRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { apiClient } from "@/lib/api-client";

// ── Types ─────────────────────────────────────────────────────────────────────

interface DoctorClinic {
  clinicId: string;
  consultationFee: number;
  name: string | null;
  address: string | null;
  phone: string | null;
  mapUrl: string | null;
}

interface Doctor {
  userId: string;
  name: string;
  specialization: string;
  wilaya: string | null;
  experienceYears: number;
  bio: string | null;
  avatarUrl: string | null;
  licenseNumber: string | null;
  education: string | null;
  languages: string[] | null;
  ratingAverage: number;
  totalReviews: number;
  clinics: DoctorClinic[];
}

interface DoctorsResponse {
  data: Doctor[];
  total: number;
  page: number;
  limit: number;
  totalPages: number;
}

// ── Page ──────────────────────────────────────────────────────────────────────

const LIMIT = 10;

export default function DoctorsSearchPage() {
  const [search, setSearch]       = useState("");
  const [specialty, setSpecialty] = useState("all");
  const [wilaya, setWilaya]       = useState("all");
  const [priceRange, setPriceRange] = useState<[number, number]>([0, 10000]);
  const [page, setPage]           = useState(1);

  const [doctors, setDoctors]     = useState<Doctor[]>([]);
  const [total, setTotal]         = useState(0);
  const [totalPages, setTotalPages] = useState(1);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError]         = useState("");

  // Debounce search input
  const debounceRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  // ── Fetch ───────────────────────────────────────────────────────────────────

  const fetchDoctors = useCallback(async (params: {
    search: string;
    specialty: string;
    wilaya: string;
    maxFee: number;
    page: number;
  }) => {
    setIsLoading(true);
    setError("");
    try {
      const query = new URLSearchParams();

      if (params.search)              query.set("search",        params.search);
      if (params.specialty !== "all") query.set("specialization", params.specialty);
      if (params.wilaya    !== "all") query.set("wilaya",         params.wilaya);
      if (params.maxFee    < 10000)   query.set("maxFee",         String(params.maxFee));

      query.set("page",     String(params.page));
      query.set("limit",    String(LIMIT));
      query.set("sortBy",   "rating");
      query.set("sortOrder","DESC");

      const res = await apiClient<DoctorsResponse>(`/doctors?${query.toString()}`);
      setDoctors(res.data);
      setTotal(res.total);
      setTotalPages(res.totalPages);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Failed to load doctors");
    } finally {
      setIsLoading(false);
    }
  }, []);

  // Re-fetch whenever filters change (debounced for search)
  useEffect(() => {
    if (debounceRef.current) clearTimeout(debounceRef.current);
    debounceRef.current = setTimeout(() => {
      fetchDoctors({ search, specialty, wilaya, maxFee: priceRange[1], page });
    }, 400);
    return () => { if (debounceRef.current) clearTimeout(debounceRef.current); };
  }, [search, specialty, wilaya, priceRange, page, fetchDoctors]);

  // Reset to page 1 when filters change
  useEffect(() => { setPage(1); }, [search, specialty, wilaya, priceRange]);

  // ── Helpers ─────────────────────────────────────────────────────────────────

  const activeFilterCount = [
    specialty !== "all",
    wilaya    !== "all",
    priceRange[0] > 0 || priceRange[1] < 10000,
  ].filter(Boolean).length;

  const handleClearFilters = () => {
    setSearch("");
    setSpecialty("all");
    setWilaya("all");
    setPriceRange([0, 10000]);
    setPage(1);
  };

  // ── Render ──────────────────────────────────────────────────────────────────

  return (
    <>
      <Header
        breadcrumbs={[
          { label: "Patient", href: "/patient" },
          { label: "Find Doctors" },
        ]}
      />

      <div className="flex-1 space-y-6 p-4 md:p-6">
        <div>
          <h1 className="text-2xl font-bold tracking-tight">Find Doctors</h1>
          <p className="text-muted-foreground">
            Search and book appointments with qualified healthcare professionals
          </p>
        </div>

        <DoctorFilters
          search={search}
          onSearchChange={setSearch}
          specialty={specialty}
          onSpecialtyChange={setSpecialty}
          wilaya={wilaya}
          onWilayaChange={setWilaya}
          priceRange={priceRange}
          onPriceRangeChange={setPriceRange}
          onClearFilters={handleClearFilters}
          activeFilterCount={activeFilterCount}
        />

        {/* Results count */}
        {!isLoading && !error && (
          <div className="flex items-center justify-between">
            <p className="text-sm text-muted-foreground">
              Showing{" "}
              <span className="font-medium text-foreground">{doctors.length}</span>
              {" "}of{" "}
              <span className="font-medium text-foreground">{total}</span>
              {" "}{total === 1 ? "doctor" : "doctors"}
            </p>
          </div>
        )}

        {/* Loading */}
        {isLoading && (
          <div className="flex items-center justify-center py-16">
            <Loader2 className="h-8 w-8 animate-spin text-muted-foreground" />
          </div>
        )}

        {/* Error */}
        {!isLoading && error && (
          <div className="flex flex-col items-center justify-center py-16 text-center gap-3">
            <AlertCircle className="h-10 w-10 text-destructive" />
            <p className="text-sm text-destructive">{error}</p>
            <Button variant="outline" onClick={() => fetchDoctors({ search, specialty, wilaya, maxFee: priceRange[1], page })}>
              Try again
            </Button>
          </div>
        )}

        {/* Results */}
        {!isLoading && !error && (
          <>
            {doctors.length > 0 ? (
              <div className="grid gap-4">
                {doctors.map((doctor) => (
                  <DoctorCard key={doctor.userId} doctor={doctor} />
                ))}
              </div>
            ) : (
              <div className="flex flex-col items-center justify-center py-16 text-center">
                <Users className="h-16 w-16 text-muted-foreground/30" />
                <h3 className="mt-4 text-lg font-semibold">No doctors found</h3>
                <p className="mt-2 text-sm text-muted-foreground max-w-sm">
                  Try adjusting your filters or search terms
                </p>
                {activeFilterCount > 0 && (
                  <Button className="mt-4" variant="outline" onClick={handleClearFilters}>
                    Clear Filters
                  </Button>
                )}
              </div>
            )}

            {/* Pagination */}
            {totalPages > 1 && (
              <div className="flex items-center justify-center gap-2 pt-4">
                <Button
                  variant="outline"
                  size="sm"
                  onClick={() => setPage((p) => Math.max(1, p - 1))}
                  disabled={page === 1}
                >
                  <ChevronLeft className="h-4 w-4" />
                  Previous
                </Button>
                <span className="text-sm text-muted-foreground px-2">
                  Page {page} of {totalPages}
                </span>
                <Button
                  variant="outline"
                  size="sm"
                  onClick={() => setPage((p) => Math.min(totalPages, p + 1))}
                  disabled={page === totalPages}
                >
                  Next
                  <ChevronRight className="h-4 w-4" />
                </Button>
              </div>
            )}
          </>
        )}
      </div>
    </>
  );
}