"use client";

import { toast } from "sonner";

/** @deprecated Import `toast` from `@rinci-labs/ui` directly instead. */
export function useToast(): { toast: typeof toast } {
  return { toast };
}
