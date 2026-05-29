"use client"

import { useState, useMemo } from "react"
import { doctors } from "@/lib/mock-data"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Badge } from "@/components/ui/badge"
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog"
import { 
  Search, 
  MoreHorizontal, 
  Eye, 
  CheckCircle, 
  XCircle, 
  Ban,
  UserCheck,
  UserX,
  Star,
} from "lucide-react"
import { RatingStars } from "@/components/reviews/rating-stars"

export default function AdminDoctorsPage() {
  const [search, setSearch] = useState("")
  const [statusFilter, setStatusFilter] = useState("all")
  const [specialtyFilter, setSpecialtyFilter] = useState("all")
  const [selectedDoctor, setSelectedDoctor] = useState<typeof doctors[0] | null>(null)
  const [showDetailsDialog, setShowDetailsDialog] = useState(false)

  const specialties = useMemo(() => {
    return Array.from(new Set(doctors.map(d => d.specialty)))
  }, [])

  const filteredDoctors = useMemo(() => {
    return doctors.filter(doctor => {
      const matchesSearch = doctor.name.toLowerCase().includes(search.toLowerCase()) ||
        doctor.specialty.toLowerCase().includes(search.toLowerCase())
      const matchesStatus = statusFilter === "all" ||
        (statusFilter === "verified" && doctor.isVerified) ||
        (statusFilter === "pending" && !doctor.isVerified)
      const matchesSpecialty = specialtyFilter === "all" || doctor.specialty === specialtyFilter
      return matchesSearch && matchesStatus && matchesSpecialty
    })
  }, [search, statusFilter, specialtyFilter])

  const stats = useMemo(() => ({
    total: doctors.length,
    verified: doctors.filter(d => d.isVerified).length,
    pending: doctors.filter(d => !d.isVerified).length,
  }), [])

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold tracking-tight text-foreground">Manage Doctors</h1>
        <p className="text-muted-foreground">View and manage all registered doctors</p>
      </div>

      {/* Stats */}
      <div className="grid gap-4 sm:grid-cols-3">
        <Card>
          <CardContent className="pt-6">
            <div className="flex items-center gap-4">
              <div className="flex h-12 w-12 items-center justify-center rounded-full bg-primary/10">
                <UserCheck className="h-6 w-6 text-primary" />
              </div>
              <div>
                <p className="text-2xl font-bold text-foreground">{stats.total}</p>
                <p className="text-sm text-muted-foreground">Total Doctors</p>
              </div>
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="pt-6">
            <div className="flex items-center gap-4">
              <div className="flex h-12 w-12 items-center justify-center rounded-full bg-success/20">
                <CheckCircle className="h-6 w-6 text-success" />
              </div>
              <div>
                <p className="text-2xl font-bold text-foreground">{stats.verified}</p>
                <p className="text-sm text-muted-foreground">Verified</p>
              </div>
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="pt-6">
            <div className="flex items-center gap-4">
              <div className="flex h-12 w-12 items-center justify-center rounded-full bg-warning/20">
                <UserX className="h-6 w-6 text-warning" />
              </div>
              <div>
                <p className="text-2xl font-bold text-foreground">{stats.pending}</p>
                <p className="text-sm text-muted-foreground">Pending Verification</p>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Filters */}
      <Card>
        <CardHeader>
          <CardTitle>Doctors List</CardTitle>
          <CardDescription>
            {filteredDoctors.length} doctor{filteredDoctors.length !== 1 ? "s" : ""} found
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="mb-4 flex flex-col gap-4 sm:flex-row">
            <div className="relative flex-1">
              <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
              <Input
                placeholder="Search doctors..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                className="pl-9"
              />
            </div>
            <Select value={statusFilter} onValueChange={setStatusFilter}>
              <SelectTrigger className="w-full sm:w-40">
                <SelectValue placeholder="Status" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Status</SelectItem>
                <SelectItem value="verified">Verified</SelectItem>
                <SelectItem value="pending">Pending</SelectItem>
              </SelectContent>
            </Select>
            <Select value={specialtyFilter} onValueChange={setSpecialtyFilter}>
              <SelectTrigger className="w-full sm:w-48">
                <SelectValue placeholder="Specialty" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Specialties</SelectItem>
                {specialties.map((specialty) => (
                  <SelectItem key={specialty} value={specialty}>
                    {specialty}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>

          <div className="rounded-md border">
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Doctor</TableHead>
                  <TableHead>Specialty</TableHead>
                  <TableHead className="hidden md:table-cell">Rating</TableHead>
                  <TableHead className="hidden sm:table-cell">Patients</TableHead>
                  <TableHead>Status</TableHead>
                  <TableHead className="w-12"></TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {filteredDoctors.map((doctor) => (
                  <TableRow key={doctor.id}>
                    <TableCell>
                      <div className="flex items-center gap-3">
                        <Avatar className="h-10 w-10">
                        
                          <AvatarFallback>
                            {doctor.name.split(" ").map(n => n[0]).join("")}
                          </AvatarFallback>
                        </Avatar>
                        <div>
                          <p className="font-medium text-foreground">{doctor.name}</p>
                          <p className="text-xs text-muted-foreground">
                            {doctor.experience} years exp.
                          </p>
                        </div>
                      </div>
                    </TableCell>
                    <TableCell>
                      <Badge variant="outline">{doctor.specialty}</Badge>
                    </TableCell>
                    <TableCell className="hidden md:table-cell">
                      <div className="flex items-center gap-1">
                        <Star className="h-4 w-4 fill-accent text-accent" />
                        <span className="text-sm">{doctor.rating}</span>
                        <span className="text-xs text-muted-foreground">
                          ({doctor.reviewCount})
                        </span>
                      </div>
                    </TableCell>
                    <TableCell className="hidden sm:table-cell">
                     102
                    </TableCell>
                    <TableCell>
                      <Badge
                        variant={doctor.isVerified ? "default" : "secondary"}
                        className={doctor.isVerified ? "bg-success text-success-foreground" : ""}
                      >
                        {doctor.isVerified ? "Verified" : "Pending"}
                      </Badge>
                    </TableCell>
                    <TableCell>
                      <DropdownMenu>
                        <DropdownMenuTrigger asChild>
                          <Button variant="ghost" size="icon">
                            <MoreHorizontal className="h-4 w-4" />
                          </Button>
                        </DropdownMenuTrigger>
                        <DropdownMenuContent align="end">
                          <DropdownMenuLabel>Actions</DropdownMenuLabel>
                          <DropdownMenuSeparator />
                          <DropdownMenuItem
                            onClick={() => {
                              setSelectedDoctor(doctor)
                              setShowDetailsDialog(true)
                            }}
                          >
                            <Eye className="mr-2 h-4 w-4" />
                            View Details
                          </DropdownMenuItem>
                          {!doctor.isVerified && (
                            <DropdownMenuItem className="text-success">
                              <CheckCircle className="mr-2 h-4 w-4" />
                              Approve
                            </DropdownMenuItem>
                          )}
                          <DropdownMenuItem className="text-destructive">
                            <Ban className="mr-2 h-4 w-4" />
                            {doctor.isVerified ? "Suspend" : "Reject"}
                          </DropdownMenuItem>
                        </DropdownMenuContent>
                      </DropdownMenu>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </div>
        </CardContent>
      </Card>

      {/* Doctor Details Dialog */}
      <Dialog open={showDetailsDialog} onOpenChange={setShowDetailsDialog}>
        <DialogContent className="max-w-2xl">
          <DialogHeader>
            <DialogTitle>Doctor Details</DialogTitle>
            <DialogDescription>
              Complete profile information
            </DialogDescription>
          </DialogHeader>
          {selectedDoctor && (
            <div className="space-y-6">
              <div className="flex items-start gap-4">
                <Avatar className="h-20 w-20">
                  
                  <AvatarFallback className="text-xl">
                    {selectedDoctor.name.split(" ").map(n => n[0]).join("")}
                  </AvatarFallback>
                </Avatar>
                <div className="flex-1">
                  <h3 className="text-lg font-semibold text-foreground">
                    {selectedDoctor.name}
                  </h3>
                  <p className="text-muted-foreground">{selectedDoctor.specialty}</p>
                  <div className="mt-2 flex items-center gap-2">
                    <RatingStars rating={selectedDoctor.rating} size="sm" />
                    <span className="text-sm text-muted-foreground">
                      ({selectedDoctor.reviewCount} reviews)
                    </span>
                  </div>
                </div>
                <Badge
                  variant={selectedDoctor.isVerified ? "default" : "secondary"}
                  className={selectedDoctor.isVerified ? "bg-success text-success-foreground" : ""}
                >
                  {selectedDoctor.isVerified ? "Verified" : "Pending"}
                </Badge>
              </div>

              <div className="grid gap-4 sm:grid-cols-2">
                <div>
                  <h4 className="text-sm font-medium text-muted-foreground">Experience</h4>
                  <p className="text-foreground">{selectedDoctor.experience} years</p>
                </div>
                <div>
                  <h4 className="text-sm font-medium text-muted-foreground">Consultation Fee</h4>
                  <p className="text-foreground">{selectedDoctor.consultationFee.toLocaleString()} DZD</p>
                </div>
                <div>
                  <h4 className="text-sm font-medium text-muted-foreground">Total Patients</h4>
                  <p className="text-foreground">224</p>
                </div>
                <div>
                  <h4 className="text-sm font-medium text-muted-foreground">Location</h4>
                  <p className="text-foreground">Algeria, Algiers</p>
                </div>
              </div>

              <div>
                <h4 className="text-sm font-medium text-muted-foreground mb-2">Bio</h4>
                <p className="text-sm text-foreground">is a doctor with 10 years of experience</p>
              </div>

              <div>
                <h4 className="text-sm font-medium text-muted-foreground mb-2">Languages</h4>
                <div className="flex flex-wrap gap-2">
                  {selectedDoctor.languages.map((lang) => (
                    <Badge key={lang} variant="outline">{lang}</Badge>
                  ))}
                </div>
              </div>

              <div>
                <h4 className="text-sm font-medium text-muted-foreground mb-2">Education</h4>
                <div className="space-y-2">
                <div className="text-sm">
                      <p className="font-medium text-foreground">doctor of medicine</p>
                      <p className="text-muted-foreground">
                      Blida , 2016
                      </p>
                
                </div>

                <div className="text-sm">
                      <p className="font-medium text-foreground">doctor of medicine</p>
                      <p className="text-muted-foreground">
                      Blida , 2016
                      </p>
                
                </div>

                <div className="text-sm">
                      <p className="font-medium text-foreground">doctor of medicine</p>
                      <p className="text-muted-foreground">
                      Blida , 2016
                      </p>
                
                </div>
                
                </div>
              </div>
            </div>
          )}
          <DialogFooter>
            {selectedDoctor && !selectedDoctor.isVerified && (
              <>
                <Button variant="outline" className="text-destructive">
                  <XCircle className="mr-2 h-4 w-4" />
                  Reject
                </Button>
                <Button className="bg-success hover:bg-success/90">
                  <CheckCircle className="mr-2 h-4 w-4" />
                  Approve
                </Button>
              </>
            )}
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  )
}
