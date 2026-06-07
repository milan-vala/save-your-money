import { safeDate, toNumber } from "@src/utils/loan-formatters";
import type {
  AmortizationScheduleRow,
  InstallmentConfirmations,
} from "@src/types/loan-types";

const PROMPT_WINDOW_DAYS = 10;

export function isInPromptWindow(
  dueDateStr: string,
  today: Date = new Date()
): boolean {
  const due = safeDate(dueDateStr);
  if (!due) return false;

  const start = new Date(due);
  start.setHours(0, 0, 0, 0);

  const end = new Date(due);
  end.setDate(end.getDate() + PROMPT_WINDOW_DAYS);
  end.setHours(23, 59, 59, 999);

  const current = new Date(today);
  current.setHours(12, 0, 0, 0);

  return current >= start && current <= end;
}

export function hasInstallmentConfirmation(
  confirmations: InstallmentConfirmations | undefined,
  installmentNumber: number
): boolean {
  if (!confirmations) return false;
  return String(installmentNumber) in confirmations;
}

export function findPromptableInstallment(
  schedule: AmortizationScheduleRow[],
  confirmations: InstallmentConfirmations | undefined,
  today: Date = new Date()
): AmortizationScheduleRow | null {
  const candidates = schedule.filter((row) => {
    const installmentNumber = toNumber(row.installment_number);
    if (installmentNumber <= 0) return false;
    if (hasInstallmentConfirmation(confirmations, installmentNumber)) {
      return false;
    }
    return isInPromptWindow(String(row.due_date ?? ""), today);
  });

  if (candidates.length === 0) return null;

  return candidates.sort((a, b) => {
    const aTs = safeDate(String(a.due_date ?? ""))?.getTime() ?? 0;
    const bTs = safeDate(String(b.due_date ?? ""))?.getTime() ?? 0;
    return bTs - aTs;
  })[0];
}

export function isInstallmentPaidByCount(
  row: AmortizationScheduleRow,
  paidInstallments: number
): boolean {
  const installmentNumber = toNumber(row.installment_number);
  return installmentNumber > 0 && installmentNumber <= paidInstallments;
}
