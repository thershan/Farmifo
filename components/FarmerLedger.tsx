
import React, { useMemo, useState } from 'react';
import type { Farmer, MilkLog, Transaction } from '../types';

interface FarmerLedgerProps {
  farmer: Farmer;
  milkLogs: MilkLog[];
  transactions: Transaction[];
  onAddAdvance: (farmerId: string, amount: number) => void;
}

export default function FarmerLedger({ farmer, milkLogs, transactions, onAddAdvance }: FarmerLedgerProps) {
  const [advanceAmount, setAdvanceAmount] = useState<string>('');

  const { totalCredit, totalDebit, balance } = useMemo(() => {
    const totalCredit = transactions
      .filter(t => t.type === 'credit')
      .reduce((sum, t) => sum + t.amount, 0);
    const totalDebit = transactions
      .filter(t => t.type === 'debit')
      .reduce((sum, t) => sum + t.amount, 0);
    const balance = totalCredit - totalDebit;
    return { totalCredit, totalDebit, balance };
  }, [transactions]);
  
  const sortedTransactions = useMemo(() => {
      return [...transactions].sort((a,b) => b.date.getTime() - a.date.getTime()).slice(0, 5);
  }, [transactions])

  const handleAdvanceSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const amount = parseFloat(advanceAmount);
    if (!isNaN(amount) && amount > 0) {
      onAddAdvance(farmer.id, amount);
      setAdvanceAmount('');
    }
  };

  return (
    <div className="space-y-6">
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 text-center">
        <div className="bg-green-100 p-4 rounded-lg">
            <p className="text-sm font-medium text-green-800">Total Payments (Credit)</p>
            <p className="text-xl font-bold text-green-900">₹{totalCredit.toFixed(2)}</p>
        </div>
        <div className="bg-red-100 p-4 rounded-lg">
            <p className="text-sm font-medium text-red-800">Total Advances (Debit)</p>
            <p className="text-xl font-bold text-red-900">₹{totalDebit.toFixed(2)}</p>
        </div>
        <div className={`p-4 rounded-lg ${balance >= 0 ? 'bg-blue-100' : 'bg-yellow-100'}`}>
            <p className={`text-sm font-medium ${balance >= 0 ? 'text-blue-800' : 'text-yellow-800'}`}>Current Balance</p>
            <p className={`text-xl font-bold ${balance >= 0 ? 'text-blue-900' : 'text-yellow-900'}`}>₹{balance.toFixed(2)}</p>
        </div>
      </div>
      
      <div className="space-y-4">
        <div>
          <h3 className="text-lg font-semibold text-gray-700 mb-2">Add Advance (Debit)</h3>
          <form onSubmit={handleAdvanceSubmit} className="flex items-center space-x-2">
            <input
              type="number"
              value={advanceAmount}
              onChange={(e) => setAdvanceAmount(e.target.value)}
              placeholder="Enter amount"
              className="flex-grow p-2 border border-gray-300 rounded-md shadow-sm focus:ring-indigo-500 focus:border-indigo-500"
              min="0"
            />
            <button type="submit" className="px-4 py-2 bg-indigo-600 text-white rounded-md hover:bg-indigo-700">
              Submit
            </button>
          </form>
        </div>

        <div>
            <h3 className="text-lg font-semibold text-gray-700 mb-2">Recent Transactions</h3>
            <div className="overflow-x-auto">
                 <table className="min-w-full divide-y divide-gray-200">
                    <thead className="bg-gray-50">
                        <tr>
                            <th scope="col" className="px-4 py-2 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Date</th>
                            <th scope="col" className="px-4 py-2 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Description</th>
                            <th scope="col" className="px-4 py-2 text-right text-xs font-medium text-gray-500 uppercase tracking-wider">Amount</th>
                        </tr>
                    </thead>
                    <tbody className="bg-white divide-y divide-gray-200">
                        {sortedTransactions.map(t => (
                            <tr key={t.id}>
                                <td className="px-4 py-2 whitespace-nowrap text-sm text-gray-500">{new Date(t.date).toLocaleDateString()}</td>
                                <td className="px-4 py-2 whitespace-nowrap text-sm text-gray-500">{t.description}</td>
                                <td className={`px-4 py-2 whitespace-nowrap text-sm text-right font-medium ${t.type === 'credit' ? 'text-green-600' : 'text-red-600'}`}>
                                    {t.type === 'credit' ? '+' : '-'}₹{t.amount.toFixed(2)}
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>
        </div>
      </div>
    </div>
  );
}
