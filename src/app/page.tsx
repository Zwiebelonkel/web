"use client";

import { useState, useEffect, useCallback } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import Confetti from "react-confetti";

import Header from "@/components/hourcraft/header";
import XpDashboard from "@/components/hourcraft/xp-dashboard";
import SessionLogger, { formSchema } from "@/components/hourcraft/session-logger";
import ProgressTracker from "@/components/hourcraft/progress-tracker";
import { calculateXpForSession, calculateLevelDetails } from "@/lib/xp";
import { useToast } from "@/hooks/use-toast";
import { Card, CardContent } from "@/components/ui/card";
import { PartyPopper } from "lucide-react";
import RewardsShop from "@/components/hourcraft/rewards-shop";
import SessionHistoryGraph from "@/components/hourcraft/session-history-graph";

export type SessionData = {
  startTime: Date;
  plannedEndTime: Date;
  breakDurationMs: number;
};

export type CompletedSession = {
  id: string;
  endTime: string; // ISO string
  xpEarned: number;
  creditsEarned: number;
  workedHours: number;
};

export default function Home() {
  const [totalXp, setTotalXp] = useState(0);
  const [totalCredits, setTotalCredits] = useState(0);
  const [level, setLevel] = useState(0);
  const [showConfetti, setShowConfetti] = useState(false);
  const [windowSize, setWindowSize] = useState({ width: 0, height: 0 });
  const [session, setSession] = useState<SessionData | null>(null);
  const [currentTime, setCurrentTime] = useState<Date | null>(null);
  const [isClient, setIsClient] = useState(false);
  const [sessionHistory, setSessionHistory] = useState<CompletedSession[]>([]);
  const { toast } = useToast();

  const cardIds = ["session", "graph", "xp", "boosts", "rewards"];
  const [stackOrder, setStackOrder] = useState(cardIds);

  const bringToFront = (id: string) => {
    setStackOrder([...stackOrder.filter(i => i !== id), id]);
  };

  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      arrival: "09:00",
      departure: "17:00",
      breakStart: "12:00",
      breakEnd: "13:00",
    },
  });

  useEffect(() => {
    setIsClient(true);
    setCurrentTime(new Date());

    const storedXp = localStorage.getItem("hourCraftTotalXp");
    if (storedXp) {
      const xp = Number(storedXp);
      setTotalXp(xp);
      const { level: initialLevel } = calculateLevelDetails(xp);
      setLevel(initialLevel);
    }
    const storedCredits = localStorage.getItem("hourCraftTotalCredits");
    if (storedCredits) {
      setTotalCredits(Number(storedCredits));
    }
    const storedHistory = localStorage.getItem("hourCraftSessionHistory");
    if (storedHistory) {
      try {
        setSessionHistory(JSON.parse(storedHistory));
      } catch (e) {
        console.error("Failed to parse session history", e);
        localStorage.removeItem("hourCraftSessionHistory");
      }
    }
    
    const timer = setInterval(() => {
      setCurrentTime(new Date());
    }, 1000);

    return () => {
      clearInterval(timer);
    };
  }, []);

  useEffect(() => {
    const handleResize = () => {
      setWindowSize({
        width: window.innerWidth,
        height: window.innerHeight,
      });
    };
    if (isClient) {
      window.addEventListener("resize", handleResize);
      handleResize();
    }
    return () => {
      if (isClient) {
        window.removeEventListener("resize", handleResize);
      }
    };
  }, [isClient]);

  useEffect(() => {
    if (isClient) {
      localStorage.setItem("hourCraftTotalXp", String(totalXp));
      localStorage.setItem("hourCraftTotalCredits", String(totalCredits));
      localStorage.setItem("hourCraftSessionHistory", JSON.stringify(sessionHistory));
    }
  }, [totalXp, totalCredits, sessionHistory, isClient]);

  const parseTimeToDate = (timeString: string): Date => {
    const [hours, minutes] = timeString.split(":").map(Number);
    const date = new Date();
    date.setHours(hours, minutes, 0, 0);
    return date;
  };

  const handleStartSession = useCallback((values: z.infer<typeof formSchema>) => {
    const arrivalTime = parseTimeToDate(values.arrival);
    let departureTime = parseTimeToDate(values.departure);
    const breakStartTime = parseTimeToDate(values.breakStart);
    let breakEndTime = parseTimeToDate(values.breakEnd);

    if (departureTime <= arrivalTime) {
        departureTime.setDate(departureTime.getDate() + 1);
    }
    if (breakEndTime <= breakStartTime) {
        breakEndTime.setDate(breakEndTime.getDate() + 1);
    }
    
    const breakDurationMs = breakEndTime.getTime() - breakStartTime.getTime();

    setSession({
      startTime: arrivalTime,
      plannedEndTime: departureTime,
      breakDurationMs: breakDurationMs > 0 ? breakDurationMs : 0,
    });

    toast({
        title: "Session Started!",
        description: "Time to get productive. You got this!",
    });
    bringToFront('session');
  }, [toast]);

  const handleEndSession = useCallback(() => {
    if (!session) return;

    const actualEndTime = new Date();
    const { xpEarned, creditsEarned, workedHours } = calculateXpForSession(
      session.startTime,
      session.plannedEndTime,
      actualEndTime,
      session.breakDurationMs
    );

    const newCompletedSession: CompletedSession = {
      id: actualEndTime.toISOString(),
      endTime: actualEndTime.toISOString(),
      xpEarned,
      creditsEarned,
      workedHours,
    };
    setSessionHistory(prev => [...prev, newCompletedSession]);

    const newTotalXp = totalXp + xpEarned;
    const newTotalCredits = totalCredits + creditsEarned;
    const { level: newLevel } = calculateLevelDetails(newTotalXp);

    if (newLevel > level) {
      setShowConfetti(true);
      setTimeout(() => setShowConfetti(false), 8000);
      setLevel(newLevel);
    }

    setTotalXp(newTotalXp);
    setTotalCredits(newTotalCredits);
    setSession(null);
    form.reset();
    
    toast({
        title: newLevel > level ? `Level Up! You are now Level ${newLevel}!` : "Session Complete!",
        description: `You earned ${Math.round(xpEarned)} XP and ${Math.floor(creditsEarned)} Credits. Great work!`,
    });

  }, [session, toast, form, totalXp, level, totalCredits]);

  const handleSpendCredits = useCallback((amount: number) => {
    setTotalCredits(prev => Math.max(0, prev - amount));
  }, []);


  const getCardStyle = (id: string) => {
    const isFocused = stackOrder.at(-1) === id;
    return {
      transform: isFocused ? 'scale(1.03)' : 'scale(1)',
      zIndex: stackOrder.indexOf(id),
    };
  };

  const getCardClassName = (id: string) => {
    const isFocused = stackOrder.at(-1) === id;
    return `relative transition-all duration-300 ${isFocused ? 'shadow-glow-accent rounded-lg' : ''}`;
  };

  return (
    <div className="flex min-h-screen w-full flex-col bg-background">
      {isClient && showConfetti && (
        <>
          <Confetti
            width={windowSize.width}
            height={windowSize.height}
            recycle={false}
            numberOfPieces={600}
            gravity={0.1}
            style={{ zIndex: 1000 }}
          />
          <div className="pointer-events-none fixed inset-0 z-[1001] flex items-center justify-center">
              <h1 className="animate-level-up text-8xl font-bold text-white drop-shadow-[0_5px_15px_hsl(var(--accent))]">
                  LEVEL UP!
              </h1>
          </div>
        </>
      )}
      <Header />
      <main className="flex flex-1 flex-col items-center p-4 sm:p-6 md:p-8">
        <div className="w-full max-w-6xl">
          <div className="grid grid-cols-1 gap-8 lg:grid-cols-3 lg:grid-rows-[auto_auto_1fr]">
            <div
              className={`${getCardClassName('session')} lg:col-span-2`}
              style={getCardStyle('session')}
              onClick={() => bringToFront('session')}
            >
              {!session ? (
                <SessionLogger form={form} onSubmit={handleStartSession} />
              ) : (
                <ProgressTracker
                  session={session}
                  currentTime={currentTime}
                  onEndSession={handleEndSession}
                />
              )}
            </div>
            
            <div 
              className={`${getCardClassName('graph')} lg:col-span-2 lg:row-start-2`}
              style={getCardStyle('graph')}
              onClick={() => bringToFront('graph')}
            >
              <SessionHistoryGraph history={sessionHistory} />
            </div>

            <div 
              className={`${getCardClassName('xp')} lg:col-start-3 lg:row-start-1`}
              style={getCardStyle('xp')}
              onClick={() => bringToFront('xp')}
            >
              <XpDashboard totalXp={totalXp} totalCredits={totalCredits} />
            </div>
            
            <div 
              className={`${getCardClassName('boosts')} lg:col-start-3 lg:row-start-2`}
              style={getCardStyle('boosts')}
              onClick={() => bringToFront('boosts')}
            >
              <Card>
                <CardContent className="p-6">
                    <div className="flex items-center gap-4">
                        <div className="bg-accent/20 text-accent p-3 rounded-full">
                            <PartyPopper className="h-6 w-6" />
                        </div>
                        <div>
                            <h3 className="text-lg font-semibold">XP-Boosts</h3>
                            <p className="text-sm text-muted-foreground">
                                Verdiene Bonus-XP für Überstunden (1.5x) und Wochenendarbeit (2x)!
                            </p>
                        </div>
                    </div>
                </CardContent>
              </Card>
            </div>
            
            <div 
              className={`${getCardClassName('rewards')} lg:col-start-3 lg:row-start-3`}
              style={getCardStyle('rewards')}
              onClick={() => bringToFront('rewards')}
            >
              <RewardsShop totalCredits={totalCredits} onSpendCredits={handleSpendCredits} />
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}
