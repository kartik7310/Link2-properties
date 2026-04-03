"use client";

import { useState, useEffect } from "react";
import { api } from "@/lib/api";

export interface DashboardSummary {
  totalUsers: number;
  totalBuilders: number;
  totalSellers: number;
  totalBuyers: number;
  totalBrokers: number;
  totalProperties: number;
}

export interface ListingTypeItem {
  type: string;
  count: number;
}

export interface BhkItem {
  bhk: string;
  count: number;
}

export interface DashboardData {
  summary: DashboardSummary;
  listingTypeAnalytics: ListingTypeItem[];
  bhkAnalytics: BhkItem[];
}

export function useDashboardData() {
  const [data, setData] = useState<DashboardData | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const fetchData = async () => {
      try {
        setIsLoading(true);
        const res = await api("/admin/dashboard-summary");
        setData(res.data);
        setError(null);
      } catch (err: any) {
        setError(err.message || "Failed to load dashboard data");
      } finally {
        setIsLoading(false);
      }
    };

    fetchData();
  }, []);

  return { data, isLoading, error };
}
