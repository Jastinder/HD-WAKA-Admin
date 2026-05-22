import React from "react";
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';

const revenueData = [
    { name: 'Mon', revenue: 32000 },
    { name: 'Tue', revenue: 38000 },
    { name: 'Wed', revenue: 42000 },
    { name: 'Thu', revenue: 41000 },
    { name: 'Fri', revenue: 48000 },
    { name: 'Sat', revenue: 45678 },
    { name: 'Sun', revenue: 38000 },
];

export default function RevenueChart() {
    return (
        <div className="shadow-stats bg-white rounded-4 p-6 border border-black/5">
            <h3 className="text-16 font-bold text-black mb-4">Revenue</h3>
            <ResponsiveContainer width="100%" height={300}>
                <BarChart data={revenueData}>
                    <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
                    <XAxis 
                        dataKey="name" 
                        tick={{ fontSize: 12, fill: '#666' }}
                        axisLine={{ stroke: '#e0e0e0' }}
                    />
                    <YAxis 
                        tick={{ fontSize: 12, fill: '#666' }}
                        axisLine={{ stroke: '#e0e0e0' }}
                        tickFormatter={(value) => `$${(value / 1000).toFixed(0)}k`}
                    />
                    <Tooltip cursor={false} 
                        contentStyle={{ 
                            backgroundColor: 'white', 
                            border: '1px solid #e0e0e0',
                            borderRadius: '8px'
                        }}
                        formatter={(value) => [`$${value.toLocaleString()}`, 'Revenue']}
                    />
                    <Bar 
                        dataKey="revenue" 
                        fill="#11939B" 
                        radius={[4, 4, 0, 0]}
                        barSize={24}
                    />
                </BarChart>
            </ResponsiveContainer>
        </div>
    );
}
