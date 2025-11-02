
import React, { useState, useMemo, useEffect } from 'react';
import type { Farmer, MilkLog } from '../types';
import { calculateRate } from '../constants';

interface LogMilkFormProps {
  farmers: Farmer[];
  onAddLog: (log: Omit<MilkLog, 'id'|'date'|'totalPayment'|'ratePerLiter'>) => void;
}

export default function LogMilkForm({ farmers, onAddLog }: LogMilkFormProps) {
  const [farmerId, setFarmerId] = useState<string>(farmers[0]?.id || '');
  const [quantity, setQuantity] = useState<string>('');
  const [fat, setFat] = useState<string>('');
  
  useEffect(() => {
    if(!farmerId && farmers.length > 0) {
      setFarmerId(farmers[0].id)
    }
  }, [farmers, farmerId])

  const { rate, totalPayment } = useMemo(() => {
    const numQuantity = parseFloat(quantity);
    const numFat = parseFloat(fat);
    if (!isNaN(numQuantity) && !isNaN(numFat) && numQuantity > 0 && numFat > 0) {
      const calculatedRate = calculateRate(numFat);
      return {
        rate: calculatedRate.toFixed(2),
        totalPayment: (numQuantity * calculatedRate).toFixed(2),
      };
    }
    return { rate: '0.00', totalPayment: '0.00' };
  }, [quantity, fat]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const numQuantity = parseFloat(quantity);
    const numFat = parseFloat(fat);

    if (farmerId && !isNaN(numQuantity) && numQuantity > 0 && !isNaN(numFat) && numFat > 0) {
      onAddLog({
        farmerId,
        quantityLiters: numQuantity,
        fatPercentage: numFat,
      });
      setQuantity('');
      setFat('');
    }
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <div>
        <label htmlFor="farmer" className="block text-sm font-medium text-gray-700">
          Farmer
        </label>
        <select
          id="farmer"
          value={farmerId}
          onChange={(e) => setFarmerId(e.target.value)}
          className="mt-1 block w-full pl-3 pr-10 py-2 text-base border-gray-300 focus:outline-none focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm rounded-md"
        >
          {farmers.map((farmer) => (
            <option key={farmer.id} value={farmer.id}>
              {farmer.name}
            </option>
          ))}
        </select>
      </div>
      <div>
        <label htmlFor="quantity" className="block text-sm font-medium text-gray-700">
          Quantity (Liters)
        </label>
        <input
          type="number"
          id="quantity"
          value={quantity}
          onChange={(e) => setQuantity(e.target.value)}
          step="0.1"
          min="0"
          className="mt-1 block w-full pl-3 pr-10 py-2 text-base border-gray-300 focus:outline-none focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm rounded-md"
          placeholder="e.g., 10.5"
          required
        />
      </div>
      <div>
        <label htmlFor="fat" className="block text-sm font-medium text-gray-700">
          Fat Percentage (%)
        </label>
        <input
          type="number"
          id="fat"
          value={fat}
          onChange={(e) => setFat(e.target.value)}
          step="0.1"
          min="0"
          className="mt-1 block w-full pl-3 pr-10 py-2 text-base border-gray-300 focus:outline-none focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm rounded-md"
          placeholder="e.g., 4.2"
          required
        />
      </div>
      <div className="bg-gray-50 p-4 rounded-lg space-y-2">
        <div className="flex justify-between text-sm">
            <span className="font-medium text-gray-600">Calculated Rate:</span>
            <span className="font-bold text-gray-800">₹{rate} / liter</span>
        </div>
        <div className="flex justify-between text-lg">
            <span className="font-medium text-gray-600">Total Payment:</span>
            <span className="font-bold text-indigo-600">₹{totalPayment}</span>
        </div>
      </div>
      <button
        type="submit"
        className="w-full flex justify-center py-2 px-4 border border-transparent rounded-md shadow-sm text-sm font-medium text-white bg-indigo-600 hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500"
      >
        Add Log
      </button>
    </form>
  );
}
