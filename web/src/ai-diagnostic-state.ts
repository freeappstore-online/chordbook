import type { ValidationDetails } from "./ai-validation";
const UUID = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;

export interface LookupViewContext { source: "standard" | "catalog" | "saved" | "unprepared" | "unknown"; lessonVersion?: string; shift?: number; rate?: number; pulse?: number }
export interface DiagnosticContext {
  build: string; prompt: string; protocol: string; validation: string; source: "standard" | "catalog" | "saved" | "unprepared" | "unknown"; lesson: string;
  cueOnly?: boolean; wordCues?: boolean; onsetAnchorCount?: number;
  occurrences?: number; ticks?: number; pulse?: number; pickup?: number; bpm?: number; capo?: number; key?: string;
  meters?: string[]; metersComplete?: boolean; shift?: number; rate?: number; displayedPulse?: number;
}
export interface DiagnosticAttempt { version: 1; attemptId: string; history: "new" | "legacy"; context: DiagnosticContext; sequence: number; seen: string[]; taskId?: string; receiptId?: string; receiptState?: "recorded" | "quota_limited" | "unavailable" | "unattributed"; saveAttempt?: number }
export interface LookupDiagnostics { attempt: DiagnosticAttempt; owner: string; canRecord?: () => boolean }
export interface DiagnosticFields extends ValidationDetails { code?: string; category?: string; status?: string; saveAttempt?: number; httpStatus?: number }
export function validDiagnosticAttempt(value: unknown): value is DiagnosticAttempt {
  const a = value as DiagnosticAttempt | null;
  return !!a && a.version === 1 && UUID.test(a.attemptId) && ["new", "legacy"].includes(a.history) &&
    !!a.context && typeof a.context === "object" && typeof a.context.build === "string" && typeof a.context.prompt === "string" && typeof a.context.protocol === "string" && typeof a.context.validation === "string" && typeof a.context.source === "string" && typeof a.context.lesson === "string" &&
    Number.isSafeInteger(a.sequence) && a.sequence >= 0 && Array.isArray(a.seen) && a.seen.length <= 32 && a.seen.every(key => typeof key === "string" && key.length < 80) &&
    (a.taskId === undefined || typeof a.taskId === "string" && a.taskId.length <= 200) && (a.receiptId === undefined || typeof a.receiptId === "string" && UUID.test(a.receiptId)) &&
    (a.receiptState === undefined || ["recorded", "quota_limited", "unavailable", "unattributed"].includes(a.receiptState)) &&
    (a.saveAttempt === undefined || Number.isSafeInteger(a.saveAttempt) && a.saveAttempt >= 0);
}

export type AIImportSaveResult = boolean | { failed: "account_changed" | "empty_draft" | "storage_read" | "changed" | "storage_write" };
