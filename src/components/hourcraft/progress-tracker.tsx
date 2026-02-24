"use client";

import type { SessionData } from "@/app/page";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";
import { formatDistanceToNow, format } from "date-fns";

type ProgressTrackerProps = {
  session: SessionData;
  currentTime: Date;
  onEndSession: () => void;
};

export default function ProgressTracker({
  session,
  currentTime,
  onEndSession,
}: ProgressTrackerProps) {
  const { startTime, plannedEndTime } = session;

  const totalDuration = plannedEndTime.getTime() - startTime.getTime();
  const elapsedDuration = currentTime.getTime() - startTime.getTime();
  const progress = Math.min(100, Math.max(0, (elapsedDuration / totalDuration) * 100));

  const timeRemaining = totalDuration - elapsedDuration;

  return (
    <Card className="h-full">
      <CardHeader>
        <CardTitle>Session in Progress</CardTitle>
      </CardHeader>
      <CardContent className="flex flex-col gap-6">
        <div>
          <div className="mb-2 flex justify-between text-sm font-medium text-muted-foreground">
            <span>Progress</span>
            <span>{Math.floor(progress)}%</span>
          </div>
          <Progress value={progress} className="h-3 [&>div]:bg-accent" />
        </div>

        <div className="grid grid-cols-1 gap-4 text-center sm:grid-cols-3">
            <div className="rounded-lg bg-primary/80 p-4">
                <p className="text-sm text-muted-foreground">Start Time</p>
                <p className="text-lg font-semibold text-primary-foreground">{format(startTime, "HH:mm")}</p>
            </div>
            <div className="rounded-lg bg-primary/80 p-4">
                <p className="text-sm text-muted-foreground">Time Elapsed</p>
                <p className="text-lg font-semibold text-primary-foreground">
                    {formatDistanceToNow(startTime, { addSuffix: false })}
                </p>
            </div>
            <div className="rounded-lg bg-primary/80 p-4">
                <p className="text-sm text-muted-foreground">Planned End</p>
                <p className="text-lg font-semibold text-primary-foreground">{format(plannedEndTime, "HH:mm")}</p>
            </div>
        </div>

        <Button
          onClick={onEndSession}
          className="w-full bg-accent text-accent-foreground hover:bg-accent/90"
          size="lg"
        >
          End Session & Claim XP
        </Button>
      </CardContent>
    </Card>
  );
}
