"use client";

import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";
import { Separator } from "@/components/ui/separator";
import { calculateLevelDetails, getRank } from "@/lib/xp";
import { Trophy, Coins } from "lucide-react";

type XpDashboardProps = {
  totalXp: number;
  totalCredits: number;
};

export default function XpDashboard({ totalXp, totalCredits }: XpDashboardProps) {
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
          <p className="mt-2 text-center text-sm text-muted-foreground">
            <span className="font-semibold text-foreground">
              {Math.round(xpRemaining).toLocaleString()}
            </span>{" "}
            XP to next level
          </p>
        </div>

        <Separator />

        <div className="grid grid-cols-2 gap-4 text-center">
            <div>
                <p className="text-sm text-muted-foreground">Total XP</p>
                <p className="text-xl font-bold text-foreground">{Math.round(totalXp).toLocaleString()}</p>
            </div>
            <div>
                <p className="text-sm text-muted-foreground">Credits</p>
                <div className="flex items-center justify-center gap-1">
                    <Coins className="h-5 w-5 text-accent" />
                    <p className="text-xl font-bold text-foreground">{Math.floor(totalCredits).toLocaleString()}</p>
                </div>
            </div>
        </div>
      </CardContent>
    </Card>
  );
}
