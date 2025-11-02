
import React, { useMemo } from 'react';
import type { Farmer, MilkLog } from '../types';
import Card from './Card';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer, LineChart, Line } from 'recharts';

interface DashboardProps {
  farmers: Farmer[];
  milkLogs: MilkLog[];
}

const ChartCard: React.FC<{ title: string, children: React.ReactNode }> = ({ title, children }) => (
  <div className="bg-white p-6 rounded-xl shadow-md h-96">
    <h3 className="text-xl font-bold text-gray-700 mb-4">{title}</h3>
    {children}
  </div>
);

export default function Dashboard({ farmers, milkLogs }: DashboardProps) {
  const topSuppliers = useMemo(() => {
    const supplierData: { [key: string]: number } = {};
    milkLogs.forEach(log => {
      supplierData[log.farmerId] = (supplierData[log.farmerId] || 0) + log.quantityLiters;
    });

    return Object.entries(supplierData)
      .sort(([, a], [, b]) => b - a)
      .slice(0, 5)
      .map(([farmerId, totalMilk]) => ({
        name: farmers.find(f => f.id === farmerId)?.name || 'Unknown',
        'Total Milk (L)': parseFloat(totalMilk.toFixed(1)),
      }));
  }, [milkLogs, farmers]);

  const weeklyTrends = useMemo(() => {
    const trends: { [key: string]: number } = {};
    const today = new Date();
    today.setHours(0, 0, 0, 0);

    for (let i = 6; i >= 0; i--) {
      const date = new Date(today);
      date.setDate(today.getDate() - i);
      const dateString = date.toLocaleDateString('en-US', { weekday: 'short', day: 'numeric' });
      trends[dateString] = 0;
    }

    milkLogs.forEach(log => {
      const logDate = new Date(log.date);
      logDate.setHours(0, 0, 0, 0);
      
      const diffDays = Math.ceil((today.getTime() - logDate.getTime()) / (1000 * 60 * 60 * 24));

      if (diffDays >= 0 && diffDays < 7) {
        const dateString = logDate.toLocaleDateString('en-US', { weekday: 'short', day: 'numeric' });
        trends[dateString] = (trends[dateString] || 0) + log.quantityLiters;
      }
    });

    return Object.entries(trends).map(([date, totalMilk]) => ({
      date,
      'Milk Intake (L)': parseFloat(totalMilk.toFixed(1)),
    }));
  }, [milkLogs]);
  
  const totalMilkToday = useMemo(() => {
      const today = new Date().toDateString();
      return milkLogs
        .filter(log => new Date(log.date).toDateString() === today)
        .reduce((sum, log) => sum + log.quantityLiters, 0)
        .toFixed(1);
  }, [milkLogs]);

  return (
    <div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-8">
            <Card title="Total Farmers" value={farmers.length} icon={<UsersIcon />} />
            <Card title="Milk Collected Today" value={`${totalMilkToday} L`} icon={<BeakerIcon />} />
            <Card title="Total Logs" value={milkLogs.length} icon={<DocumentTextIcon />} />
        </div>
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        <ChartCard title="Top 5 Milk Suppliers">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={topSuppliers} margin={{ top: 5, right: 20, left: -10, bottom: 5 }}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="name" />
              <YAxis />
              <Tooltip />
              <Legend />
              <Bar dataKey="Total Milk (L)" fill="#4f46e5" />
            </BarChart>
          </ResponsiveContainer>
        </ChartCard>
        <ChartCard title="Weekly Milk Intake Trend">
          <ResponsiveContainer width="100%" height="100%">
            <LineChart data={weeklyTrends} margin={{ top: 5, right: 20, left: -10, bottom: 5 }}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="date" />
                <YAxis />
                <Tooltip />
                <Legend />
                <Line type="monotone" dataKey="Milk Intake (L)" stroke="#4f46e5" strokeWidth={2} activeDot={{ r: 8 }} />
            </LineChart>
          </ResponsiveContainer>
        </ChartCard>
      </div>
    </div>
  );
}


// SVG Icons
const UsersIcon = () => (
    <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4.354a4 4 0 110 5.292M15 21H3v-1a6 6 0 0112 0v1zm0 0h6v-1a6 6 0 00-9-5.197M15 21a6 6 0 00-9-5.197m0 0A5.975 5.975 0 0112 13a5.975 5.975 0 016-5.197M15 21a9 9 0 00-9-9" />
    </svg>
);
const BeakerIcon = () => (
    <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19.428 15.428a2 2 0 00-1.022-.547l-2.387-.477a6 6 0 00-3.86.517l-.318.158a6 6 0 01-3.86.517L6.05 15.21a2 2 0 00-1.806.547a2 2 0 00-.547 1.806l.477 2.387a6 6 0 00.517 3.86l.158.318a6 6 0 00.517 3.86l2.387.477a2 2 0 001.806-.547a2 2 0 00.547-1.806l-.477-2.387a6 6 0 00-.517-3.86l-.158-.318a6 6 0 00-.517-3.86l-2.387-.477a2 2 0 00-1.022.547m14.456 0a2 2 0 011.022-.547l2.387-.477a6 6 0 013.86.517l.318.158a6 6 0 003.86.517l2.387-.477a2 2 0 011.806.547a2 2 0 01.547 1.806l-.477 2.387a6 6 0 01-.517 3.86l-.158.318a6 6 0 01-.517 3.86l-2.387.477a2 2 0 01-1.806-.547a2 2 0 01-.547-1.806l.477-2.387a6 6 0 01.517-3.86l.158-.318a6 6 0 01.517-3.86l2.387-.477a2 2 0 011.022.547m-14.456 0l-2.387.477a6 6 0 00-3.86.517l-.318.158a6 6 0 01-3.86.517L2.05 15.21a2 2 0 00-1.806.547a2 2 0 00-.547 1.806l.477 2.387a6 6 0 00.517 3.86l.158.318a6 6 0 00.517 3.86l2.387.477a2 2 0 001.806-.547a2 2 0 00.547-1.806l-.477-2.387a6 6 0 00-.517-3.86l-.158-.318a6 6 0 00-.517-3.86z" />
    </svg>
);
const DocumentTextIcon = () => (
    <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
    </svg>
);
