
'use client';

import { useState, useEffect } from 'react';
import { Slider } from '@/components/ui/slider';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';

export default function FinancingCalculator() {
  const [loanAmount, setLoanAmount] = useState(20000000);
  const [term, setTerm] = useState(12);
  const [interestRate, setInterestRate] = useState(5.5);
  const [monthlyPayment, setMonthlyPayment] = useState(0);

  useEffect(() => {
    const calculatePayment = () => {
      if (loanAmount <= 0) {
        setMonthlyPayment(0);
        return;
      }
      const monthlyRate = interestRate / 100 / 12;
      const numberOfPayments = term;

      if (monthlyRate === 0) {
        setMonthlyPayment(loanAmount / numberOfPayments);
        return;
      }
      
      const payment =
        (loanAmount * monthlyRate * Math.pow(1 + monthlyRate, numberOfPayments)) /
        (Math.pow(1 + monthlyRate, numberOfPayments) - 1);

      setMonthlyPayment(payment);
    };

    calculatePayment();
  }, [loanAmount, term, interestRate]);

  const formatCurrency = (value: number) => {
    return new Intl.NumberFormat('vi-VN', {
      style: 'currency',
      currency: 'VND',
      maximumFractionDigits: 0,
    }).format(value);
  };

  return (
    <div className="space-y-8">
      <div className="space-y-4">
        <div className="flex justify-between items-center">
          <Label htmlFor="price">Số tiền vay</Label>
          <span className="font-semibold">{formatCurrency(loanAmount)}</span>
        </div>
        <Slider
          id="price"
          value={[loanAmount]}
          onValueChange={(value) => setLoanAmount(value[0])}
          max={100000000}
          min={5000000}
          step={1000000}
        />
      </div>
      <div className="space-y-4">
        <div className="flex justify-between items-center">
          <Label htmlFor="term">Kỳ hạn vay (tháng)</Label>
          <span className="font-semibold">{term} tháng</span>
        </div>
        <Slider
          id="term"
          value={[term]}
          onValueChange={(value) => setTerm(value[0])}
          max={36}
          min={6}
          step={3}
        />
      </div>
      <div className="space-y-4">
        <div className="flex justify-between items-center">
          <Label htmlFor="interestRate">Lãi suất (%/năm)</Label>
          <span className="font-semibold">{interestRate.toFixed(1)}%</span>
        </div>
        <Slider
          id="interestRate"
          value={[interestRate]}
          onValueChange={(value) => setInterestRate(value[0])}
          max={15}
          min={0}
          step={0.1}
        />
      </div>
      <div className="mt-8 pt-6 border-t">
        <div className="flex justify-between items-center">
          <h3 className="text-lg font-semibold">Ước tính hàng tháng</h3>
          <p className="text-3xl font-bold text-primary">
            {formatCurrency(monthlyPayment)}
          </p>
        </div>
      </div>
    </div>
  );
}
