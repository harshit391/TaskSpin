import { scheduleDateError } from "@/lib/timezone";

/**
 * Value and error for an <input type="date"> used to schedule something.
 * A typed impossible date (31/02) leaves the input's value empty with badInput set,
 * so it is reported instead of being read as "no date".
 */
export function readScheduleDateInput(el: HTMLInputElement, todayKey: string): { value: string; error: string | null } {
  if (el.validity.badInput) return { value: "", error: "Not a real date" };
  if (!el.value) return { value: "", error: null };
  return { value: el.value, error: scheduleDateError(el.value, todayKey) };
}
