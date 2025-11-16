"use client";

import { useEffect, useState } from "react";
import BarSpinner from "@/components/BarSpinner";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";

import LineChartCard from "@/components/analytics/LineChartCard";
import PriorityChartCard from "@/components/analytics/PriorityChartCard";
import CategoryChartCard from "@/components/analytics/CategoryChartCard";

export default function AnalyticsPage() {
  const [data, setData] = useState(null);
  const [days, setDays] = useState(7);

  useEffect(() => {
    const fetchAnalytics = async () => {
      const response = await fetch("/api/analytics", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ days }),
      });

      const result = await response.json();
      setData(result);
    };

    fetchAnalytics();
  }, [days]);

  if (!data) return <BarSpinner />;

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <h1 className="text-2xl font-bold">Analytics</h1>

        <Select
          defaultValue="7"
          onValueChange={(v) => setDays(parseInt(v))}
        >
          <SelectTrigger className="w-[180px]">
            <SelectValue />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="7">Last 7 Days</SelectItem>
            <SelectItem value="30">Last 30 Days</SelectItem>
            <SelectItem value="90">Last 90 Days</SelectItem>
          </SelectContent>
        </Select>
      </div>

      <LineChartCard data={data.line} />
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <PriorityChartCard data={data.priority} />
        <CategoryChartCard data={data.category} />
      </div>
    </div>
  );
}
