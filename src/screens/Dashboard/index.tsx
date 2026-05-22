import React, { useState } from "react";
import Select from "../../components/Select";
import RecentUsersChart from "../../components/RecentUsersChart";
import RevenueChart from "../../components/RevenueChart";
import StatsCard from "../../components/StatsCard";
import img1 from "@/assets/img/workout1.jpg";
import img2 from "@/assets/img/workout1.jpg";
export default function Dashboard({ title }: { title?: string }) {
    const [selectedPeriod, setSelectedPeriod] = useState("month");
    const periodOptions = [
        { value: "week", label: "Week" },
        { value: "month", label: "Month" },
        { value: "year", label: "Year" },
    ];

    return (
        <div>
            <div className="flex flex-wrap items-center justify-between mb-3">
                <h1 className="text-20 font-semibold text-black">Dashboard</h1>
                <Select
                    options={periodOptions}
                    value={selectedPeriod}
                    onChange={(e) => setSelectedPeriod(e.target.value)}
                    className="w-128 shadow-stats"
                />
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-3 mb-4">
                <StatsCard
                    title="Total Users"
                    value="2,543"
                    icon="tabler:users"
                    iconBgColor="bg-primary/10"
                    iconColor="text-primary"
                    trend="up"
                    trendValue="12% from last month"
                />
                <StatsCard
                    title="Total Drivers"
                    value="8,234"
                    icon="tabler:users"
                    iconBgColor="bg-green-50"
                    iconColor="text-green-600"
                    trend="up"
                    trendValue="23% from last month"
                />
                <StatsCard
                    title="Revenue"
                    value="$45,678"
                    icon="tabler:currency-dollar"
                    iconBgColor="bg-purple-50"
                    iconColor="text-purple-600"
                    trend="up"
                    trendValue="8% from last month"
                />
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                <RecentUsersChart />
                <RevenueChart />
            </div>
        </div>
    );
}
