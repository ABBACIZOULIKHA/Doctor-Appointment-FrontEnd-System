"use client";

import { Search, SlidersHorizontal, X } from "lucide-react";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  Sheet,
  SheetContent,
  SheetDescription,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";
import { Label } from "@/components/ui/label";
import { Slider } from "@/components/ui/slider";
import { specialties, wilayas } from "@/lib/mock-data";

interface DoctorFiltersProps {
  search: string;
  onSearchChange: (value: string) => void;
  specialty: string;
  onSpecialtyChange: (value: string) => void;
  wilaya: string;
  onWilayaChange: (value: string) => void;
  priceRange: [number, number];
  onPriceRangeChange: (value: [number, number]) => void;
  onClearFilters: () => void;
  activeFilterCount: number;
}

export function DoctorFilters({
  search,
  onSearchChange,
  specialty,
  onSpecialtyChange,
  wilaya,
  onWilayaChange,
  priceRange,
  onPriceRangeChange,
  onClearFilters,
  activeFilterCount,
}: DoctorFiltersProps) {
  return (
    <div className="space-y-4">
      {/* Search and Quick Filters */}
      <div className="flex flex-col gap-3 sm:flex-row">
        <div className="relative flex-1">
          <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
          <Input
            placeholder="Search doctors by name..."
            value={search}
            onChange={(e) => onSearchChange(e.target.value)}
            className="pl-9"
          />
        </div>

        <div className="flex gap-2">
          <Select value={specialty} onValueChange={onSpecialtyChange}>
            <SelectTrigger className="w-[180px]">
              <SelectValue placeholder="Specialty" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">All Specialties</SelectItem>
              {specialties.map((s) => (
                <SelectItem key={s} value={s}>
                  {s}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>

          <Select value={wilaya} onValueChange={onWilayaChange}>
            <SelectTrigger className="w-[160px]">
              <SelectValue placeholder="Location" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">All Locations</SelectItem>
              {wilayas.map((w) => (
                <SelectItem key={w} value={w}>
                  {w}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>

          {/* Mobile Filter Sheet */}
          <Sheet>
            <SheetTrigger asChild>
              <Button variant="outline" className="relative sm:hidden">
                <SlidersHorizontal className="h-4 w-4" />
                {activeFilterCount > 0 && (
                  <span className="absolute -right-1 -top-1 flex h-4 w-4 items-center justify-center rounded-full bg-primary text-[10px] text-primary-foreground">
                    {activeFilterCount}
                  </span>
                )}
              </Button>
            </SheetTrigger>
            <SheetContent side="bottom" className="h-[80vh]">
              <SheetHeader>
                <SheetTitle>Filters</SheetTitle>
                <SheetDescription>
                  Refine your search to find the perfect doctor
                </SheetDescription>
              </SheetHeader>
              <div className="mt-6 space-y-6">
                <div className="space-y-2">
                  <Label>Price Range (DZD)</Label>
                  <Slider
                    min={0}
                    max={10000}
                    step={500}
                    value={priceRange}
                    onValueChange={(v) => onPriceRangeChange(v as [number, number])}
                  />
                  <div className="flex justify-between text-sm text-muted-foreground">
                    <span>{priceRange[0].toLocaleString()} DZD</span>
                    <span>{priceRange[1].toLocaleString()} DZD</span>
                  </div>
                </div>

                <Button onClick={onClearFilters} variant="outline" className="w-full">
                  Clear All Filters
                </Button>
              </div>
            </SheetContent>
          </Sheet>

          {/* Desktop More Filters */}
          <Sheet>
            <SheetTrigger asChild>
              <Button variant="outline" className="hidden sm:flex relative">
                <SlidersHorizontal className="mr-2 h-4 w-4" />
                More Filters
                {activeFilterCount > 0 && (
                  <Badge variant="secondary" className="ml-2">
                    {activeFilterCount}
                  </Badge>
                )}
              </Button>
            </SheetTrigger>
            <SheetContent>
              <SheetHeader>
                <SheetTitle>Advanced Filters</SheetTitle>
                <SheetDescription>
                  Refine your search to find the perfect doctor
                </SheetDescription>
              </SheetHeader>
              <div className="mt-6 space-y-6">
                <div className="space-y-3">
                  <Label>Price Range (DZD)</Label>
                  <Slider
                    min={0}
                    max={10000}
                    step={500}
                    value={priceRange}
                    onValueChange={(v) => onPriceRangeChange(v as [number, number])}
                  />
                  <div className="flex justify-between text-sm text-muted-foreground">
                    <span>{priceRange[0].toLocaleString()} DZD</span>
                    <span>{priceRange[1].toLocaleString()} DZD</span>
                  </div>
                </div>

                <Button onClick={onClearFilters} variant="outline" className="w-full">
                  Clear All Filters
                </Button>
              </div>
            </SheetContent>
          </Sheet>
        </div>
      </div>

      {/* Active Filters */}
      {activeFilterCount > 0 && (
        <div className="flex flex-wrap items-center gap-2">
          <span className="text-sm text-muted-foreground">Active filters:</span>
          {specialty && specialty !== "all" && (
            <Badge variant="secondary" className="gap-1">
              {specialty}
              <button onClick={() => onSpecialtyChange("all")}>
                <X className="h-3 w-3" />
              </button>
            </Badge>
          )}
          {wilaya && wilaya !== "all" && (
            <Badge variant="secondary" className="gap-1">
              {wilaya}
              <button onClick={() => onWilayaChange("all")}>
                <X className="h-3 w-3" />
              </button>
            </Badge>
          )}
          {(priceRange[0] > 0 || priceRange[1] < 10000) && (
            <Badge variant="secondary" className="gap-1">
              {priceRange[0].toLocaleString()} - {priceRange[1].toLocaleString()} DZD
              <button onClick={() => onPriceRangeChange([0, 10000])}>
                <X className="h-3 w-3" />
              </button>
            </Badge>
          )}
          <Button
            variant="ghost"
            size="sm"
            onClick={onClearFilters}
            className="h-6 px-2 text-xs"
          >
            Clear all
          </Button>
        </div>
      )}
    </div>
  );
}
