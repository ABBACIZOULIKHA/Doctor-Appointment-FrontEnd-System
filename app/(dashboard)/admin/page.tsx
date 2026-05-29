"use client"

import { useMemo } from "react"
import { doctors, patients, appointments } from "@/lib/mock-data"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { StatsCard } from "@/components/dashboard/stats-card"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import {
  Users,
  UserCheck,
  Calendar,
  DollarSign,
  TrendingUp,
  TrendingDown,
  ArrowRight,
  Activity,
} from "lucide-react"
import {
  AreaChart,
  Area,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  BarChart,
  Bar,
  PieChart,
  Pie,
  Cell,
} from "recharts"
import Link from "next/link"

const revenueData = [
  { month: "Jan", revenue: 1250000, appointments: 145 },
  { month: "Feb", revenue: 1420000, appointments: 168 },
  { month: "Mar", revenue: 1380000, appointments: 156 },
  { month: "Apr", revenue: 1650000, appointments: 189 },
  { month: "May", revenue: 1820000, appointments: 210 },
  { month: "Jun", revenue: 1750000, appointments: 198 },
]

const specialtyData = [
  { name: "Cardiology", value: 28 },
  { name: "Dermatology", value: 22 },
  { name: "Neurology", value: 18 },
  { name: "Pediatrics", value: 15 },
  { name: "Orthopedics", value: 12 },
  { name: "Other", value: 5 },
]

const COLORS = ["#4F81BD", "#00A67E", "#E8A838", "#7C3AED", "#EC4899", "#94A3B8"]

export default function AdminDashboardPage() {
  const adminStats = useMemo(() => {
    const completedAppointments = appointments.filter((appointment) => appointment.status === "completed")
    const totalRevenue = completedAppointments.reduce((sum, appointment) => {
      const doctor = doctors.find((item) => item.id === appointment.doctorId)
      return sum + (doctor?.consultationFee ?? 0)
    }, 0)

    return {
      totalDoctors: doctors.length,
      activeDoctors: doctors.filter((doctor) => doctor.isAvailable).length,
      totalPatients: patients.length,
      totalAppointments: appointments.length,
      totalRevenue,
    }
  }, [])

  const recentAppointments = useMemo(() => {
    return appointments
      .sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime())
      .slice(0, 5)
  }, [])

  const pendingDoctors = useMemo(() => {
    return doctors.filter(d => !d.isVerified).slice(0, 3)
  }, [])

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold tracking-tight text-foreground">Admin Dashboard</h1>
        <p className="text-muted-foreground">
          Overview of platform performance and management
        </p>
      </div>

      {/* Key Metrics */}
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <StatsCard
          title="Total Doctors"
          value={adminStats.totalDoctors.toString()}
          description={`${adminStats.activeDoctors} active`}
          icon={<UserCheck className="h-5 w-5" />}
          trend={{ value: 12, isPositive: true }}
        />
        <StatsCard
          title="Total Patients"
          value={adminStats.totalPatients.toString()}
          description="Registered users"
          icon={<Users className="h-5 w-5" />}
          trend={{ value: 8, isPositive: true }}
        />
        <StatsCard
          title="Appointments"
          value={adminStats.totalAppointments.toString()}
          description="This month"
          icon={<Calendar className="h-5 w-5" />}
          trend={{ value: 15, isPositive: true }}
        />
        <StatsCard
          title="Revenue"
          value={`${(adminStats.totalRevenue / 1000000).toFixed(1)}M DZD`}
          description="Platform earnings"
          icon={<DollarSign className="h-5 w-5" />}
          trend={{ value: 23, isPositive: true }}
        />
      </div>

      <div className="grid gap-6 lg:grid-cols-3">
        {/* Revenue Chart */}
        <Card className="lg:col-span-2">
          <CardHeader>
            <CardTitle>Revenue Overview</CardTitle>
            <CardDescription>Monthly revenue and appointment trends</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="h-80">
              <ResponsiveContainer width="100%" height="100%">
                <AreaChart data={revenueData}>
                  <defs>
                    <linearGradient id="colorRevenue" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="var(--color-primary)" stopOpacity={0.3} />
                      <stop offset="95%" stopColor="var(--color-primary)" stopOpacity={0} />
                    </linearGradient>
                  </defs>
                  <CartesianGrid strokeDasharray="3 3" className="stroke-muted" />
                  <XAxis dataKey="month" className="text-xs" />
                  <YAxis 
                    className="text-xs"
                    tickFormatter={(value) => `${(value / 1000000).toFixed(1)}M`}
                  />
                  <Tooltip
                    contentStyle={{
                      backgroundColor: "var(--color-card)",
                      border: "1px solid var(--color-border)",
                      borderRadius: "var(--radius)",
                    }}
                    formatter={(value: number) => [`${(value / 1000000).toFixed(2)}M DZD`, "Revenue"]}
                  />
                  <Area
                    type="monotone"
                    dataKey="revenue"
                    stroke="var(--color-primary)"
                    fillOpacity={1}
                    fill="url(#colorRevenue)"
                    strokeWidth={2}
                  />
                </AreaChart>
              </ResponsiveContainer>
            </div>
          </CardContent>
        </Card>

        {/* Specialty Distribution */}
        <Card>
          <CardHeader>
            <CardTitle>Doctors by Specialty</CardTitle>
            <CardDescription>Distribution across specialties</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="h-64">
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie
                    data={specialtyData}
                    cx="50%"
                    cy="50%"
                    innerRadius={60}
                    outerRadius={80}
                    paddingAngle={5}
                    dataKey="value"
                  >
                    {specialtyData.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                    ))}
                  </Pie>
                  <Tooltip
                    contentStyle={{
                      backgroundColor: "var(--color-card)",
                      border: "1px solid var(--color-border)",
                      borderRadius: "var(--radius)",
                    }}
                  />
                </PieChart>
              </ResponsiveContainer>
            </div>
            <div className="mt-4 grid grid-cols-2 gap-2">
              {specialtyData.map((item, index) => (
                <div key={item.name} className="flex items-center gap-2">
                  <div
                    className="h-3 w-3 rounded-full"
                    style={{ backgroundColor: COLORS[index] }}
                  />
                  <span className="text-xs text-muted-foreground">{item.name}</span>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>

      <div className="grid gap-6 lg:grid-cols-2">
        {/* Recent Appointments */}
        <Card>
          <CardHeader className="flex flex-row items-center justify-between">
            <div>
              <CardTitle>Recent Appointments</CardTitle>
              <CardDescription>Latest booking activity</CardDescription>
            </div>
            <Button variant="ghost" size="sm" asChild>
              <Link href="/admin/appointments">
                View All
                <ArrowRight className="ml-2 h-4 w-4" />
              </Link>
            </Button>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {recentAppointments.map((apt) => {
                const doctor = doctors.find(d => d.id === apt.doctorId)
                const patient = patients.find(p => p.id === apt.patientId)
                return (
                  <div
                    key={apt.id}
                    className="flex items-center justify-between rounded-lg border border-border p-3"
                  >
                    <div className="flex items-center gap-3">
                      <Avatar className="h-10 w-10">
                       
                        <AvatarFallback>
                          {patient?.name.split(" ").map(n => n[0]).join("")}
                        </AvatarFallback>
                      </Avatar>
                      <div>
                        <p className="text-sm font-medium text-foreground">
                          {patient?.name}
                        </p>
                        <p className="text-xs text-muted-foreground">
                          with Dr. {doctor?.name.split(" ").slice(-1)}
                        </p>
                      </div>
                    </div>
                    <div className="text-right">
                      <Badge
                        variant={
                          apt.status === "completed"
                            ? "default"
                            : apt.status === "confirmed"
                            ? "secondary"
                            : apt.status === "cancelled"
                            ? "destructive"
                            : "outline"
                        }
                        className={
                          apt.status === "completed"
                            ? "bg-success text-success-foreground"
                            : ""
                        }
                      >
                        {apt.status}
                      </Badge>
                      <p className="mt-1 text-xs text-muted-foreground">
                        {new Date(apt.date).toLocaleDateString()}
                      </p>
                    </div>
                  </div>
                )
              })}
            </div>
          </CardContent>
        </Card>

        {/* Pending Verifications */}
        <Card>
          <CardHeader className="flex flex-row items-center justify-between">
            <div>
              <CardTitle>Pending Verifications</CardTitle>
              <CardDescription>Doctors awaiting approval</CardDescription>
            </div>
            <Button variant="ghost" size="sm" asChild>
              <Link href="/admin/doctors">
                View All
                <ArrowRight className="ml-2 h-4 w-4" />
              </Link>
            </Button>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {pendingDoctors.length > 0 ? (
                pendingDoctors.map((doctor) => (
                  <div
                    key={doctor.id}
                    className="flex items-center justify-between rounded-lg border border-border p-3"
                  >
                    <div className="flex items-center gap-3">
                      <Avatar className="h-10 w-10">
                        <AvatarFallback>
                          {doctor.name.split(" ").map(n => n[0]).join("")}
                        </AvatarFallback>
                      </Avatar>
                      <div>
                        <p className="text-sm font-medium text-foreground">
                          {doctor.name}
                        </p>
                        <p className="text-xs text-muted-foreground">
                          {doctor.specialty}
                        </p>
                      </div>
                    </div>
                    <div className="flex gap-2">
                      <Button size="sm" variant="outline" className="text-destructive">
                        Reject
                      </Button>
                      <Button size="sm">Approve</Button>
                    </div>
                  </div>
                ))
              ) : (
                <div className="py-8 text-center text-muted-foreground">
                  <Activity className="mx-auto h-12 w-12 mb-4 opacity-50" />
                  <p>No pending verifications</p>
                </div>
              )}
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
