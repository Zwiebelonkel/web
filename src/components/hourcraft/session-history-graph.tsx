"use client";

import { Line, LineChart, CartesianGrid, XAxis, YAxis, ResponsiveContainer } from "recharts";
import { format } from "date-fns";
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
  CardDescription,
} from "@/components/ui/card";
import {
  ChartContainer,
  ChartTooltip,
  ChartTooltipContent,
  ChartLegend,
  ChartLegendContent,
} from "@/components/ui/chart";

type CompletedSession = {
    id: string;
    endTime: string; // ISO string
    xpEarned: number;
    creditsEarned: number;
    workedHours: number;
};

type SessionHistoryGraphProps = {
  history: CompletedSession[];
};

export default function SessionHistoryGraph({ history }: SessionHistoryGraphProps) {
  const aggregatedData = history.reduce((acc, session) => {
    const date = format(new Date(session.endTime), "MMM d");
    if (!acc[date]) {
      acc[date] = { date, totalXp: 0, totalHours: 0 };
    }
    acc[date].totalXp += session.xpEarned;
    acc[date].totalHours += session.workedHours;
    return acc;
  }, {} as { [key: string]: { date: string; totalXp: number, totalHours: number } });

  const chartData = Object.values(aggregatedData)
    .slice(-14)
    .map(d => ({
        ...d,
        totalXp: Math.round(d.totalXp),
        totalHours: parseFloat(d.totalHours.toFixed(1))
    }));

  if (history.length === 0) {
      return (
          <Card className="h-full">
              <CardHeader>
                  <CardTitle>Sitzungsverlauf</CardTitle>
                  <CardDescription>Deine vergangenen Arbeitssitzungen werden hier angezeigt.</CardDescription>
              </CardHeader>
              <CardContent className="flex h-40 sm:h-60 items-center justify-center">
                  <p className="text-muted-foreground text-center px-4 text-sm">Noch keine Sitzungsdaten. Schließe eine Sitzung ab!</p>
              </CardContent>
          </Card>
      );
  }
  
  return (
    <Card className="h-full">
      <CardHeader>
        <CardTitle>Letzte Aktivitäten</CardTitle>
        <CardDescription>XP und Arbeitsstunden der letzten Tage</CardDescription>
      </CardHeader>
      <CardContent>
        <ChartContainer config={{
            totalXp: {
                label: "XP",
                color: "hsl(var(--accent))",
            },
            totalHours: {
                label: "Stunden",
                color: "hsl(var(--chart-4))",
            }
        }} className="h-48 sm:h-60 w-full">
          <LineChart accessibilityLayer data={chartData} margin={{ top: 5, right: 5, left: -15, bottom: 0 }}>
            <CartesianGrid vertical={false} strokeDasharray="3 3" opacity={0.1} />
            <XAxis
              dataKey="date"
              tickLine={false}
              tickMargin={10}
              axisLine={false}
              fontSize={10}
              minTickGap={10}
            />
            <YAxis
                yAxisId="xp"
                tickLine={false}
                axisLine={false}
                tickMargin={10}
                width={35}
                fontSize={10}
                domain={[0, 'dataMax + 20']}
            />
            <YAxis
                yAxisId="hours"
                orientation="right"
                tickLine={false}
                axisLine={false}
                tickMargin={10}
                width={20}
                fontSize={10}
                domain={[0, 'dataMax + 2']}
            />
            <ChartTooltip 
                cursor={false}
                content={<ChartTooltipContent indicator="dot" />} 
            />
            <ChartLegend content={<ChartLegendContent />} className="text-[10px] sm:text-xs" />
            <Line yAxisId="xp" type="monotone" dataKey="totalXp" stroke="var(--color-totalXp)" strokeWidth={3} dot={{ r: 3 }} activeDot={{ r: 5 }} />
            <Line yAxisId="hours" type="monotone" dataKey="totalHours" stroke="var(--color-totalHours)" strokeWidth={3} dot={{ r: 3 }} activeDot={{ r: 5 }} />
          </LineChart>
        </ChartContainer>
      </CardContent>
    </Card>
  );
}
