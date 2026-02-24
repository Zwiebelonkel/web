"use client";

import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";
import { calculateLevelDetails, getRank } from "@/lib/xp";
import { Trophy } from "lucide-react";

type XpDashboardProps = {
  totalXp: number;
};

export default function XpDashboard({ totalXp }: XpDashboardProps) {
  const { level, progress, xpForNextLevel, currentLevelXp } =
    calculateLevelDetails(totalXp);
  const rank = getRank(level);
  const xpRemaining = xpForNextLevel - totalXp;

  return (
    <Card>
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <Trophy className="h-6 w-6 text-accent" />
          XP Dashboard
        </CardTitle>
        <CardDescription>Your productivity journey.</CardDescription>
      </CardHeader>
      <CardContent className="flex flex-col gap-4">
        <div className="text-center">
            <p className="text-sm text-muted-foreground">Current Rank</p>
            <p className="text-3xl font-bold text-accent">{rank.name}</p>
            <p className="mt-1 text-sm text-muted-foreground">Level {level}</p>
        </div>
        
        <div>
          <div className="mb-2 flex justify-between text-sm font-medium">
            <span className="text-muted-foreground">Level Progress</span>
            <span>
              {Math.round(totalXp - currentLevelXp).toLocaleString()} /{" "}
              {Math.round(xpForNextLevel - currentLevelXp).toLocaleString()} XP
            </span>
          </div>
          <Progress value={progress} className="h-3 [&>div]:bg-accent" />
        </div>

        <div className="mt-2 text-center text-sm text-muted-foreground">
          <p>
            <span className="font-semibold text-foreground">
              {Math.round(xpRemaining).toLocaleString()}
            </span>{" "}
            XP to next level
          </p>
          <p className="mt-1">
            Total XP:{" "}
            <span className="font-semibold text-foreground">
              {Math.round(totalXp).toLocaleString()}
            </span>
          </p>
        </div>
      </CardContent>
    </Card>
  );
}
