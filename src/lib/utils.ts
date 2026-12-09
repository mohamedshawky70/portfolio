import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";

/** Merge conditional class names and resolve Tailwind conflicts. */
export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

/** Two-digit index used in numbered lists ("01", "02", ...). */
export function pad(index: number) {
  return String(index).padStart(2, "0");
}
