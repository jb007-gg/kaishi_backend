'use client';

import { useState, useEffect } from 'react';
import { Slider } from '@/components/ui/slider';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';

export default function FinancingCalculator() {
  const [price, setPrice] = useState(75900);
  const [downPayment, setDownPayment] = useState(10000);
  const [term, setTerm] = useState(5);
  const [interestRate, setInterestRate] = useState(5.5);
  const [monthlyPayment, setMonthlyPayment] = useState(0);

  useEffect(() => {
    const calculatePayment = () => {
      const loanAmount = price - downPayment;
      if (loanAmount <= 0) {
        setMonthlyPayment(0);
        return;
      }
      const monthlyRate = interestRate / 100 / 12;
      const numberOfPayments = term * 12;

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
  }, [price, downPayment, term, interestRate]);

  const formatCurrency = (value: number) => {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD',
      maximumFractionDigits: 0,
    }).format(value);
  };

  return (
    <div className="space-y-8">
      <div className="space-y-4">
        <div className="flex justify-between items-center">
          <Label htmlFor="price">Vehicle Price</Label>
          <span className="font-semibold">{formatCurrency(price)}</span>
        </div>
        <Slider
          id="price"
          value={[price]}
          onValueChange={(value) => setPrice(value[0])}
          max={150000}
          min={40000}
          step={100}
        />
      </div>
      <div className="space-y-4">
        <div className="flex justify-between items-center">
          <Label htmlFor="downPayment">Down Payment</Label>
          <span className="font-semibold">{formatCurrency(downPayment)}</span>
        </div>
        <Slider
          id="downPayment"
          value={[downPayment]}
          onValueChange={(value) => setDownPayment(value[0])}
          max={price * 0.5}
          min={0}
          step={100}
        />
      </div>
      <div className="space-y-4">
        <div className="flex justify-between items-center">
          <Label htmlFor="term">Loan Term</Label>
          <span className="font-semibold">{term} years</span>
        </div>
        <Slider
          id="term"
          value={[term]}
          onValueChange={(value) => setTerm(value[0])}
          max={7}
          min={2}
          step={1}
        />
      </div>
      <div className="space-y-4">
        <div className="flex justify-between items-center">
          <Label htmlFor="interestRate">Interest Rate (APR)</Label>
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
          <h3 className="text-lg font-semibold">Estimated Monthly Payment</h3>
          <p className="text-3xl font-bold text-primary">
            {formatCurrency(monthlyPayment)}
          </p>
        </div>
      </div>
    </div>
  );
}
