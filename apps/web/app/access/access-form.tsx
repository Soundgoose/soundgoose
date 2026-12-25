"use client";

import { useActionState, useState } from "react";
import { motion, useReducedMotion } from "motion/react";
import { unlockGateway, type UnlockState } from "./actions";

interface AccessFormProps {
  nextPath: string;
}

const initialState: UnlockState = {};

export function AccessForm({ nextPath }: AccessFormProps) {
  const [state, formAction, isPending] = useActionState(
    unlockGateway,
    initialState,
  );
  const [showPasscode, setShowPasscode] = useState(false);
  const shouldReduceMotion = useReducedMotion();

  return (
    <motion.form
      action={formAction}
      className="space-y-5"
      noValidate
      key={state.error ? `err-${state.error}` : "ok"}
      initial={
        state.error && !shouldReduceMotion ? { x: -6 } : undefined
      }
      animate={
        state.error && !shouldReduceMotion ? { x: 0 } : undefined
      }
      transition={{ type: "spring", stiffness: 600, damping: 18 }}
    >
      <input type="hidden" name="next" value={nextPath} />

      <div className="space-y-2">
        <label
          htmlFor="gateway-passcode"
          className="block text-sm font-semibold text-ink"
        >
          Team passcode
        </label>
        <div className="relative">
          <input
            id="gateway-passcode"
            name="passcode"
            type={showPasscode ? "text" : "password"}
            autoComplete="current-password"
            autoFocus
            required
            disabled={isPending}
            placeholder="Enter passcode"
            className="min-h-[48px] w-full rounded-lg border border-border-token bg-surface px-4 pr-20 text-base text-ink placeholder:text-ink-muted/70 transition-colors focus:border-signal focus:outline-none"
          />
          <button
            type="button"
            onClick={() => setShowPasscode((prev) => !prev)}
            aria-label={showPasscode ? "Hide passcode" : "Show passcode"}
            className="absolute top-1/2 right-2 -translate-y-1/2 rounded-md px-2.5 py-1.5 text-xs font-semibold text-action-link transition-opacity hover:opacity-80"
          >
            {showPasscode ? "Hide" : "Show"}
          </button>
        </div>
      </div>

      {state.error && (
        <motion.p
          role="alert"
          initial={shouldReduceMotion ? false : { opacity: 0, y: -4 }}
          animate={{ opacity: 1, y: 0 }}
          className="rounded-lg border border-status-review/40 bg-status-review/10 px-4 py-3 text-sm font-medium text-status-review"
        >
          {state.error}
        </motion.p>
      )}

      <button
        type="submit"
        disabled={isPending}
        className="inline-flex min-h-[48px] w-full items-center justify-center rounded-lg bg-action-btn px-6 text-base font-semibold text-white transition-all duration-200 hover:bg-action-btn-hover active:scale-[0.99] disabled:opacity-65"
      >
        {isPending ? "Verifying..." : "Continue"}
      </button>
    </motion.form>
  );
}
