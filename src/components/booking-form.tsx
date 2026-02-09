"use client";

import { useState, useTransition, useEffect } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import * as z from "zod";
import { getCustomCleaningPlan } from "@/lib/actions";

import { Button } from "@/components/ui/button";
import {
  Form,
  FormControl,
  FormDescription,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Textarea } from "@/components/ui/textarea";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Calendar } from "@/components/ui/calendar";
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover";
import { cn } from "@/lib/utils";
import { format } from "date-fns";
import { Calendar as CalendarIcon, Loader2, Wand2, Calculator, Rocket } from "lucide-react";
import { useToast } from "@/hooks/use-toast";

const formSchema = z.object({
  propertyType: z.enum(["residential", "commercial"], {
    required_error: "You need to select a property type.",
  }),
  cleaningType: z.string({
    required_error: "Please select a cleaning type.",
  }),
  size: z.string().min(2, "Please enter a valid size (e.g., '3 rooms' or '1500 sqft')."),
  needs: z.string().optional(),
  date: z.date().optional(),
  time: z.string().optional(),
});

type FormData = z.infer<typeof formSchema>;

export function BookingForm() {
  const [isPending, startTransition] = useTransition();
  const [generatedPlan, setGeneratedPlan] = useState<string | null>(null);
  const [estimatedPrice, setEstimatedPrice] = useState<number>(0);
  const { toast } = useToast();

  const form = useForm<FormData>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      propertyType: "residential",
      needs: "",
    },
  });

  const propertyType = form.watch("propertyType");
  const cleaningType = form.watch("cleaningType");
  const size = form.watch("size");

  useEffect(() => {
    const calculatePrice = () => {
      let basePrice = 0;
      if (!cleaningType || !size) {
        setEstimatedPrice(0);
        return;
      }

      if (propertyType === "residential") {
        basePrice = 80;
      } else {
        basePrice = 150;
      }

      switch (cleaningType) {
        case "standard":
          basePrice += 40;
          break;
        case "deep-clean":
          basePrice += 100;
          break;
        case "move-in-out":
          basePrice += 150;
          break;
        default:
          basePrice += 0;
      }

      const sizeValue = parseInt(size.replace(/[^0-9]/g, ''), 10);
      if (!isNaN(sizeValue)) {
        basePrice += sizeValue * (size.includes("room") ? 20 : 0.1);
      }
      
      setEstimatedPrice(basePrice);
    };

    calculatePrice();
  }, [propertyType, cleaningType, size]);

  const handleGeneratePlan = () => {
    const values = form.getValues();
    const { success, data } = formSchema.pick({propertyType: true, cleaningType: true, size: true, needs: true}).safeParse(values);

    if (!success) {
      toast({
        variant: "destructive",
        title: "Missing Information",
        description: "Please fill out property type, cleaning type, and size to generate a plan.",
      });
      return;
    }

    startTransition(async () => {
      const result = await getCustomCleaningPlan(data);
      if (result.success && result.plan) {
        setGeneratedPlan(result.plan.planDetails);
        toast({
            title: "Plan Generated!",
            description: "Your custom cleaning plan is ready below.",
        });
      } else {
        toast({
          variant: "destructive",
          title: "Error",
          description: result.error,
        });
      }
    });
  };
  
  function onSubmit(data: FormData) {
    toast({
        title: "Booking Submitted!",
        description: "Thank you for booking with Spotless Spaces. We will be in touch shortly to confirm.",
    })
    console.log(data);
  }

  return (
    <Card>
      <CardContent className="p-6 md:p-8">
        <Form {...form}>
          <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-8">
            <fieldset className="space-y-6">
              <legend className="text-2xl font-semibold font-headline border-b pb-2 mb-4">1. Service Details</legend>
              <div className="grid md:grid-cols-2 gap-8">
                <FormField
                  control={form.control}
                  name="propertyType"
                  render={({ field }) => (
                    <FormItem className="space-y-3">
                      <FormLabel>Property Type</FormLabel>
                      <FormControl>
                        <RadioGroup
                          onValueChange={field.onChange}
                          defaultValue={field.value}
                          className="flex flex-col space-y-1"
                        >
                          <FormItem className="flex items-center space-x-3 space-y-0">
                            <FormControl>
                              <RadioGroupItem value="residential" />
                            </FormControl>
                            <FormLabel className="font-normal">Residential</FormLabel>
                          </FormItem>
                          <FormItem className="flex items-center space-x-3 space-y-0">
                            <FormControl>
                              <RadioGroupItem value="commercial" />
                            </FormControl>
                            <FormLabel className="font-normal">Commercial</FormLabel>
                          </FormItem>
                        </RadioGroup>
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
                <FormField
                  control={form.control}
                  name="cleaningType"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Cleaning Type</FormLabel>
                      <Select onValueChange={field.onChange} defaultValue={field.value}>
                        <FormControl>
                          <SelectTrigger>
                            <SelectValue placeholder="Select a cleaning service" />
                          </SelectTrigger>
                        </FormControl>
                        <SelectContent>
                          <SelectItem value="standard">Standard Cleaning</SelectItem>
                          <SelectItem value="deep-clean">Deep Clean</SelectItem>
                          <SelectItem value="move-in-out">Move-in / Move-out</SelectItem>
                          <SelectItem value="post-renovation">Post-renovation</SelectItem>
                        </SelectContent>
                      </Select>
                      <FormMessage />
                    </FormItem>
                  )}
                />
              </div>
              <FormField
                control={form.control}
                name="size"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Property Size</FormLabel>
                    <FormControl>
                      <Input placeholder="e.g., 3 rooms or 1500 sqft" {...field} />
                    </FormControl>
                    <FormDescription>
                      Provide the number of rooms, square footage, or other relevant size information.
                    </FormDescription>
                    <FormMessage />
                  </FormItem>
                )}
              />
            </fieldset>

            <fieldset className="space-y-6">
                <legend className="text-2xl font-semibold font-headline border-b pb-2 mb-4">2. Customize Your Plan</legend>
                <FormField
                control={form.control}
                name="needs"
                render={({ field }) => (
                    <FormItem>
                    <FormLabel>Specific Needs (Optional)</FormLabel>
                    <FormControl>
                        <Textarea
                        placeholder="Tell us about any special requirements, e.g., focus on the kitchen, pet-friendly cleaning, etc."
                        className="resize-none"
                        {...field}
                        />
                    </FormControl>
                    <FormMessage />
                    </FormItem>
                )}
                />
                <Button type="button" onClick={handleGeneratePlan} disabled={isPending}>
                {isPending ? (
                    <><Loader2 className="mr-2 h-4 w-4 animate-spin" /> Generating...</>
                ) : (
                    <><Wand2 className="mr-2 h-4 w-4" /> Generate AI Custom Plan</>
                )}
                </Button>
                {generatedPlan && (
                <Card className="bg-secondary">
                    <CardHeader>
                        <CardTitle>Your Custom Cleaning Plan</CardTitle>
                    </CardHeader>
                    <CardContent className="prose prose-sm max-w-none whitespace-pre-wrap">
                        {generatedPlan}
                    </CardContent>
                </Card>
                )}
            </fieldset>

            <fieldset className="space-y-6">
                <legend className="text-2xl font-semibold font-headline border-b pb-2 mb-4">3. Schedule & Price</legend>
                <div className="grid md:grid-cols-2 gap-8 items-start">
                    <div className="space-y-6">
                        <FormField
                            control={form.control}
                            name="date"
                            render={({ field }) => (
                                <FormItem className="flex flex-col">
                                <FormLabel>Preferred Date</FormLabel>
                                <Popover>
                                    <PopoverTrigger asChild>
                                    <FormControl>
                                        <Button
                                        variant={"outline"}
                                        className={cn(
                                            "w-full pl-3 text-left font-normal",
                                            !field.value && "text-muted-foreground"
                                        )}
                                        >
                                        {field.value ? (
                                            format(field.value, "PPP")
                                        ) : (
                                            <span>Pick a date</span>
                                        )}
                                        <CalendarIcon className="ml-auto h-4 w-4 opacity-50" />
                                        </Button>
                                    </FormControl>
                                    </PopoverTrigger>
                                    <PopoverContent className="w-auto p-0" align="start">
                                    <Calendar
                                        mode="single"
                                        selected={field.value}
                                        onSelect={field.onChange}
                                        disabled={(date) =>
                                            date < new Date(new Date().setDate(new Date().getDate() - 1))
                                        }
                                        initialFocus
                                    />
                                    </PopoverContent>
                                </Popover>
                                <FormMessage />
                                </FormItem>
                            )}
                        />
                        <FormField
                            control={form.control}
                            name="time"
                            render={({ field }) => (
                                <FormItem>
                                    <FormLabel>Preferred Time</FormLabel>
                                    <Select onValueChange={field.onChange} defaultValue={field.value}>
                                        <FormControl>
                                        <SelectTrigger>
                                            <SelectValue placeholder="Select a time slot" />
                                        </SelectTrigger>
                                        </FormControl>
                                        <SelectContent>
                                            <SelectItem value="morning">Morning (8am - 12pm)</SelectItem>
                                            <SelectItem value="afternoon">Afternoon (12pm - 4pm)</SelectItem>
                                            <SelectItem value="evening">Evening (4pm - 8pm)</SelectItem>
                                        </SelectContent>
                                    </Select>
                                    <FormMessage />
                                </FormItem>
                            )}
                        />
                    </div>
                     <Card className="bg-background">
                        <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                            <CardTitle className="text-sm font-medium">Estimated Price</CardTitle>
                            <Calculator className="h-4 w-4 text-muted-foreground" />
                        </CardHeader>
                        <CardContent>
                            <div className="text-4xl font-bold">${estimatedPrice.toFixed(2)}</div>
                            <p className="text-xs text-muted-foreground">
                            This is an estimate. Final price may vary based on property condition.
                            </p>
                        </CardContent>
                    </Card>
                </div>
            </fieldset>
            
            <div className="flex justify-end">
              <Button size="lg" type="submit" className="bg-accent text-accent-foreground hover:bg-accent/90">
                <Rocket className="mr-2 h-5 w-5" />
                Book Service
              </Button>
            </div>
          </form>
        </Form>
      </CardContent>
    </Card>
  );
}
