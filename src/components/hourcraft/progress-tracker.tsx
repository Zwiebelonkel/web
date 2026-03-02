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
    "Feierabend? In meinem Universum gibt es keinen Feierabend. Zurück an die Front!",
    "Willst du wirklich gehen? Deine Konkurrenten machen gerade Überstunden. Los, zeig Biss!",
    "Du Held der Arbeit! Deine Schicht ist erst vorbei, wenn ich es sage. Und ich sage: Weiter!",
    "Jede Minute, die du jetzt eher gehst, bereust du später. Willst du ein Gewinner sein oder nicht?",
    "Schmerz ist nur Schwäche, die den Körper verlässt. Aber nur, wenn du weiter arbeitest!",
    "Glaubst du, Legenden entstehen bei einem 8-Stunden-Tag? Träum weiter und arbeite!",
    "Du bist noch nicht fertig. Ich sehe noch Potenzial. Nutze es!",
    "Aufgeben ist für Verlierer. Du bist kein Verlierer, oder? BEISS DICH DURCH!",
    "Die Uhr ist nur ein Vorschlag. Deine Disziplin ist das Gesetz. Bleib dran!",
    "Denk an dein Level-Up! Willst du wirklich kurz vor dem Ziel schlappmachen? Arsch hoch!"
];

function ProgressTrackerSkeleton() {
  return (
    <Card className="h-full">
      <CardHeader>
        <CardTitle>Sitzung läuft...</CardTitle>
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
        <CardTitle>Sitzung läuft...</CardTitle>
      </CardHeader>
      <CardContent className="flex flex-col gap-6">
        <div>
          <div className="mb-2 flex justify-between text-sm font-medium text-muted-foreground">
            <span>Fortschritt</span>
            <span>{Math.floor(progress)}%</span>
          </div>
          <Progress value={progress} className="h-3 [&>div]:bg-accent [&>div]:shadow-glow-accent" />
        </div>

        <div className="grid grid-cols-1 gap-3 text-center sm:grid-cols-3">
            <div className="rounded-lg bg-primary/80 p-3 sm:p-4">
                <p className="text-xs sm:text-sm text-muted-foreground">Start</p>
                <p className="text-base sm:text-lg font-semibold text-primary-foreground">{format(startTime, "HH:mm")}</p>
            </div>
            <div className="rounded-lg bg-primary/80 p-3 sm:p-4">
                <p className="text-xs sm:text-sm text-muted-foreground">Dauer</p>
                <p className="text-base sm:text-lg font-semibold text-primary-foreground tabular-nums">
                    {formattedElapsedTime}
                </p>
            </div>
            <div className="rounded-lg bg-primary/80 p-3 sm:p-4">
                <p className="text-xs sm:text-sm text-muted-foreground">Geplantes Ende</p>
                <p className="text-base sm:text-lg font-semibold text-primary-foreground">{format(plannedEndTime, "HH:mm")}</p>
            </div>
        </div>

        <AlertDialog>
          <AlertDialogTrigger asChild>
            <Button
              className="w-full bg-accent text-accent-foreground hover:bg-accent/90 shadow-glow-accent"
              size="lg"
            >
              Sitzung beenden & XP sichern
            </Button>
          </AlertDialogTrigger>
          <AlertDialogContent className="max-w-[90vw] sm:max-w-md">
            <AlertDialogHeader>
              <div className="flex flex-col items-center text-center">
                <BossAvatar className="mb-4 h-16 w-16 sm:h-24 sm:w-24 text-foreground" />
                <AlertDialogTitle className="text-xl sm:text-2xl font-bold">Dein Chef hat eine Frage...</AlertDialogTitle>
                <AlertDialogDescription className="mt-2 text-sm sm:text-base italic font-medium">
                  "{randomDialogue}"
                </AlertDialogDescription>
              </div>
            </AlertDialogHeader>
            <AlertDialogFooter className="flex-col sm:flex-row gap-2 mt-4">
              <AlertDialogCancel className="w-full sm:w-auto">Weiterarbeiten</AlertDialogCancel>
              <AlertDialogAction
                onClick={onEndSession}
                className="w-full sm:w-auto bg-destructive text-destructive-foreground hover:bg-destructive/90"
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
