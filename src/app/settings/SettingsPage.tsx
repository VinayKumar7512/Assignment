"use client";

import { useState } from "react";
import { motion, useReducedMotion } from "framer-motion";
import {
  User,
  Bell,
  Palette,
  Save,
  Check,
  Mail,
  Loader2,
} from "lucide-react";
import { useTheme } from "next-themes";
import { staggerContainer, fadeUp } from "@/lib/animations";
import { createClient } from "@/lib/supabase/client";
import type { StudentSettings } from "@/types/database";
import { BentoCard } from "@/components/dashboard/BentoCard";

interface SettingsPageProps {
  settings: StudentSettings;
}

export function SettingsPage({ settings: initialSettings }: SettingsPageProps) {
  const shouldReduceMotion = useReducedMotion();
  const { theme: activeTheme, setTheme } = useTheme();
  const [settings, setSettings] = useState(initialSettings);
  const [isSaving, setIsSaving] = useState(false);
  const [saveSuccess, setSaveSuccess] = useState(false);
  const [saveError, setSaveError] = useState("");

  const handleSave = async () => {
    setIsSaving(true);
    setSaveSuccess(false);
    setSaveError("");

    try {
      const supabase = createClient();

      const settingsPayload = {
        student_name: settings.student_name,
        email: settings.email,
        notifications_enabled: settings.notifications_enabled,
        email_digest: settings.email_digest,
        theme: settings.theme,
        language: settings.language,
        updated_at: new Date().toISOString(),
      };

      if (settings.id) {
        const { error } = await (supabase
          .from("student_settings") as ReturnType<typeof supabase.from>)
          .update(settingsPayload)
          .eq("id", settings.id);

        if (error) throw error;
      } else {
        const { data, error } = await (supabase
          .from("student_settings") as ReturnType<typeof supabase.from>)
          .insert(settingsPayload)
          .select()
          .single();

        if (error) throw error;
        if (data) setSettings(data as StudentSettings);
      }

      setSaveSuccess(true);
      setTimeout(() => setSaveSuccess(false), 3000);
    } catch (err) {
      setSaveError(err instanceof Error ? err.message : "Failed to save settings");
      setTimeout(() => setSaveError(""), 5000);
    } finally {
      setIsSaving(false);
    }
  };

  const updateField = <K extends keyof StudentSettings>(key: K, value: StudentSettings[K]) => {
    setSettings((prev) => ({ ...prev, [key]: value }));
  };

  return (
    <div className="p-4 sm:p-6 lg:p-8 max-w-3xl">
      <div className="mb-8">
        <h1 className="text-2xl sm:text-3xl font-bold text-slate-900 dark:text-white mb-2">
          Settings
        </h1>
        <p className="text-slate-600 dark:text-slate-400 text-sm">
          Manage your profile and preferences
        </p>
      </div>

      <motion.div
        variants={shouldReduceMotion ? undefined : staggerContainer}
        initial={shouldReduceMotion ? undefined : "hidden"}
        animate="visible"
        className="space-y-6"
      >
        <motion.div variants={shouldReduceMotion ? undefined : fadeUp}>
          <BentoCard>
            <div className="flex items-center gap-2 mb-6">
              <User className="h-5 w-5 text-blue-400" />
              <h2 className="text-base font-semibold text-slate-900 dark:text-white">Profile</h2>
            </div>

            <div className="space-y-4">
              <div>
                <label htmlFor="settings-name" className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-1.5">
                  Display Name
                </label>
                <input
                  id="settings-name"
                  type="text"
                  value={settings.student_name}
                  onChange={(e) => updateField("student_name", e.target.value)}
                  className="w-full px-4 py-2.5 rounded-xl bg-slate-100/50 dark:bg-slate-800/50 border border-slate-300 dark:border-slate-700/50 text-slate-800 dark:text-slate-200 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-colors"
                />
              </div>

              <div>
                <label htmlFor="settings-email" className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-1.5">
                  Email Address
                </label>
                <div className="relative">
                  <Mail className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-500 dark:text-slate-400" />
                  <input
                    id="settings-email"
                    type="email"
                    value={settings.email}
                    onChange={(e) => updateField("email", e.target.value)}
                    className="w-full pl-10 pr-4 py-2.5 rounded-xl bg-slate-100/50 dark:bg-slate-800/50 border border-slate-300 dark:border-slate-700/50 text-slate-800 dark:text-slate-200 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-colors"
                  />
                </div>
              </div>
            </div>
          </BentoCard>
        </motion.div>

        <motion.div variants={shouldReduceMotion ? undefined : fadeUp}>
          <BentoCard>
            <div className="flex items-center gap-2 mb-6">
              <Bell className="h-5 w-5 text-blue-400" />
              <h2 className="text-base font-semibold text-slate-900 dark:text-white">Notifications</h2>
            </div>

            <div className="space-y-5">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-slate-800 dark:text-slate-200">Push Notifications</p>
                  <p className="text-xs text-slate-500 dark:text-slate-400">Receive reminders and streak alerts</p>
                </div>
                <button
                  onClick={() => updateField("notifications_enabled", !settings.notifications_enabled)}
                  aria-label="Toggle notifications"
                  className={`relative inline-flex h-6 w-11 items-center rounded-full transition-colors duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 ${
                    settings.notifications_enabled ? "bg-blue-600" : "bg-slate-200 dark:bg-slate-700"
                  }`}
                >
                  <span
                    className={`inline-block h-4 w-4 transform rounded-full bg-white transition-transform duration-200 ${
                      settings.notifications_enabled ? "translate-x-6" : "translate-x-1"
                    }`}
                  />
                </button>
              </div>

              <div>
                <p className="text-sm font-medium text-slate-800 dark:text-slate-200 mb-2">Email Digest</p>
                <div className="flex gap-2">
                  {(["daily", "weekly", "monthly", "never"] as const).map((option) => (
                    <button
                      key={option}
                      onClick={() => updateField("email_digest", option)}
                      className={`px-4 py-2 rounded-xl text-sm font-medium transition-all duration-200 ${
                        settings.email_digest === option
                          ? "bg-blue-600 text-slate-900 dark:text-white shadow-lg shadow-blue-500/20"
                          : "bg-slate-100/50 dark:bg-slate-800/50 border border-slate-300 dark:border-slate-700/50 text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-slate-200"
                      }`}
                    >
                      {option.charAt(0).toUpperCase() + option.slice(1)}
                    </button>
                  ))}
                </div>
              </div>
            </div>
          </BentoCard>
        </motion.div>


        <motion.div variants={shouldReduceMotion ? undefined : fadeUp}>
          <BentoCard>
            <div className="flex items-center gap-2 mb-6">
              <Palette className="h-5 w-5 text-blue-400" />
              <h2 className="text-base font-semibold text-slate-900 dark:text-white dark:text-slate-900">Appearance</h2>
            </div>

            <div className="space-y-5">
              <div>
                <p className="text-sm font-medium text-slate-800 dark:text-slate-200 mb-2">Theme</p>
                <div className="flex gap-2">
                  {(["dark", "light", "system"] as const).map((themeOption) => (
                    <button
                      key={themeOption}
                      onClick={() => {
                        setTheme(themeOption);
                        updateField("theme", themeOption);
                      }}
                      className={`px-4 py-2 rounded-xl text-sm font-medium transition-all duration-200 ${
                        activeTheme === themeOption || settings.theme === themeOption
                          ? "bg-blue-600 text-slate-900 dark:text-white shadow-lg shadow-blue-500/20"
                          : "bg-slate-100/50 dark:bg-slate-800/50 border border-slate-300 dark:border-slate-700/50 text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-slate-200"
                      }`}
                    >
                      {themeOption.charAt(0).toUpperCase() + themeOption.slice(1)}
                    </button>
                  ))}
                </div>
              </div>
            </div>
          </BentoCard>
        </motion.div>

        <motion.div variants={shouldReduceMotion ? undefined : fadeUp}>
          <div className="flex items-center gap-4">
            <button
              onClick={handleSave}
              disabled={isSaving}
              id="save-settings-btn"
              className="inline-flex items-center gap-2 px-6 py-2.5 rounded-xl bg-blue-600 hover:bg-blue-500 disabled:opacity-50 disabled:cursor-not-allowed text-slate-900 dark:text-white text-sm font-medium transition-all duration-200 shadow-lg shadow-blue-500/20 hover:shadow-blue-500/30 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 focus-visible:ring-offset-2 focus-visible:ring-offset-slate-950"
            >
              {isSaving ? (
                <Loader2 className="h-4 w-4 animate-spin" />
              ) : saveSuccess ? (
                <Check className="h-4 w-4" />
              ) : (
                <Save className="h-4 w-4" />
              )}
              {isSaving ? "Saving..." : saveSuccess ? "Saved!" : "Save Changes"}
            </button>

            {saveError && (
              <p className="text-sm text-red-400">{saveError}</p>
            )}
          </div>
        </motion.div>
      </motion.div>
    </div>
  );
}
