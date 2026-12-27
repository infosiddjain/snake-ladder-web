"use client";

import { useSyncExternalStore } from "react";
import { addResult, DailyRecord, DailyResult, EMPTY_RECORD, getDayNumber } from "./daily";

// Daily Climb progress, kept in this browser only.
const KEY = "snakes-ladders:daily";

let record = EMPTY_RECORD;
let loaded = false;
const listeners = new Set<() => void>();

const load = () => {
  if (!loaded) {
    loaded = true;
    try {
      const raw = localStorage.getItem(KEY);
      record = raw ? { ...EMPTY_RECORD, ...JSON.parse(raw) } : EMPTY_RECORD;
    } catch {
      // Blocked storage: progress lasts for this visit.
    }
  }
  return record;
};

export const saveResult = (day: number, result: DailyResult) => {
  record = addResult(load(), day, result);
  try {
    localStorage.setItem(KEY, JSON.stringify(record));
  } catch {
    // Still counts for this visit.
  }
  listeners.forEach((listener) => listener());
};

const subscribe = (listener: () => void) => {
  listeners.add(listener);
  return () => {
    listeners.delete(listener);
  };
};

export const useDailyRecord = (): DailyRecord =>
  useSyncExternalStore(subscribe, load, () => EMPTY_RECORD);

const subscribeToDay = (listener: () => void) => {
  document.addEventListener("visibilitychange", listener);
  return () => document.removeEventListener("visibilitychange", listener);
};

/** Today's puzzle number in the visitor's timezone; null while prerendering. */
export const useToday = (): number | null =>
  useSyncExternalStore<number | null>(subscribeToDay, getDayNumber, () => null);
