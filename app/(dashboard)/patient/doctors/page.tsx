"use client";

import { useState, useMemo } from "react";
import { Header } from "@/components/dashboard/header";
import { DoctorCard } from "@/components/doctors/doctor-card";
import { DoctorFilters } from "@/components/doctors/doctor-filters";
import { doctors } from "@/lib/mock-data";
import { Users } from "lucide-react";

export default function DoctorsSearchPage() {
  const [search, setSearch] = useState("");
  const [specialty, setSpecialty] = useState("all");
  const [wilaya, setWilaya] = useState("all");
  const [priceRange, setPriceRange] = useState<[number, number]>([0, 10000]);

  const filteredDoctors = useMemo(() => {
    return doctors.filter((doctor) => {
      // Search filter
      if (
        search &&
        !doctor.name.toLowerCase().includes(search.toLowerCase()) &&
        !doctor.specialty.toLowerCase().includes(search.toLowerCase())
      ) {
        return false;
      }

      // Specialty filter
      if (specialty !== "all" && doctor.specialty !== specialty) {
        return false;
      }

      // Wilaya filter
      if (wilaya !== "all" && doctor.wilaya !== wilaya) {
        return false;
      }

      // Price range filter
      if (
        doctor.consultationFee < priceRange[0] ||
        doctor.consultationFee > priceRange[1]
      ) {
        return false;
      }

      return true;
    });
  }, [search, specialty, wilaya, priceRange]);

  const activeFilterCount = useMemo(() => {
    let count = 0;
    if (specialty !== "all") count++;
    if (wilaya !== "all") count++;
    if (priceRange[0] > 0 || priceRange[1] < 10000) count++;
    return count;
  }, [specialty, wilaya, priceRange]);

  const handleClearFilters = () => {
    setSearch("");
    setSpecialty("all");
    setWilaya("all");
    setPriceRange([0, 10000]);
  };

  return (
    <>
      <Header
        breadcrumbs={[
          { label: "Patient", href: "/patient" },
          { label: "Find Doctors" },
        ]}
      />

      <div className="flex-1 space-y-6 p-4 md:p-6">
        {/* Page Header */}
        <div>
          <h1 className="text-2xl font-bold tracking-tight">Find Doctors</h1>
          <p className="text-muted-foreground">
            Search and book appointments with qualified healthcare professionals
          </p>
        </div>

        {/* Filters */}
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
        <div className="flex items-center justify-between">
          <p className="text-sm text-muted-foreground">
            Showing{" "}
            <span className="font-medium text-foreground">
              {filteredDoctors.length}
            </span>{" "}
            {filteredDoctors.length === 1 ? "doctor" : "doctors"}
          </p>
        </div>

        {/* Doctor Grid */}
        {filteredDoctors.length > 0 ? (
          <div className="grid gap-4">
            {filteredDoctors.map((doctor) => (
              <DoctorCard key={doctor.id} doctor={doctor} />
            ))}
          </div>
        ) : (
          <div className="flex flex-col items-center justify-center py-16 text-center">
            <Users className="h-16 w-16 text-muted-foreground/30" />
            <h3 className="mt-4 text-lg font-semibold">No doctors found</h3>
            <p className="mt-2 text-sm text-muted-foreground max-w-sm">
              Try adjusting your filters or search terms to find available doctors
            </p>
          </div>
        )}
      </div>
    </>
  );
}
