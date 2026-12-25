import React, { useMemo, useState } from 'react';
import { motion } from 'motion/react';
import {
  Check,
  CheckCircle2,
  Coffee,
  Moon,
  Quote,
  RefreshCw,
  RotateCcw,
  Sun,
} from 'lucide-react';
import { DENTAL_MOTIVATIONAL_QUOTES, ROUTINE_TASKS } from '../data/clinicData';
import { DailyProgressState, PageRoute, RoutinePeriod } from '../types/clinic';
import { PWAInstallButton } from './PWAInstallButton';

interface DailyRoutineDashboardProps {
  state: DailyProgressState;
  stats: {
    totalCount: number;
    completedCount: number;
    remainingCount: number;
    percentage: number;
    completedSet: Set<string>;
    morning: { total: number; completed: number; remaining: number; percentage: number };
    afternoon: { total: number; completed: number; remaining: number; percentage: number };
    evening: { total: number; completed: number; remaining: number; percentage: number };
  };
  onToggleTask: (taskId: string) => void;
  onMarkPeriodComplete: (period: RoutinePeriod) => void;
  onResetToday: () => void;
  onNavigate: (page: PageRoute) => void;
}

type FilterOption = 'all' | RoutinePeriod;

const PERIOD_META: Record<
  RoutinePeriod,
  {
    label: string;
    windowLabel: string;
    accentBg: string;
    accentText: string;
    barColor: string;
    icon: React.ReactNode;
  }
> = {
  morning: {
    label: 'Morning Routine',
    windowLabel: '6:30 AM – After breakfast',
    accentBg: 'bg-[#E0F2FE]',
    accentText: 'text-[#0284C7]',
    barColor: 'bg-[#0284C7]',
    icon: <Sun className="w-5 h-5 text-[#0284C7]" />,
  },
  afternoon: {
    label: 'Afternoon Routine',
    windowLabel: '1:00 PM – Throughout the day',
    accentBg: 'bg-[#D1FAE5]',
    accentText: 'text-[#059669]',
    barColor: 'bg-[#059669]',
    icon: <Coffee className="w-5 h-5 text-[#059669]" />,
  },
  evening: {
    label: 'Evening Routine',
    windowLabel: '6:00 PM – 9:15 PM',
    accentBg: 'bg-slate-100',
    accentText: 'text-[#0F2942]',
    barColor: 'bg-[#0F2942]',
    icon: <Moon className="w-5 h-5 text-[#0F2942]" />,
  },
};

export const DailyRoutineDashboard: React.FC<DailyRoutineDashboardProps> = ({
  state,
  stats,
  onToggleTask,
  onMarkPeriodComplete,
  onResetToday,
  onNavigate,
}) => {
  const [filter, setFilter] = useState<FilterOption>('all');

  // Seed quote index by day of month so it rotates naturally every day
  const initialQuoteIndex = useMemo(() => {
    const dayNum = Number(state.date.split('-')[2] || '1');
    return dayNum % DENTAL_MOTIVATIONAL_QUOTES.length;
  }, [state.date]);

  const [quoteOffset, setQuoteOffset] = useState(0);
  const activeQuote =
    DENTAL_MOTIVATIONAL_QUOTES[
      (initialQuoteIndex + quoteOffset) % DENTAL_MOTIVATIONAL_QUOTES.length
    ];

  const formattedDate = useMemo(() => {
    const [year, month, day] = state.date.split('-').map(Number);
    const dt = new Date(year, month - 1, day);
    return dt.toLocaleDateString('en-US', {
      weekday: 'long',
      month: 'long',
      day: 'numeric',
      year: 'numeric',
    });
  }, [state.date]);

  const visiblePeriods: RoutinePeriod[] =
    filter === 'all' ? ['morning', 'afternoon', 'evening'] : [filter];

  const isFullyComplete = stats.completedCount === stats.totalCount && stats.totalCount > 0;

  return (
    <section className="py-12 lg:py-16 bg-[#F8FAFC] min-h-[calc(100vh-4rem)]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
        {/* Top Header Row */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 pb-6 border-b border-slate-200">
          <div className="space-y-2 max-w-2xl">
            <div className="flex flex-wrap items-center gap-2 text-xs font-medium text-slate-500">
              <span>{formattedDate}</span>
              <span aria-hidden="true">·</span>
              <span>Saved automatically in browser storage</span>
              <span aria-hidden="true">·</span>
              <span>Resets daily at midnight</span>
            </div>
            <h1 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-[#0F2942]">
              Daily Dental Care Dashboard
            </h1>
            <p className="text-slate-600 text-base leading-relaxed">
              Follow your structured morning, afternoon, and evening oral hygiene schedule to keep
              enamel strong and gums healthy between clinic visits.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3 shrink-0">
            <PWAInstallButton variant="subtle" />
            <button
              type="button"
              onClick={onResetToday}
              disabled={stats.completedCount === 0}
              className="inline-flex items-center gap-2 px-4 py-2.5 rounded-lg border border-slate-300 bg-white text-sm font-medium text-[#0F2942] hover:bg-slate-50 disabled:opacity-45 disabled:cursor-not-allowed transition-colors whitespace-nowrap"
            >
              <RotateCcw className="w-4 h-4" />
              Reset Today
            </button>
            <button
              type="button"
              onClick={() => onNavigate('booking')}
              className="inline-flex items-center gap-2 px-4 py-2.5 rounded-lg bg-[#0F2942] text-white text-sm font-semibold hover:bg-[#173A5E] transition-colors whitespace-nowrap"
            >
              Book Checkup
            </button>
          </div>
        </div>

        {/* Progress Overview Card */}
        <div className="bg-white rounded-2xl border border-slate-200 p-6 sm:p-8 space-y-6">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-7 space-y-4">
              <div className="flex items-baseline justify-between gap-4">
                <div>
                  <h2 className="font-display text-xl font-bold text-[#0F2942]">
                    Today&apos;s Hygiene Progress
                  </h2>
                  <p className="text-sm text-slate-500 mt-0.5">
                    {isFullyComplete
                      ? 'Every routine habit for today is complete. Great consistency.'
                      : `${stats.remainingCount} ${
                          stats.remainingCount === 1 ? 'activity' : 'activities'
                        } remaining for today`}
                  </p>
                </div>
                <span className="font-mono text-3xl sm:text-4xl font-semibold text-[#0F2942] tabular-nums">
                  {stats.percentage}%
                </span>
              </div>

              {/* Animated Progress Bar using compositor transform scaleX */}
              <div
                role="progressbar"
                aria-valuenow={stats.percentage}
                aria-valuemin={0}
                aria-valuemax={100}
                aria-label="Daily dental routine completion percentage"
                className="h-3.5 w-full rounded-full bg-slate-100 overflow-hidden border border-slate-200/70"
              >
                <motion.div
                  className="h-full w-full origin-left bg-gradient-to-r from-[#0284C7] to-[#059669]"
                  initial={{ scaleX: 0 }}
                  animate={{ scaleX: stats.percentage / 100 }}
                  transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
                />
              </div>

              <div className="grid grid-cols-3 gap-4 pt-1">
                <div className="py-2">
                  <div className="text-xs text-slate-500">Completed</div>
                  <div className="font-mono text-xl font-semibold text-[#059669] tabular-nums mt-0.5">
                    {stats.completedCount} / {stats.totalCount}
                  </div>
                </div>
                <div className="py-2">
                  <div className="text-xs text-slate-500">Remaining</div>
                  <div className="font-mono text-xl font-semibold text-[#0F2942] tabular-nums mt-0.5">
                    {stats.remainingCount}
                  </div>
                </div>
                <div className="py-2">
                  <div className="text-xs text-slate-500">Daily Streak</div>
                  <div className="font-mono text-xl font-semibold text-[#0284C7] tabular-nums mt-0.5">
                    {state.streakDays} {state.streakDays === 1 ? 'day' : 'days'}
                  </div>
                </div>
              </div>
            </div>

            {/* Daily Motivational Dental Quote */}
            <div className="lg:col-span-5 bg-[#E0F2FE]/45 border border-[#BAE6FD] rounded-xl p-5 sm:p-6 flex flex-col justify-between gap-4">
              <div className="space-y-3">
                <div className="flex items-center justify-between gap-2">
                  <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#0284C7]">
                    <Quote className="w-4 h-4" />
                    Daily Dental Tip
                  </span>
                  <button
                    type="button"
                    onClick={() => setQuoteOffset((prev) => prev + 1)}
                    className="inline-flex items-center gap-1 text-xs font-medium text-[#0F2942] hover:text-[#0284C7] transition-colors"
                  >
                    <RefreshCw className="w-3.5 h-3.5" />
                    Next Quote
                  </button>
                </div>
                <p className="text-[#0F2942] text-sm sm:text-base font-medium leading-relaxed">
                  &ldquo;{activeQuote.quote}&rdquo;
                </p>
              </div>
              <div className="text-xs text-slate-600">— {activeQuote.author}</div>
            </div>
          </div>
        </div>

        {/* Filter Bar + Period Breakdown */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div
            role="tablist"
            aria-label="Filter routine by time of day"
            className="inline-flex items-center gap-1 p-1 bg-white border border-slate-200 rounded-xl w-fit"
          >
            {(
              [
                { id: 'all', label: `All Tasks (${stats.totalCount})` },
                { id: 'morning', label: `Morning (${stats.morning.completed}/${stats.morning.total})` },
                {
                  id: 'afternoon',
                  label: `Afternoon (${stats.afternoon.completed}/${stats.afternoon.total})`,
                },
                { id: 'evening', label: `Evening (${stats.evening.completed}/${stats.evening.total})` },
              ] as { id: FilterOption; label: string }[]
            ).map((tab) => {
              const active = filter === tab.id;
              return (
                <button
                  key={tab.id}
                  role="tab"
                  aria-selected={active}
                  type="button"
                  onClick={() => setFilter(tab.id)}
                  className={`px-3.5 py-2 text-xs sm:text-sm font-medium rounded-lg transition-colors whitespace-nowrap tabular-nums ${
                    active
                      ? 'bg-[#0F2942] text-white'
                      : 'text-slate-600 hover:text-[#0F2942] hover:bg-slate-50'
                  }`}
                >
                  {tab.label}
                </button>
              );
            })}
          </div>

          <div className="text-xs text-slate-500">
            Click any routine activity below to mark it complete for today.
          </div>
        </div>

        {/* Main Content Grid: Routine Lists + Daily Summary Sidebar */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Checklist Columns */}
          <div className="lg:col-span-8 space-y-6">
            {visiblePeriods.map((period) => {
              const meta = PERIOD_META[period];
              const periodTasks = ROUTINE_TASKS.filter((t) => t.period === period);
              const periodStats = stats[period];
              const allPeriodDone = periodStats.completed === periodStats.total;

              return (
                <div
                  key={period}
                  className="bg-white rounded-2xl border border-slate-200 overflow-hidden"
                >
                  {/* Period Header */}
                  <div className="px-6 py-5 border-b border-slate-200 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                    <div className="flex items-center gap-3.5">
                      <div
                        className={`w-10 h-10 rounded-xl ${meta.accentBg} flex items-center justify-center shrink-0`}
                      >
                        {meta.icon}
                      </div>
                      <div>
                        <h3 className="font-display text-lg font-bold text-[#0F2942]">
                          {meta.label}
                        </h3>
                        <p className="text-xs text-slate-500">
                          {meta.windowLabel} ·{' '}
                          <span className="tabular-nums font-medium text-slate-700">
                            {periodStats.completed} of {periodStats.total} completed
                          </span>
                        </p>
                      </div>
                    </div>

                    <button
                      type="button"
                      onClick={() => onMarkPeriodComplete(period)}
                      disabled={allPeriodDone}
                      className={`px-3.5 py-2 rounded-lg text-xs font-semibold transition-colors whitespace-nowrap shrink-0 ${
                        allPeriodDone
                          ? 'bg-[#D1FAE5] text-[#059669] cursor-default'
                          : 'bg-slate-100 text-[#0F2942] hover:bg-[#E0F2FE]'
                      }`}
                    >
                      {allPeriodDone ? 'Section Completed' : 'Complete All'}
                    </button>
                  </div>

                  {/* Task Items */}
                  <ul className="divide-y divide-slate-100">
                    {periodTasks.map((task) => {
                      const isDone = stats.completedSet.has(task.id);
                      return (
                        <li key={task.id}>
                          <label
                            htmlFor={`task-${task.id}`}
                            className={`flex items-start gap-4 px-6 py-4 cursor-pointer transition-colors ${
                              isDone ? 'bg-[#D1FAE5]/20 hover:bg-[#D1FAE5]/30' : 'hover:bg-slate-50/80'
                            }`}
                          >
                            <div className="pt-0.5 shrink-0">
                              <input
                                id={`task-${task.id}`}
                                type="checkbox"
                                checked={isDone}
                                onChange={() => onToggleTask(task.id)}
                                className="sr-only"
                              />
                              <span
                                aria-hidden="true"
                                className={`w-6 h-6 rounded-md border flex items-center justify-center transition-colors duration-150 ${
                                  isDone
                                    ? 'bg-[#059669] border-[#059669] text-white'
                                    : 'bg-white border-slate-300 text-transparent hover:border-[#0284C7]'
                                }`}
                              >
                                <Check className="w-4 h-4 stroke-[2.5]" />
                              </span>
                            </div>

                            <div className="flex-1 min-w-0">
                              <div className="flex flex-col sm:flex-row sm:items-baseline sm:justify-between gap-1">
                                <span
                                  className={`text-sm sm:text-base font-semibold transition-colors ${
                                    isDone ? 'line-through text-slate-400' : 'text-[#0F2942]'
                                  }`}
                                >
                                  {task.title}
                                </span>
                                <span className="font-mono text-xs font-medium text-[#0284C7] tabular-nums shrink-0">
                                  {task.timeLabel}
                                </span>
                              </div>
                              <p
                                className={`text-xs sm:text-sm mt-1 leading-relaxed ${
                                  isDone ? 'text-slate-400' : 'text-slate-600'
                                }`}
                              >
                                {task.guidance}
                              </p>
                            </div>
                          </label>
                        </li>
                      );
                    })}
                  </ul>
                </div>
              );
            })}
          </div>

          {/* Daily Completion Summary Panel */}
          <aside className="lg:col-span-4 space-y-6">
            <div className="bg-white rounded-2xl border border-slate-200 p-6 space-y-6">
              <div className="flex items-center justify-between gap-3">
                <h3 className="font-display text-lg font-bold text-[#0F2942]">
                  Daily Completion Summary
                </h3>
                <span className="font-mono text-xs font-semibold text-slate-500 tabular-nums">
                  {state.date}
                </span>
              </div>

              {isFullyComplete ? (
                <div className="rounded-xl bg-[#D1FAE5]/60 border border-[#A7F3D0] p-4 space-y-2">
                  <div className="flex items-center gap-2 text-[#059669] font-semibold text-sm">
                    <CheckCircle2 className="w-5 h-5 shrink-0" />
                    <span>Daily Goal Achieved (100%)</span>
                  </div>
                  <p className="text-xs text-[#065F46] leading-relaxed">
                    You completed all {stats.totalCount} oral care steps today. Your checklist will
                    automatically refresh tomorrow morning.
                  </p>
                </div>
              ) : (
                <div className="rounded-xl bg-[#E0F2FE]/50 border border-[#BAE6FD] p-4 space-y-1.5">
                  <div className="text-sm font-semibold text-[#0F2942]">
                    Keep Going — {stats.remainingCount} Left Today
                  </div>
                  <p className="text-xs text-slate-600 leading-relaxed">
                    Completing both morning and bedtime brushing plus evening flossing delivers the
                    strongest protection against plaque buildup.
                  </p>
                </div>
              )}

              {/* Category Progress Bars */}
              <div className="space-y-4">
                {(['morning', 'afternoon', 'evening'] as RoutinePeriod[]).map((period) => {
                  const meta = PERIOD_META[period];
                  const pStats = stats[period];
                  return (
                    <div key={period} className="space-y-1.5">
                      <div className="flex items-center justify-between text-xs">
                        <span className="font-semibold text-[#0F2942]">{meta.label}</span>
                        <span className="font-mono text-slate-600 tabular-nums">
                          {pStats.completed}/{pStats.total} ({pStats.percentage}%)
                        </span>
                      </div>
                      <div className="h-2 w-full rounded-full bg-slate-100 overflow-hidden">
                        <motion.div
                          className={`h-full w-full origin-left ${meta.barColor}`}
                          initial={{ scaleX: 0 }}
                          animate={{ scaleX: pStats.percentage / 100 }}
                          transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
                        />
                      </div>
                    </div>
                  );
                })}
              </div>

              <div className="pt-4 border-t border-slate-100 space-y-3">
                <div className="text-xs font-semibold text-[#0F2942]">
                  Clinical Preventive Reminder
                </div>
                <p className="text-xs text-slate-600 leading-relaxed">
                  Daily home care works best alongside professional cleanings every 6 months. Need
                  a checkup or hygiene polish?
                </p>
                <button
                  type="button"
                  onClick={() => onNavigate('booking')}
                  className="w-full py-2.5 px-4 rounded-lg bg-[#0284C7] text-white text-sm font-semibold hover:bg-[#0369A1] transition-colors"
                >
                  Schedule Preventive Visit
                </button>
              </div>
            </div>
          </aside>
        </div>
      </div>
    </section>
  );
};
