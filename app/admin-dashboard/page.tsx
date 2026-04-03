"use client";

import {
  Users,
  Building,
  BarChart3,
  Loader2,
  AlertCircle,
  Home,
  UserCheck,
  Briefcase,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import Sidebar from "./_components/Sidebar";
import DashboardSummaryCard from "./_components/DashboardSummaryCard";
import PropertyTypeChart from "./_components/PropertyTypeChart";
import { useDashboardData } from "./_components/useDashboardData";

export default function AdminDashboard() {
  const { data, isLoading, error } = useDashboardData();

  return (
    <div className="min-h-screen bg-background">
      <div className="flex h-screen overflow-hidden">
        <Sidebar />

        <main className="flex-1 overflow-y-auto p-4 sm:p-6 md:p-8 bg-muted/10">
          <div className="max-w-6xl mx-auto space-y-6 sm:space-y-8 animate-slideUp">
            {/* Header */}
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pt-10 md:pt-0">
              <div>
                <h1 className="text-2xl sm:text-3xl font-bold tracking-tight text-foreground">
                  Admin Overview
                </h1>
                <p className="text-muted-foreground text-base sm:text-lg">
                  Manage users, audit properties and monitor system health.
                </p>
              </div>
              <div className="flex items-center gap-3">
                <Button variant="outline" className="text-sm">
                  Export Reports
                </Button>
                <Button className="bg-primary text-primary-foreground text-sm">
                  System Health: OK
                </Button>
              </div>
            </div>

            {/* Error State */}
            {error && (
              <div className="bg-destructive/10 border border-destructive/30 rounded-xl p-4 flex items-center gap-3 text-destructive">
                <AlertCircle size={20} />
                <p className="text-sm font-medium">{error}</p>
              </div>
            )}

            {/* Loading State */}
            {isLoading && (
              <div className="flex items-center justify-center py-20">
                <Loader2 className="w-8 h-8 animate-spin text-primary" />
              </div>
            )}

            {/* Dashboard Content */}
            {!isLoading && data && (
              <>
                {/* Summary Cards — 3 per row max */}
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
                  <DashboardSummaryCard
                    label="Total Users"
                    value={data.summary.totalUsers}
                    iconBg="rgba(99,102,241,0.12)"
                    icon={<Users size={22} className="text-indigo-500" />}
                  />
                  <DashboardSummaryCard
                    label="Total Builders"
                    value={data.summary.totalBuilders}
                    iconBg="rgba(245,158,11,0.12)"
                    icon={<Building size={22} className="text-amber-500" />}
                  />
                  <DashboardSummaryCard
                    label="Total Sellers"
                    value={data.summary.totalSellers}
                    iconBg="rgba(16,185,129,0.12)"
                    icon={<UserCheck size={22} className="text-emerald-500" />}
                  />
                  <DashboardSummaryCard
                    label="Total Buyers"
                    value={data.summary.totalBuyers}
                    iconBg="rgba(59,130,246,0.12)"
                    icon={<Home size={22} className="text-blue-500" />}
                  />
                  <DashboardSummaryCard
                    label="Total Brokers"
                    value={data.summary.totalBrokers}
                    iconBg="rgba(249,115,22,0.12)"
                    icon={<Briefcase size={22} className="text-orange-500" />}
                  />
                  <DashboardSummaryCard
                    label="Total Properties"
                    value={data.summary.totalProperties}
                    iconBg="rgba(139,92,246,0.12)"
                    icon={<BarChart3 size={22} className="text-violet-500" />}
                  />
                </div>

                {/* Property Type Analytics Chart */}
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                  <PropertyTypeChart
                    listingTypeAnalytics={data.listingTypeAnalytics}
                    bhkAnalytics={data.bhkAnalytics}
                  />
                </div>
              </>
            )}
          </div>
        </main>
      </div>
    </div>
  );
}
