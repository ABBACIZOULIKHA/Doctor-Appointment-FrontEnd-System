"use client";

import { Header } from "@/components/dashboard/header";
import { StatsCard } from "@/components/dashboard/stats-card";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import {
  Wallet,
  TrendingUp,
  Calendar,
  CreditCard,
  ArrowUpRight,
  ArrowDownRight,
} from "lucide-react";
import {
  formatCurrency,
  dashboardStats,
  appointments,
  currentDoctor,
  getPatientById,
  formatDate,
} from "@/lib/mock-data";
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
} from "recharts";

// Mock earnings data
const monthlyEarnings = [
  { month: "Jan", earnings: 95000 },
  { month: "Feb", earnings: 105000 },
  { month: "Mar", earnings: 115000 },
  { month: "Apr", earnings: 125000 },
  { month: "May", earnings: 120000 },
  { month: "Jun", earnings: 135000 },
];

const weeklyEarnings = [
  { day: "Mon", earnings: 21000 },
  { day: "Tue", earnings: 28000 },
  { day: "Wed", earnings: 24500 },
  { day: "Thu", earnings: 31500 },
  { day: "Fri", earnings: 17500 },
  { day: "Sat", earnings: 10500 },
  { day: "Sun", earnings: 0 },
];

export default function EarningsPage() {
  const stats = dashboardStats.doctor;
  const doctorAppointments = appointments
    .filter(
      (a) =>
        a.doctorId === currentDoctor.id &&
        (a.paymentStatus === "paid" || a.status === "completed")
    )
    .slice(0, 5);

  const totalThisMonth = stats.monthlyEarnings;

  const pendingPayments = appointments.filter(
    (a) => a.doctorId === currentDoctor.id && a.paymentStatus === "pending"
  ).length;

  return (
    <>
      <Header
        breadcrumbs={[
          { label: "Doctor", href: "/doctor" },
          { label: "Earnings" },
        ]}
      />

      <div className="flex-1 space-y-6 p-4 md:p-6">
        {/* Page Header */}
        <div>
          <h1 className="text-2xl font-bold tracking-tight">Earnings</h1>
          <p className="text-muted-foreground">
            Track your revenue and payment history
          </p>
        </div>

        {/* Stats Grid */}
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          <StatsCard
            title="This Month"
            value={formatCurrency(totalThisMonth)}
            icon={<Wallet className="h-5 w-5" />}
            trend={{ value: 15, isPositive: true }}
            description="vs last month"
          />
          
          <StatsCard
            title="Completed This Month"
            value={stats.weekAppointments * 4}
            icon={<Calendar className="h-5 w-5" />}
            description="appointments"
          />
          <StatsCard
            title="Pending Payments"
            value={pendingPayments}
            icon={<CreditCard className="h-5 w-5" />}
            description="awaiting payment"
          />
        </div>

        {/* Charts */}
        <div className="grid gap-6 lg:grid-cols-2">
          {/* Monthly Earnings Chart */}
          <Card>
            <CardHeader>
              <CardTitle>Monthly Earnings Trend</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="h-[300px]">
                <ResponsiveContainer width="100%" height="100%">
                  <AreaChart data={monthlyEarnings}>
                    <defs>
                      <linearGradient id="colorEarnings" x1="0" y1="0" x2="0" y2="1">
                        <stop
                          offset="5%"
                          stopColor="hsl(var(--primary))"
                          stopOpacity={0.3}
                        />
                        <stop
                          offset="95%"
                          stopColor="hsl(var(--primary))"
                          stopOpacity={0}
                        />
                      </linearGradient>
                    </defs>
                    <CartesianGrid strokeDasharray="3 3" className="stroke-muted" />
                    <XAxis
                      dataKey="month"
                      tick={{ fontSize: 12 }}
                      className="text-muted-foreground"
                    />
                    <YAxis
                      tickFormatter={(value) => `${value / 1000}k`}
                      tick={{ fontSize: 12 }}
                      className="text-muted-foreground"
                    />
                    <Tooltip
                      contentStyle={{
                        backgroundColor: "hsl(var(--card))",
                        border: "1px solid hsl(var(--border))",
                        borderRadius: "8px",
                      }}
                      formatter={(value: number) => [
                        formatCurrency(value),
                        "Earnings",
                      ]}
                    />
                    <Area
                      type="monotone"
                      dataKey="earnings"
                      stroke="hsl(var(--primary))"
                      fillOpacity={1}
                      fill="url(#colorEarnings)"
                      strokeWidth={2}
                    />
                  </AreaChart>
                </ResponsiveContainer>
              </div>
            </CardContent>
          </Card>

          {/* Weekly Breakdown */}
          <Card>
            <CardHeader>
              <CardTitle>This Week&apos;s Breakdown</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="h-[300px]">
                <ResponsiveContainer width="100%" height="100%">
                  <BarChart data={weeklyEarnings}>
                    <CartesianGrid strokeDasharray="3 3" className="stroke-muted" />
                    <XAxis
                      dataKey="day"
                      tick={{ fontSize: 12 }}
                      className="text-muted-foreground"
                    />
                    <YAxis
                      tickFormatter={(value) => `${value / 1000}k`}
                      tick={{ fontSize: 12 }}
                      className="text-muted-foreground"
                    />
                    <Tooltip
                      contentStyle={{
                        backgroundColor: "hsl(var(--card))",
                        border: "1px solid hsl(var(--border))",
                        borderRadius: "8px",
                      }}
                      formatter={(value: number) => [
                        formatCurrency(value),
                        "Earnings",
                      ]}
                    />
                    <Bar
                      dataKey="earnings"
                      fill="hsl(var(--secondary))"
                      radius={[4, 4, 0, 0]}
                    />
                  </BarChart>
                </ResponsiveContainer>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Recent Transactions */}
        <Card>
          <CardHeader>
            <CardTitle>Recent Transactions</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {doctorAppointments.map((appointment) => {
                const patient = getPatientById(appointment.patientId);
                return (
                  <div
                    key={appointment.id}
                    className="flex items-center justify-between rounded-lg border p-4"
                  >
                    <div className="flex items-center gap-4">
                      <div
                        className={`rounded-full p-2 ${
                          appointment.paymentStatus === "paid"
                            ? "bg-success/10 text-success"
                            : "bg-warning/10 text-warning"
                        }`}
                      >
                        {appointment.paymentStatus === "paid" ? (
                          <ArrowUpRight className="h-4 w-4" />
                        ) : (
                          <ArrowDownRight className="h-4 w-4" />
                        )}
                      </div>
                      <div>
                        <p className="font-medium">{patient?.name}</p>
                        <p className="text-sm text-muted-foreground">
                          {formatDate(appointment.date)}
                        </p>
                      </div>
                    </div>
                    <div className="text-right">
                      <p className="font-semibold">
                        {formatCurrency(currentDoctor.consultationFee)}
                      </p>
                      <Badge
                        variant={
                          appointment.paymentStatus === "paid"
                            ? "default"
                            : "secondary"
                        }
                        className={
                          appointment.paymentStatus === "paid"
                            ? "bg-success/10 text-success border-success/20"
                            : ""
                        }
                      >
                        {appointment.paymentStatus === "paid"
                          ? "Paid"
                          : "Pending"}
                      </Badge>
                    </div>
                  </div>
                );
              })}
            </div>
          </CardContent>
        </Card>
      </div>
    </>
  );
}
