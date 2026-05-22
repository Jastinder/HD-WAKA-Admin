import React from "react";
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';

const recentUsersData = [
    { name: 'Mon', users: 1200 },
    { name: 'Tue', users: 1800 },
    { name: 'Wed', users: 2100 },
    { name: 'Thu', users: 2400 },
    { name: 'Fri', users: 2200 },
    { name: 'Sat', users: 2543 },
    { name: 'Sun', users: 1943 },
];

export default function RecentUsersChart() {
    return (
        <div className="shadow-stats bg-white rounded-4 p-6 border border-black/5">
            <h3 className="text-16 font-bold text-black mb-4">Recent Users</h3>
            <ResponsiveContainer width="100%" height={300}>
                <LineChart data={recentUsersData}>
                    <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
                    <XAxis 
                        dataKey="name" 
                        tick={{ fontSize: 12, fill: '#666' }}
                        axisLine={{ stroke: '#e0e0e0' }}
                    />
                    <YAxis 
                        tick={{ fontSize: 12, fill: '#666' }}
                        axisLine={{ stroke: '#e0e0e0' }}
                    />
                    <Tooltip 
                        contentStyle={{ 
                            backgroundColor: 'white', 
                            border: '1px solid #e0e0e0',
                            borderRadius: '8px'
                        }}
                    />
                    <Line 
                        type="monotone" 
                        dataKey="users" 
                        stroke="#3b82f6" 
                        strokeWidth={2}
                        dot={{ fill: '#3b82f6', r: 4 }}
                        activeDot={{ r: 6 }}
                    />
                </LineChart>
            </ResponsiveContainer>
        </div>
    );
}
