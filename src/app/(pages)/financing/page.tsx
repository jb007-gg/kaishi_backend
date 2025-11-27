import FinancingCalculator from '@/components/financing/FinancingCalculator';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { CheckCircle } from 'lucide-react';

export default function FinancingPage() {
  return (
    <div className="container mx-auto max-w-7xl px-4 py-12">
      <div className="text-center mb-12">
        <h1 className="text-4xl md:text-5xl font-headline font-bold">
          Financing Your Electron
        </h1>
        <p className="mt-4 text-lg text-muted-foreground max-w-3xl mx-auto">
          We offer flexible and competitive financing options to help you get behind
          the wheel of your new electric vehicle. Explore your options and find a
          plan that works for you.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-5 gap-8 lg:gap-12">
        <div className="lg:col-span-3">
          <Card className="shadow-lg">
            <CardHeader>
              <CardTitle>Payment Calculator</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-muted-foreground mb-6">
                Use our calculator to estimate your monthly payment. This is an
                estimate only and does not include taxes or fees.
              </p>
              <FinancingCalculator />
            </CardContent>
          </Card>
        </div>
        <div className="lg:col-span-2 space-y-8">
          <h2 className="text-2xl font-bold font-headline lg:hidden">
            Why Finance with Us?
          </h2>
          <ul className="space-y-6">
            <li className="flex items-start gap-4">
              <CheckCircle className="h-6 w-6 text-primary mt-1 flex-shrink-0" />
              <div>
                <h3 className="font-semibold">Competitive Rates</h3>
                <p className="text-muted-foreground text-sm">
                  We work with a network of trusted lenders to secure the best
                  possible rates for your loan.
                </p>
              </div>
            </li>
            <li className="flex items-start gap-4">
              <CheckCircle className="h-6 w-6 text-primary mt-1 flex-shrink-0" />
              <div>
                <h3 className="font-semibold">Simple Application</h3>
                <p className="text-muted-foreground text-sm">
                  Our online application is fast, easy, and secure. Get a decision
                  in minutes.
                </p>
              </div>
            </li>
            <li className="flex items-start gap-4">
              <CheckCircle className="h-6 w-6 text-primary mt-1 flex-shrink-0" />
              <div>
                <h3 className="font-semibold">Flexible Terms</h3>
                <p className="text-muted-foreground text-sm">
                  Choose from a variety of loan terms to find a monthly payment
                  that fits your budget.
                </p>
              </div>
            </li>
            <li className="flex items-start gap-4">
              <CheckCircle className="h-6 w-6 text-primary mt-1 flex-shrink-0" />
              <div>
                <h3 className="font-semibold">Personalized Support</h3>
                <p className="text-muted-foreground text-sm">
                  Our finance specialists are here to guide you through every step
                  of the process.
                </p>
              </div>
            </li>
          </ul>
        </div>
      </div>
    </div>
  );
}
