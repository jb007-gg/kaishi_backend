'use client';

import { useState, useTransition } from 'react';
import { zodResolver } from '@hookform/resolvers/zod';
import { useForm } from 'react-hook-form';
import * as z from 'zod';
import {
  configureVehicle,
  type ConfigureVehicleOutput,
} from '@/ai/flows/configure-vehicle';
import { useToast } from '@/hooks/use-toast';
import type { Vehicle } from '@/lib/types';
import {
  Form,
  FormControl,
  FormDescription,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from '@/components/ui/form';
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { RadioGroup, RadioGroupItem } from '@/components/ui/radio-group';
import { Checkbox } from '@/components/ui/checkbox';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { Loader2, WandSparkles } from 'lucide-react';
import { Separator } from '../ui/separator';

const formSchema = z.object({
  color: z.string().optional(),
  // features: z.array(z.string()).default([]), // Temporarily commented out as there are no feature inputs
  budget: z.coerce.number().positive().optional(),
});

type VehicleConfiguratorProps = {
  vehicle: Vehicle;
};

export function VehicleConfigurator({ vehicle }: VehicleConfiguratorProps) {
  const { toast } = useToast();
  const [isPending, startTransition] = useTransition();
  const [aiSuggestion, setAiSuggestion] =
    useState<ConfigureVehicleOutput | null>(null);

  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      color: vehicle.colors[0].name,
      // features: [], // Temporarily commented out
    },
  });

  function onSubmit(values: z.infer<typeof formSchema>) {
    startTransition(async () => {
      const result = await configureVehicle({
        vehicleModel: vehicle.name,
        selectedColor: values.color,
        // selectedFeatures: values.features,
        budget: values.budget,
      });
      if (result) {
        setAiSuggestion(result);
        toast({
          title: 'AI Suggestions Ready!',
          description: 'We have new suggestions for your configuration.',
        });
      } else {
        toast({
          variant: 'destructive',
          title: 'Error',
          description: 'Could not get AI suggestions. Please try again.',
        });
      }
    });
  }

  // const selectedFeatures = form.watch('features');
  const featurePrice = 0; // selectedFeatures.length * 500; // Example price
  const basePrice = vehicle.price;
  const totalPrice = basePrice + featurePrice;

  return (
    <Card className="shadow-lg">
      <CardHeader>
        <CardTitle className="font-headline">Configure Your {vehicle.name}</CardTitle>
        <CardDescription>
          Make it yours. Select colors, features, and let our AI help you
          choose.
        </CardDescription>
      </CardHeader>
      <Form {...form}>
        <form onSubmit={form.handleSubmit(onSubmit)}>
          <CardContent className="space-y-8">
            <FormField
              control={form.control}
              name="color"
              render={({ field }) => (
                <FormItem className="space-y-3">
                  <FormLabel className="text-lg font-semibold">Color</FormLabel>
                  <FormControl>
                    <RadioGroup
                      onValueChange={field.onChange}
                      defaultValue={field.value}
                      className="flex flex-wrap gap-4"
                    >
                      {vehicle.colors.map((color) => (
                        <FormItem
                          key={color.name}
                          className="flex items-center space-x-2 space-y-0"
                        >
                          <FormControl>
                            <RadioGroupItem
                              value={color.name}
                              className="sr-only"
                              id={`color-${color.name}`}
                            />
                          </FormControl>
                          <FormLabel
                            htmlFor={`color-${color.name}`}
                            className="flex flex-col items-center gap-2 cursor-pointer"
                          >
                            <span
                              className="h-8 w-8 rounded-full border-2"
                              style={{
                                backgroundColor: color.hex,
                                borderColor:
                                  field.value === color.name
                                    ? 'hsl(var(--primary))'
                                    : 'transparent',
                              }}
                            />
                            <span className="text-xs text-muted-foreground">{color.name}</span>
                          </FormLabel>
                        </FormItem>
                      ))}
                    </RadioGroup>
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
            {/*
            <FormField
              control={form.control}
              name="features"
              render={() => (
                <FormItem>
                  <FormLabel className="text-lg font-semibold">
                    Features
                  </FormLabel>
                  <div className="grid grid-cols-2 gap-4">
                    {vehicle.features.map((item) => (
                      <FormField
                        key={item}
                        control={form.control}
                        name="features"
                        render={({ field }) => {
                          return (
                            <FormItem
                              key={item}
                              className="flex flex-row items-start space-x-3 space-y-0"
                            >
                              <FormControl>
                                <Checkbox
                                  checked={field.value?.includes(item)}
                                  onCheckedChange={(checked) => {
                                    return checked
                                      ? field.onChange([
                                          ...field.value,
                                          item,
                                        ])
                                      : field.onChange(
                                          field.value?.filter(
                                            (value) => value !== item
                                          )
                                        );
                                  }}
                                />
                              </FormControl>
                              <FormLabel className="font-normal">
                                {item}
                              </FormLabel>
                            </FormItem>
                          );
                        }}
                      />
                    ))}
                  </div>
                  <FormMessage />
                </FormItem>
              )}
            />
            */}
            <FormField
              control={form.control}
              name="budget"
              render={({ field }) => (
                <FormItem>
                  <FormLabel className="text-lg font-semibold">
                    Your Budget (Optional)
                  </FormLabel>
                  <FormControl>
                    <Input type="number" placeholder="e.g., 80000" {...field} />
                  </FormControl>
                  <FormDescription>
                    Provide a budget to get tailored suggestions.
                  </FormDescription>
                  <FormMessage />
                </FormItem>
              )}
            />
          </CardContent>
          <CardFooter className="flex-col items-stretch gap-4">
            <div className="text-2xl font-bold text-right">
              Total Price: ${totalPrice.toLocaleString()}
            </div>
            <Button type="submit" disabled={isPending} className="w-full bg-accent text-accent-foreground hover:bg-accent/90">
              {isPending ? (
                <Loader2 className="mr-2 h-4 w-4 animate-spin" />
              ) : (
                <WandSparkles className="mr-2 h-4 w-4" />
              )}
              Get AI Suggestions
            </Button>
          </CardFooter>
        </form>
      </Form>
      {aiSuggestion && (
        <>
          <Separator className="my-6" />
          <CardContent>
            <h3 className="text-lg font-semibold flex items-center gap-2 mb-4">
              <WandSparkles className="h-5 w-5 text-primary" />
              AI Recommendations
            </h3>
            <div className="space-y-4 rounded-md border p-4 bg-muted/50">
                <p className="text-sm text-muted-foreground">{aiSuggestion.reasoning}</p>
                <div className="font-semibold">
                    Suggested Color: <span className="text-primary">{aiSuggestion.suggestedColor}</span>
                </div>
                <div>
                    <p className="font-semibold">Suggested Features:</p>
                    <ul className="list-disc list-inside text-sm text-muted-foreground">
                        {aiSuggestion.suggestedFeatures.map(f => <li key={f}>{f}</li>)}
                    </ul>
                </div>
                <div className="text-lg font-bold">
                    New Estimated Price: ${aiSuggestion.updatedPrice.toLocaleString()}
                </div>
            </div>
          </CardContent>
        </>
      )}
    </Card>
  );
}
