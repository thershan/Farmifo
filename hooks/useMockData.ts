
import { useState, useCallback, useEffect } from 'react';
import type { Farmer, MilkLog, Transaction } from '../types';
import { calculateRate } from '../constants';

const initialFarmers: Farmer[] = [
  { id: 'F001', name: 'Ramesh Patel', village: 'Anandpur' },
  { id: 'F002', name: 'Sita Devi', village: 'Govindgarh' },
  { id: 'F003', name: 'Manoj Kumar', village: 'Ramnagar' },
  { id: 'F004', name: 'Geeta Singh', village: 'Anandpur' },
  { id: 'F005', name: 'Vijay Sharma', village: 'Krishnapuri' },
  { id: 'F006', name: 'Sunita Joshi', village: 'Govindgarh' },
];

const generateInitialData = () => {
  const logs: MilkLog[] = [];
  const transactions: Transaction[] = [];

  initialFarmers.forEach(farmer => {
    for (let i = 0; i < 15; i++) {
      const date = new Date();
      date.setDate(date.getDate() - i);
      const quantity = Math.floor(Math.random() * 15) + 5; // 5 to 20 liters
      const fat = parseFloat((Math.random() * 2.5 + 3.0).toFixed(1)); // 3.0 to 5.5 % fat
      const rate = calculateRate(fat);
      const payment = quantity * rate;
      
      const logId = `L${Date.now()}${i}${farmer.id}`;
      const log: MilkLog = {
        id: logId,
        farmerId: farmer.id,
        date: date,
        quantityLiters: quantity,
        fatPercentage: fat,
        ratePerLiter: rate,
        totalPayment: payment,
      };
      logs.push(log);
      
      const transaction: Transaction = {
          id: `T${Date.now()}${i}${farmer.id}`,
          farmerId: farmer.id,
          date: date,
          type: 'credit',
          amount: payment,
          description: `Milk sale - ${quantity}L @ ${fat.toFixed(1)}% fat`,
      }
      transactions.push(transaction)
    }
    // Add some random advances
    if (Math.random() > 0.5) {
        transactions.push({
            id: `T_ADV_${farmer.id}`,
            farmerId: farmer.id,
            date: new Date(Date.now() - 5 * 24 * 60 * 60 * 1000),
            type: 'debit',
            amount: Math.floor(Math.random() * 1000) + 500,
            description: 'Advance Paid',
        })
    }
  });

  return { logs, transactions };
};

export const useMockData = () => {
  const [farmers] = useState<Farmer[]>(initialFarmers);
  const [milkLogs, setMilkLogs] = useState<MilkLog[]>([]);
  const [transactions, setTransactions] = useState<Transaction[]>([]);

  useEffect(() => {
    const { logs, transactions } = generateInitialData();
    setMilkLogs(logs);
    setTransactions(transactions);
  }, []);


  const addMilkLog = useCallback((logData: Omit<MilkLog, 'id'|'date'|'totalPayment'|'ratePerLiter'>) => {
    const rate = calculateRate(logData.fatPercentage);
    const payment = logData.quantityLiters * rate;

    const newLog: MilkLog = {
      ...logData,
      id: `L${Date.now()}`,
      date: new Date(),
      ratePerLiter: rate,
      totalPayment: payment,
    };
    
    const newTransaction: Transaction = {
        id: `T${Date.now()}`,
        farmerId: logData.farmerId,
        date: new Date(),
        type: 'credit',
        amount: payment,
        description: `Milk sale - ${logData.quantityLiters}L @ ${logData.fatPercentage.toFixed(1)}% fat`
    }

    setMilkLogs(prev => [newLog, ...prev]);
    setTransactions(prev => [newTransaction, ...prev])
  }, []);

  const addTransaction = useCallback((transactionData: Omit<Transaction, 'id'|'date'>) => {
    const newTransaction: Transaction = {
      ...transactionData,
      id: `T${Date.now()}`,
      date: new Date(),
    };
    setTransactions(prev => [newTransaction, ...prev]);
  }, []);
  
  return { farmers, milkLogs, transactions, addMilkLog, addTransaction };
};
