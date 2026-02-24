"use client";

import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import {
    Dialog,
    DialogContent,
    DialogDescription,
    DialogHeader,
    DialogTitle,
    DialogTrigger,
} from "@/components/ui/dialog";
import { Progress } from "@/components/ui/progress";
import { Separator } from "@/components/ui/separator";
import { calculateLevelDetails, getRank, RANKS } from "@/lib/xp";
import { Trophy, Coins, Sparkles } from "lucide-react";

type XpDashboardProps = {
  totalXp: number;
  totalCredits: number;
  setActiveDialog: (dialog: string | null) => void;
};

export default function XpDashboard({ totalXp, totalCredits, setActiveDialog }: XpDashboardProps) {
  const { level, progress, xpForNextLevel, currentLevelXp } =
    calculateLevelDetails(totalXp);
  const rank = getRank(level);
  const xpRemaining = xpForNextLevel - totalXp;

  const handleRankClick = (e: React.MouseEvent) => {
    e.stopPropagation();
    // This will open a nested dialog. Radix UI handles this gracefully.
  };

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
          <Dialog>
            <DialogTrigger asChild onClick={handleRankClick}>
                <p className="text-3xl font-bold text-accent cursor-pointer hover:underline" title="Click to see all ranks">
                    {rank.name}
                </p>
            </DialogTrigger>
            <DialogContent className="sm:max-w-[425px]" onClick={(e) => e.stopPropagation()}>
                <DialogHeader>
                    <DialogTitle>Rangliste</DialogTitle>
                    <DialogDescription>
                        Alle Ränge und die benötigten Level, um sie zu erreichen.
                    </DialogDescription>
                </DialogHeader>
                <div className="mt-4 space-y-2">
                    {RANKS.map((r, index) => (
                        <div key={index} className={`flex items-center justify-between rounded-lg p-3 ${rank.name === r.name ? 'bg-accent/20' : ''}`}>
                            <span className="font-semibold">{r.name}</span>
                            <span className="text-sm text-muted-foreground">Ab Level {r.level}</span>
                        </div>
                    ))}
                </div>
            </DialogContent>
          </Dialog>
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
          <Progress value={progress} className="h-3 [&>div]:bg-accent [&>div]:shadow-glow-accent" />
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
                <div className="flex items-center justify-center gap-1">
                    <Sparkles className="h-5 w-5 text-accent" />
                    <p className="animate-pop-in text-xl font-bold text-foreground" key={`xp-${totalXp}`}>{Math.round(totalXp).toLocaleString()}</p>
                </div>
            </div>
            <div>
                <p className="text-sm text-muted-foreground">Credits</p>
                <div className="flex items-center justify-center gap-1">
                    <Coins className="h-5 w-5 text-accent" />
                    <p className="animate-pop-in text-xl font-bold text-foreground" key={`credits-${totalCredits}`}>{Math.floor(totalCredits).toLocaleString()}</p>
                </div>
            </div>
        </div>
      </CardContent>
    </Card>
  );
}
