"use client";

import { z } from "zod";
import type { UseFormReturn } from "react-hook-form";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { Clock } from "lucide-react";

export const formSchema = z
  .object({
    arrival: z.string().min(1, "Arrival time is required.").regex(/^\d{2}:\d{2}$/, "Invalid time format"),
    departure: z.string().min(1, "Departure time is required.").regex(/^\d{2}:\d{2}$/, "Invalid time format"),
    breakStart: z.string().min(1, "Break start time is required.").regex(/^\d{2}:\d{2}$/, "Invalid time format"),
    breakEnd: z.string().min(1, "Break end time is required.").regex(/^\d{2}:\d{2}$/, "Invalid time format"),
  });

type SessionLoggerProps = {
  form: UseFormReturn<z.infer<typeof formSchema>>;
  onSubmit: (values: z.infer<typeof formSchema>) => void;
};

export default function SessionLogger({ form, onSubmit }: SessionLoggerProps) {
  return (
    <Card>
      <Form {...form}>
        <form onSubmit={form.handleSubmit(onSubmit)}>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Clock className="h-6 w-6 text-accent" />
              Starte deine nächste Quest
            </CardTitle>
            <CardDescription>
              Lege deine Arbeits- und Pausenzeiten fest, um mit dem Sammeln von XP zu beginnen.
            </CardDescription>
          </CardHeader>
          <CardContent className="grid grid-cols-1 gap-6 sm:grid-cols-2">
            <FormField
              control={form.control}
              name="arrival"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Arrival Time</FormLabel>
                  <FormControl>
                    <Input type="time" {...field} />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
            <FormField
              control={form.control}
              name="departure"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Planned Departure</FormLabel>
                  <FormControl>
                    <Input type="time" {...field} />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
            <FormField
              control={form.control}
              name="breakStart"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Break Start</FormLabel>
                  <FormControl>
                    <Input type="time" {...field} />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
            <FormField
              control={form.control}
              name="breakEnd"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Break End</FormLabel>
                  <FormControl>
                    <Input type="time" {...field} />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
          </CardContent>
          <CardFooter>
            <Button
              type="submit"
              className="w-full bg-accent text-accent-foreground hover:bg-accent/90"
              size="lg"
            >
              Start Session
            </Button>
          </CardFooter>
        </form>
      </Form>
    </Card>
  );
}
