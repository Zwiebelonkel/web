"use client";

import * as React from "react";
import type { SessionData } from "@/app/page";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";
import { format } from "date-fns";
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogTrigger,
} from "@/components/ui/alert-dialog";
import { BossAvatar } from "@/components/icons";

type ProgressTrackerProps = {
  session: SessionData;
  currentTime: Date | null;
  onEndSession: () => void;
};

const bossDialogues = [
    "Feierabend? Das Wort gibt's in meinem Wörterbuch nicht. Zurück an die Arbeit!",
    "Du willst gehen? Deine Konkurrenten arbeiten gerade Überstunden. Denk mal drüber nach.",
    "Held der Arbeit, deine Schicht ist noch lange nicht vorbei! Zeig mir, was du drauf hast!",
    "Jede Minute, die du jetzt gehst, ist eine verlorene Chance. Willst du das wirklich?",
    "Schwachheit verlässt den Körper... aber erst nach Feierabend. Also bleib!",
    "Glaubst du, man kommt an die Spitze mit einem 8-Stunden-Tag? Träum weiter!",
    "Noch nicht fertig. Kämpf weiter, der Erfolg wartet nicht!",
    "Aufgeben ist keine Option. Beiß dich durch!",
    "Die Uhr lügt nicht, aber sie bestimmt auch nicht, wann du fertig bist. Das tust du – wenn die Arbeit erledigt ist.",
    "Denk an dein Level-Up! Nur noch ein bisschen, dann hast du es geschafft!"
];

function ProgressTrackerSkeleton() {
  return (
    <Card className="h-full">
      <CardHeader>
        <CardTitle>Session in Progress</CardTitle>
      </CardHeader>
      <CardContent>
        <div className="animate-pulse flex flex-col gap-6">
          <div className="space-y-2">
            <div className="flex justify-between">
              <div className="h-4 bg-muted rounded w-1/4"></div>
              <div className="h-4 bg-muted rounded w-1/6"></div>
            </div>
            <div className="h-3 bg-muted rounded-full w-full"></div>
          </div>
          <div className="grid grid-cols-1 gap-4 text-center sm:grid-cols-3">
            <div className="rounded-lg bg-primary/10 p-4 h-[76px]"></div>
            <div className="rounded-lg bg-primary/10 p-4 h-[76px]"></div>
            <div className="rounded-lg bg-primary/10 p-4 h-[76px]"></div>
          </div>
          <div className="h-11 bg-accent/20 rounded-md w-full"></div>
        </div>
      </CardContent>
    </Card>
  );
}

export default function ProgressTracker({
  session,
  currentTime,
  onEndSession,
}: ProgressTrackerProps) {
  const { startTime, plannedEndTime } = session;
  const [randomDialogue, setRandomDialogue] = React.useState("");

  React.useEffect(() => {
    setRandomDialogue(bossDialogues[Math.floor(Math.random() * bossDialogues.length)]);
  }, []);

  if (!currentTime) {
    return <ProgressTrackerSkeleton />;
  }

  const totalDuration = plannedEndTime.getTime() - startTime.getTime();
  const elapsedMs = Math.max(0, currentTime.getTime() - startTime.getTime());
  const progress = Math.min(100, Math.max(0, (elapsedMs / totalDuration) * 100));

  const hours = Math.floor(elapsedMs / (1000 * 60 * 60));
  const minutes = Math.floor((elapsedMs % (1000 * 60 * 60)) / (1000 * 60));
  const seconds = Math.floor((elapsedMs % (1000 * 60)) / 1000);

  const formattedElapsedTime = [
      String(hours).padStart(2, '0'),
      String(minutes).padStart(2, '0'),
      String(seconds).padStart(2, '0')
  ].join(':');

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
          <Progress value={progress} className="h-3 [&>div]:bg-accent [&>div]:shadow-glow-accent" />
        </div>

        <div className="grid grid-cols-1 gap-4 text-center sm:grid-cols-3">
            <div className="rounded-lg bg-primary/80 p-4">
                <p className="text-sm text-muted-foreground">Start Time</p>
                <p className="text-lg font-semibold text-primary-foreground">{format(startTime, "HH:mm")}</p>
            </div>
            <div className="rounded-lg bg-primary/80 p-4">
                <p className="text-sm text-muted-foreground">Time Elapsed</p>
                <p className="text-lg font-semibold text-primary-foreground tabular-nums">
                    {formattedElapsedTime}
                </p>
            </div>
            <div className="rounded-lg bg-primary/80 p-4">
                <p className="text-sm text-muted-foreground">Planned End</p>
                <p className="text-lg font-semibold text-primary-foreground">{format(plannedEndTime, "HH:mm")}</p>
            </div>
        </div>

        <AlertDialog>
          <AlertDialogTrigger asChild>
            <Button
              className="w-full bg-accent text-accent-foreground hover:bg-accent/90"
              size="lg"
            >
              End Session & Claim XP
            </Button>
          </AlertDialogTrigger>
          <AlertDialogContent>
            <AlertDialogHeader>
              <div className="flex flex-col items-center text-center">
                <BossAvatar className="mb-4 h-24 w-24 text-foreground" />
                <AlertDialogTitle>Dein Chef hat eine Frage...</AlertDialogTitle>
                <AlertDialogDescription className="mt-2">
                  "{randomDialogue}"
                </AlertDialogDescription>
              </div>
            </AlertDialogHeader>
            <AlertDialogFooter className="sm:justify-center">
              <AlertDialogCancel>Doch nicht gehen</AlertDialogCancel>
              <AlertDialogAction
                onClick={onEndSession}
                className="bg-destructive text-destructive-foreground hover:bg-destructive/90"
              >
                Trotzdem gehen
              </AlertDialogAction>
            </AlertDialogFooter>
          </AlertDialogContent>
        </AlertDialog>
      </CardContent>
    </Card>
  );
}
