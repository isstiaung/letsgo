import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";
export const cn = (...i: ClassValue[]) => twMerge(clsx(i));
export const fmtDate = (s?: string | null) => (s ? new Date(s.replace(" ", "T") + "Z").toLocaleString(undefined, { dateStyle: "medium", timeStyle: "short" }) : "");
export const fmtTime = (s?: string | null) => (s ? new Date(s.replace(" ", "T") + "Z").toLocaleTimeString(undefined, { timeStyle: "short" }) : "");
export const fmtDay = (s?: string | null) => (s ? new Date(s.replace(" ", "T") + "Z").toLocaleDateString(undefined, { dateStyle: "medium" }) : "");
