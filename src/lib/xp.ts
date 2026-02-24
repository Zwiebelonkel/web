export const XP_PER_HOUR = 100;
export const OVERTIME_MULTIPLIER = 1.5;
export const WEEKEND_MULTIPLIER = 2;
export const LEVEL_BASE_XP = 500;
export const LEVEL_EXPONENT = 1.5;

/**
 * Calculates the XP earned for a given work session.
 */
export function calculateXpForSession(
  startTime: Date,
  plannedEndTime: Date,
  actualEndTime: Date,
  breakDurationMs: number
): { xpEarned: number; workedHours: number; isWeekend: boolean; overtimeHours: number } {
  // Ensure actualEndTime is not before startTime
  if (actualEndTime < startTime) {
    return { xpEarned: 0, workedHours: 0, isWeekend: false, overtimeHours: 0 };
  }

  const grossWorkMs = actualEndTime.getTime() - startTime.getTime();
  const netWorkMs = Math.max(0, grossWorkMs - breakDurationMs);
  const workedHours = netWorkMs / (1000 * 60 * 60);

  let baseXP = workedHours * XP_PER_HOUR;

  // Check for overtime
  const overtimeMs = Math.max(0, actualEndTime.getTime() - plannedEndTime.getTime());
  const overtimeHours = overtimeMs / (1000 * 60 * 60);

  if (overtimeHours > 0) {
    const regularHours = workedHours - overtimeHours;
    const regularXP = regularHours * XP_PER_HOUR;
    const overtimeXP = overtimeHours * XP_PER_HOUR * OVERTIME_MULTIPLIER;
    baseXP = regularXP + overtimeXP;
  }

  // Check for weekend bonus
  const day = startTime.getDay();
  const isWeekend = day === 0 || day === 6; // Sunday or Saturday
  const finalXP = isWeekend ? baseXP * WEEKEND_MULTIPLIER : baseXP;

  return { 
    xpEarned: finalXP,
    workedHours,
    isWeekend,
    overtimeHours
  };
}

/**
 * Calculates level details based on total XP.
 */
export function calculateLevelDetails(totalXp: number): {
  level: number;
  currentLevelXp: number;
  xpForNextLevel: number;
  progress: number;
} {
  if (totalXp <= 0) {
    return { level: 0, currentLevelXp: 0, xpForNextLevel: LEVEL_BASE_XP, progress: 0 };
  }

  const getXpForLevel = (level: number) => {
    if (level === 0) return 0;
    return LEVEL_BASE_XP * Math.pow(level, LEVEL_EXPONENT);
  }

  let level = 0;
  while(getXpForLevel(level + 1) <= totalXp) {
    level++;
  }

  const currentLevelXp = getXpForLevel(level);
  const xpForNextLevel = getXpForLevel(level + 1);

  const xpInCurrentLevel = totalXp - currentLevelXp;
  const xpNeededForLevel = xpForNextLevel - currentLevelXp;

  const progress = xpNeededForLevel > 0 ? (xpInCurrentLevel / xpNeededForLevel) * 100 : 0;

  return {
    level,
    currentLevelXp,
    xpForNextLevel,
    progress: Math.max(0, Math.min(100, progress)),
  };
}
