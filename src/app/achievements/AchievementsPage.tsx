"use client";

import { motion, useReducedMotion } from "framer-motion";
import { Trophy, Lock, Sparkles, Star } from "lucide-react";
import { staggerContainer, fadeUp } from "@/lib/animations";
import type { Achievement } from "@/types/database";
import { DynamicIcon } from "@/components/ui/DynamicIcon";
import { BentoCard } from "@/components/dashboard/BentoCard";

interface AchievementsPageProps {
  achievements: Achievement[];
  totalXp: number;
}

export function AchievementsPage({ achievements, totalXp }: AchievementsPageProps) {
  const shouldReduceMotion = useReducedMotion();

  const unlockedCount = achievements.filter((a) => a.unlocked).length;
  const totalXpFromAchievements = achievements
    .filter((a) => a.unlocked)
    .reduce((sum, a) => sum + a.xp_reward, 0);

  return (
    <div className="p-4 sm:p-6 lg:p-8">
      <div className="mb-8">
        <h1 className="text-2xl sm:text-3xl font-bold text-slate-900 dark:text-white mb-2">
          Achievements
        </h1>
        <p className="text-slate-600 dark:text-slate-400 text-sm">
          Earn badges and XP as you reach learning milestones
        </p>
      </div>

      <motion.div
        variants={shouldReduceMotion ? undefined : staggerContainer}
        initial={shouldReduceMotion ? undefined : "hidden"}
        animate="visible"
        className="space-y-6"
      >
        <motion.div
          variants={shouldReduceMotion ? undefined : fadeUp}
          className="grid grid-cols-1 sm:grid-cols-3 gap-4"
        >
          <BentoCard className="!p-5">
            <div className="flex items-center gap-3">
              <div className="flex items-center justify-center h-11 w-11 rounded-xl bg-amber-500/10 border border-amber-500/10">
                <Trophy className="h-5 w-5 text-amber-400" />
              </div>
              <div>
                <p className="text-2xl font-bold text-slate-900 dark:text-white">
                  {unlockedCount}/{achievements.length}
                </p>
                <p className="text-xs text-slate-600 dark:text-slate-400">Badges Earned</p>
              </div>
            </div>
          </BentoCard>

          <BentoCard className="!p-5">
            <div className="flex items-center gap-3">
              <div className="flex items-center justify-center h-11 w-11 rounded-xl bg-sky-500/10 border border-sky-500/10">
                <Sparkles className="h-5 w-5 text-sky-400" />
              </div>
              <div>
                <p className="text-2xl font-bold text-slate-900 dark:text-white">{totalXp.toLocaleString()}</p>
                <p className="text-xs text-slate-600 dark:text-slate-400">Total XP</p>
              </div>
            </div>
          </BentoCard>

          <BentoCard className="!p-5">
            <div className="flex items-center gap-3">
              <div className="flex items-center justify-center h-11 w-11 rounded-xl bg-green-500/10 border border-green-500/10">
                <Star className="h-5 w-5 text-green-400" />
              </div>
              <div>
                <p className="text-2xl font-bold text-slate-900 dark:text-white">
                  {totalXpFromAchievements.toLocaleString()}
                </p>
                <p className="text-xs text-slate-600 dark:text-slate-400">XP from Badges</p>
              </div>
            </div>
          </BentoCard>
        </motion.div>

        {unlockedCount > 0 && (
          <div>
            <h2 className="text-lg font-semibold text-slate-900 dark:text-white mb-4 flex items-center gap-2">
              <Trophy className="h-5 w-5 text-amber-400" />
              Unlocked
            </h2>
            <motion.div
              variants={shouldReduceMotion ? undefined : staggerContainer}
              initial={shouldReduceMotion ? undefined : "hidden"}
              animate="visible"
              className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4"
            >
              {achievements
                .filter((a) => a.unlocked)
                .map((achievement) => (
                  <motion.div key={achievement.id} variants={shouldReduceMotion ? undefined : fadeUp}>
                    <BentoCard className="min-h-[200px] flex flex-col items-center text-center relative overflow-hidden">
                      <div className="absolute inset-0 bg-gradient-to-b from-amber-500/5 to-transparent pointer-events-none" />

                      <div className="relative z-10 flex flex-col items-center">
                        <div className="flex items-center justify-center h-16 w-16 rounded-2xl bg-gradient-to-br from-amber-500/20 to-orange-500/20 border border-amber-500/20 mb-4">
                          <DynamicIcon
                            name={achievement.icon_name}
                            className="h-8 w-8 text-amber-400"
                          />
                        </div>

                        <h3 className="text-base font-semibold text-slate-900 dark:text-white mb-1">
                          {achievement.title}
                        </h3>
                        <p className="text-xs text-slate-600 dark:text-slate-400 mb-3 leading-relaxed">
                          {achievement.description}
                        </p>

                        <div className="flex items-center gap-1.5 px-3 py-1 rounded-full bg-amber-500/10 border border-amber-500/20">
                          <Sparkles className="h-3.5 w-3.5 text-amber-400" />
                          <span className="text-xs font-semibold text-amber-300">
                            +{achievement.xp_reward} XP
                          </span>
                        </div>

                        {achievement.unlocked_at && (
                          <p className="text-[10px] text-slate-500 dark:text-slate-400 mt-3">
                            Earned{" "}
                            {new Date(achievement.unlocked_at).toLocaleDateString("en-US", {
                              month: "short",
                              day: "numeric",
                              year: "numeric",
                            })}
                          </p>
                        )}
                      </div>
                    </BentoCard>
                  </motion.div>
                ))}
            </motion.div>
          </div>
        )}

        {achievements.filter((a) => !a.unlocked).length > 0 && (
          <div>
            <h2 className="text-lg font-semibold text-slate-900 dark:text-white mb-4 flex items-center gap-2">
              <Lock className="h-5 w-5 text-slate-600 dark:text-slate-400" />
              Locked
            </h2>
            <motion.div
              variants={shouldReduceMotion ? undefined : staggerContainer}
              initial={shouldReduceMotion ? undefined : "hidden"}
              animate="visible"
              className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4"
            >
              {achievements
                .filter((a) => !a.unlocked)
                .map((achievement) => (
                  <motion.div key={achievement.id} variants={shouldReduceMotion ? undefined : fadeUp}>
                    <BentoCard className="min-h-[200px] flex flex-col items-center text-center opacity-60">
                      <div className="flex items-center justify-center h-16 w-16 rounded-2xl bg-slate-100/50 dark:bg-slate-800/50 border border-slate-300 dark:border-slate-700/30 mb-4">
                        <DynamicIcon
                          name={achievement.icon_name}
                          className="h-8 w-8 text-slate-500 dark:text-slate-400"
                        />
                      </div>

                      <h3 className="text-base font-semibold text-slate-700 dark:text-slate-300 mb-1">
                        {achievement.title}
                      </h3>
                      <p className="text-xs text-slate-500 dark:text-slate-400 mb-3 leading-relaxed">
                        {achievement.description}
                      </p>

                      <div className="flex items-center gap-1.5 px-3 py-1 rounded-full bg-slate-100/50 dark:bg-slate-800/50 border border-slate-300 dark:border-slate-700/30">
                        <Lock className="h-3.5 w-3.5 text-slate-500 dark:text-slate-400" />
                        <span className="text-xs font-semibold text-slate-500 dark:text-slate-400">
                          +{achievement.xp_reward} XP
                        </span>
                      </div>
                    </BentoCard>
                  </motion.div>
                ))}
            </motion.div>
          </div>
        )}

        {achievements.length === 0 && (
          <motion.div variants={shouldReduceMotion ? undefined : fadeUp}>
            <BentoCard className="min-h-[200px] flex items-center justify-center">
              <div className="text-center">
                <Trophy className="h-12 w-12 text-slate-600 mx-auto mb-3" />
                <h3 className="text-lg font-semibold text-slate-700 dark:text-slate-300 mb-1">
                  No achievements yet
                </h3>
                <p className="text-sm text-slate-500 dark:text-slate-400">
                  Start learning to earn your first badge!
                </p>
              </div>
            </BentoCard>
          </motion.div>
        )}
      </motion.div>
    </div>
  );
}
