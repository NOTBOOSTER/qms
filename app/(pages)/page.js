"use client";

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { ChartAreaIcon } from "lucide-react";
import { useEffect, useState } from "react";
import BarSpinner from "@/components/BarSpinner";
import ActivityFeed from "@/components/dashboard/ActivityFeed";
import ChannelPieChart from "@/components/dashboard/ChannelPieChart";
import MessagesBarChart from "@/components/dashboard/MessagesBarChart";
import AddMockMessage from "@/components/dashboard/AddMockMessage";

export default function DashboardPage() {
  const [dashboardData, setDashboardData] = useState([]);

  const fetchData = async () => {
    try {
      const response = await fetch('/api/dashboard');
      const data = await response.json();
      console.log(data);
      setDashboardData(data);
    } catch (error) {
      console.error('Error fetching dashboard data:', error);
    }
  };

  useEffect (() => {
    function fetchNow () {
      fetchData();
    }
    fetchNow();
  }, []);

  if (dashboardData.length === 0) return <BarSpinner />;

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <h1 className="text-2xl font-bold">Dashboard</h1>
        <div className="flex gap-2">
          <AddMockMessage onSuccess={fetchData} />
          <Button className="bg-blue-600" onClick={() => fetchData()}>
            Refresh
          </Button>
        </div>
      </div>
      
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between">
            <CardTitle className="text-gray-500">Total Messages</CardTitle>
            <ChartAreaIcon color="gray" size={16} />
          </CardHeader>
          <CardContent className="text-3xl font-bold">
            {dashboardData.total.totalMessages}
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between">
            <CardTitle className="text-gray-500">Urgent Messages</CardTitle>
            <ChartAreaIcon color="gray" size={16} />
          </CardHeader>
          <CardContent className="text-3xl font-bold">
            {dashboardData.total.totalUrgentMessages}
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between">
            <CardTitle className="text-gray-500">Resolved Messages</CardTitle>
            <ChartAreaIcon color="gray" size={16} />
          </CardHeader>
          <CardContent className="text-3xl font-bold">
            {dashboardData.total.totalResolvedMessages}
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between">
            <CardTitle className="text-gray-500">Unresolved Messages</CardTitle>
            <ChartAreaIcon color="gray" size={16} />
          </CardHeader>
          <CardContent className="text-3xl font-bold">
            {dashboardData.total.totalUnresolvedMessages}
          </CardContent>
        </Card>
      </div>
      
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <MessagesBarChart data={dashboardData.messagesByDays} />
        <ChannelPieChart data={dashboardData.inChannels} />
      </div>
      
      <ActivityFeed activities={dashboardData.History} limit={10} />
    </div>
  );
}