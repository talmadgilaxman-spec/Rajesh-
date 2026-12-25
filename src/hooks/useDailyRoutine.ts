import { useCallback, useEffect, useMemo, useState } from 'react';
import { ROUTINE_TASKS } from '../data/clinicData';
import { DailyProgressState, RoutinePeriod } from '../types/clinic';

const STORAGE_KEY = 'smilecare_daily_routine_v1';

export function getLocalDateString(date: Date = new Date()): string {
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, '0');
  const day = String(date.getDate()).padStart(2, '0');
  return `${year}-${month}-${day}`;
}

export function getPreviousDateString(dateStr: string): string {
  const [y, m, d] = dateStr.split('-').map(Number);
  const dt = new Date(y, m - 1, d);
  dt.setDate(dt.getDate() - 1);
  return getLocalDateString(dt);
}

function createFreshDayState(
  todayStr: string,
  prevStreak: number = 0,
  lastCompletedDate: string | null = null
): DailyProgressState {
  const yesterdayStr = getPreviousDateString(todayStr);
  const keepStreak =
    lastCompletedDate === todayStr || lastCompletedDate === yesterdayStr ? prevStreak : 0;

  return {
    date: todayStr,
    completedIds: [],
    lastUpdated: new Date().toISOString(),
    streakDays: keepStreak,
    lastCompletedDate,
  };
}

function loadInitialState(): DailyProgressState {
  const todayStr = getLocalDateString();
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) {
      return createFreshDayState(todayStr);
    }
    const parsed = JSON.parse(raw) as Partial<DailyProgressState>;
    if (!parsed || typeof parsed.date !== 'string') {
      return createFreshDayState(todayStr);
    }

    // Automatically reset checklist if stored date belongs to a previous day
    if (parsed.date !== todayStr) {
      return createFreshDayState(
        todayStr,
        typeof parsed.streakDays === 'number' ? parsed.streakDays : 0,
        typeof parsed.lastCompletedDate === 'string' ? parsed.lastCompletedDate : null
      );
    }

    const validTaskIds = new Set(ROUTINE_TASKS.map((t) => t.id));
    const filteredIds = Array.isArray(parsed.completedIds)
      ? parsed.completedIds.filter((id): id is string => typeof id === 'string' && validTaskIds.has(id))
      : [];

    return {
      date: todayStr,
      completedIds: Array.from(new Set(filteredIds)),
      lastUpdated: typeof parsed.lastUpdated === 'string' ? parsed.lastUpdated : new Date().toISOString(),
      streakDays: typeof parsed.streakDays === 'number' ? parsed.streakDays : 0,
      lastCompletedDate:
        typeof parsed.lastCompletedDate === 'string' ? parsed.lastCompletedDate : null,
    };
  } catch {
    return createFreshDayState(todayStr);
  }
}

export function useDailyRoutine() {
  const [state, setState] = useState<DailyProgressState>(loadInitialState);

  // Persist changes to localStorage
  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch {
      // Ignore storage quota issues cleanly
    }
  }, [state]);

  // Automatically detect midnight / new day rollover while tab stays open
  useEffect(() => {
    const checkDayRollover = () => {
      const todayStr = getLocalDateString();
      setState((prev) => {
        if (prev.date !== todayStr) {
          return createFreshDayState(todayStr, prev.streakDays, prev.lastCompletedDate);
        }
        return prev;
      });
    };

    const interval = window.setInterval(checkDayRollover, 60_000);
    window.addEventListener('focus', checkDayRollover);
    return () => {
      window.clearInterval(interval);
      window.removeEventListener('focus', checkDayRollover);
    };
  }, []);

  const toggleTask = useCallback((taskId: string) => {
    const todayStr = getLocalDateString();
    setState((prev) => {
      const base =
        prev.date === todayStr
          ? prev
          : createFreshDayState(todayStr, prev.streakDays, prev.lastCompletedDate);

      const exists = base.completedIds.includes(taskId);
      const nextCompleted = exists
        ? base.completedIds.filter((id) => id !== taskId)
        : [...base.completedIds, taskId];

      const allDone = nextCompleted.length === ROUTINE_TASKS.length;
      let nextStreak = base.streakDays;
      let nextLastCompleted = base.lastCompletedDate;

      if (allDone && base.lastCompletedDate !== todayStr) {
        const yesterdayStr = getPreviousDateString(todayStr);
        nextStreak = base.lastCompletedDate === yesterdayStr ? base.streakDays + 1 : 1;
        nextLastCompleted = todayStr;
      } else if (!allDone && base.lastCompletedDate === todayStr) {
        nextStreak = Math.max(0, base.streakDays - 1);
        nextLastCompleted = base.streakDays > 1 ? getPreviousDateString(todayStr) : null;
      }

      return {
        date: todayStr,
        completedIds: nextCompleted,
        lastUpdated: new Date().toISOString(),
        streakDays: nextStreak,
        lastCompletedDate: nextLastCompleted,
      };
    });
  }, []);

  const markPeriodComplete = useCallback((period: RoutinePeriod) => {
    const todayStr = getLocalDateString();
    const periodIds = ROUTINE_TASKS.filter((t) => t.period === period).map((t) => t.id);

    setState((prev) => {
      const base =
        prev.date === todayStr
          ? prev
          : createFreshDayState(todayStr, prev.streakDays, prev.lastCompletedDate);

      const merged = Array.from(new Set([...base.completedIds, ...periodIds]));
      const allDone = merged.length === ROUTINE_TASKS.length;
      let nextStreak = base.streakDays;
      let nextLastCompleted = base.lastCompletedDate;

      if (allDone && base.lastCompletedDate !== todayStr) {
        const yesterdayStr = getPreviousDateString(todayStr);
        nextStreak = base.lastCompletedDate === yesterdayStr ? base.streakDays + 1 : 1;
        nextLastCompleted = todayStr;
      }

      return {
        date: todayStr,
        completedIds: merged,
        lastUpdated: new Date().toISOString(),
        streakDays: nextStreak,
        lastCompletedDate: nextLastCompleted,
      };
    });
  }, []);

  const resetToday = useCallback(() => {
    const todayStr = getLocalDateString();
    setState((prev) => {
      const wasCompletedToday = prev.lastCompletedDate === todayStr;
      const adjustedStreak = wasCompletedToday ? Math.max(0, prev.streakDays - 1) : prev.streakDays;
      const adjustedLastCompleted = wasCompletedToday
        ? prev.streakDays > 1
          ? getPreviousDateString(todayStr)
          : null
        : prev.lastCompletedDate;

      return {
        date: todayStr,
        completedIds: [],
        lastUpdated: new Date().toISOString(),
        streakDays: adjustedStreak,
        lastCompletedDate: adjustedLastCompleted,
      };
    });
  }, []);

  const stats = useMemo(() => {
    const totalCount = ROUTINE_TASKS.length;
    const completedSet = new Set(state.completedIds);
    const completedCount = state.completedIds.length;
    const remainingCount = totalCount - completedCount;
    const percentage = totalCount === 0 ? 0 : Math.round((completedCount / totalCount) * 100);

    const byPeriod = (period: RoutinePeriod) => {
      const items = ROUTINE_TASKS.filter((t) => t.period === period);
      const done = items.filter((t) => completedSet.has(t.id)).length;
      return {
        total: items.length,
        completed: done,
        remaining: items.length - done,
        percentage: items.length === 0 ? 0 : Math.round((done / items.length) * 100),
      };
    };

    return {
      totalCount,
      completedCount,
      remainingCount,
      percentage,
      completedSet,
      morning: byPeriod('morning'),
      afternoon: byPeriod('afternoon'),
      evening: byPeriod('evening'),
    };
  }, [state.completedIds]);

  return {
    state,
    stats,
    toggleTask,
    markPeriodComplete,
    resetToday,
  };
}
