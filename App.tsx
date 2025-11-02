
import React, { useState, useMemo } from 'react';
import { useMockData } from './hooks/useMockData';
import type { Farmer, MilkLog, Transaction } from './types';
import Header from './components/Header';
import Dashboard from './components/Dashboard';
import LogMilkForm from './components/LogMilkForm';
import FarmerLedger from './components/FarmerLedger';

export default function App() {
  const {
    farmers,
    milkLogs,
    transactions,
    addMilkLog,
    addTransaction,
  } = useMockData();

  const [selectedFarmerId, setSelectedFarmerId] = useState<string | null>(
    farmers.length > 0 ? farmers[0].id : null
  );

  const handleAddMilkLog = (log: Omit<MilkLog, 'id' | 'date' | 'totalPayment' | 'ratePerLiter'>) => {
    addMilkLog(log);
  };

  const handleAddAdvance = (farmerId: string, amount: number) => {
    if (amount <= 0) return;
    const transaction: Omit<Transaction, 'id' | 'date'> = {
      farmerId,
      type: 'debit',
      amount,
      description: 'Advance Paid',
    };
    addTransaction(transaction);
  };
  
  const selectedFarmer = useMemo(() => {
    return farmers.find((f) => f.id === selectedFarmerId) || null;
  }, [selectedFarmerId, farmers]);


  return (
    <div className="min-h-screen bg-gray-50 text-gray-800">
      <Header />
      <main className="container mx-auto p-4 sm:p-6 lg:p-8">
        <Dashboard farmers={farmers} milkLogs={milkLogs} />
        <div className="mt-8 grid grid-cols-1 lg:grid-cols-3 gap-8">
          <div className="lg:col-span-1 bg-white p-6 rounded-xl shadow-md">
            <h2 className="text-2xl font-bold text-gray-700 mb-4">Log Milk Entry</h2>
            <LogMilkForm farmers={farmers} onAddLog={handleAddMilkLog} />
          </div>
          <div className="lg:col-span-2 bg-white p-6 rounded-xl shadow-md">
            <h2 className="text-2xl font-bold text-gray-700 mb-4">Farmer Ledger</h2>
            <div className="mb-4">
              <label htmlFor="farmer-select" className="block text-sm font-medium text-gray-600 mb-1">
                Select Farmer
              </label>
              <select
                id="farmer-select"
                value={selectedFarmerId ?? ''}
                onChange={(e) => setSelectedFarmerId(e.target.value)}
                className="w-full p-2 border border-gray-300 rounded-md shadow-sm focus:ring-indigo-500 focus:border-indigo-500"
              >
                {farmers.map((farmer) => (
                  <option key={farmer.id} value={farmer.id}>
                    {farmer.name} - {farmer.village}
                  </option>
                ))}
              </select>
            </div>
            {selectedFarmer && (
              <FarmerLedger
                farmer={selectedFarmer}
                milkLogs={milkLogs.filter((l) => l.farmerId === selectedFarmer.id)}
                transactions={transactions.filter((t) => t.farmerId === selectedFarmer.id)}
                onAddAdvance={handleAddAdvance}
              />
            )}
          </div>
        </div>
      </main>
    </div>
  );
}
