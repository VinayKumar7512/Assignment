"use client";

import { useMemo } from "react";
import { Activity } from "lucide-react";
import { BentoCard } from "./BentoCard";
import type { ActivityLog } from "@/types/database";

interface ActivityTileProps {
  activityLogs: ActivityLog[];
}

function getIntensity(minutes: number): number {
  if (minutes === 0) return 0;
  if (minutes <= 15) return 1;
  if (minutes <= 45) return 2;
  if (minutes <= 90) return 3;
  return 4;
}

const intensityColors = [
  "bg-slate-100/40 dark:bg-slate-800/40",
  "bg-blue-900/60",
  "bg-blue-700/70",
  "bg-blue-500/80",
  "bg-blue-400",
];

export function ActivityTile({ activityLogs }: ActivityTileProps) {
  const weeks = 52;

  const activityData = useMemo(() => {
    const dateMap = new Map<string, number>();
    activityLogs.forEach((log) => {
      dateMap.set(log.activity_date, log.minutes_spent);
    });

    const data: number[] = [];
    const today = new Date();
    for (let i = 363; i >= 0; i--) {
      const date = new Date(today);
      date.setDate(date.getDate() - i);
      const dateStr = date.toISOString().split("T")[0];
      const minutes = dateMap.get(dateStr) ?? 0;
      data.push(getIntensity(minutes));
    }
    return data;
  }, [activityLogs]);

  return (
    <BentoCard className="col-span-1 md:col-span-2 lg:col-span-4 min-h-[200px]">
      <section>
        <div className="flex items-center gap-2 mb-4">
          <Activity className="h-5 w-5 text-blue-400" />
          <h2 className="text-base font-semibold text-slate-900 dark:text-white">
            Learning Activity
          </h2>
          <span className="ml-auto text-xs text-slate-500 dark:text-slate-400">Last 12 months</span>
        </div>

        <div className="overflow-x-auto pb-2">
          <div
            className="grid gap-[3px]"
            style={{
              gridTemplateColumns: `repeat(${weeks}, 1fr)`,
              gridTemplateRows: "repeat(7, 1fr)",
              gridAutoFlow: "column",
            }}
            role="img"
            aria-label="Activity heatmap"
          >
            {activityData.map((level, i) => (
              <div
                key={i}
                className={`w-3 h-3 sm:w-3.5 sm:h-3.5 rounded-sm ${intensityColors[level]} transition-colors`}
                title={`Level: ${level}`}
              />
            ))}
          </div>
        </div>

        <div className="flex items-center gap-1.5 mt-3 justify-end">
          <span className="text-[10px] text-slate-500 dark:text-slate-400 mr-1">Less</span>
          {intensityColors.map((color, i) => (
            <div
              key={i}
              className={`w-3 h-3 rounded-sm ${color}`}
            />
          ))}
          <span className="text-[10px] text-slate-500 dark:text-slate-400 ml-1">More</span>
        </div>
      </section>
    </BentoCard>
  );
}
