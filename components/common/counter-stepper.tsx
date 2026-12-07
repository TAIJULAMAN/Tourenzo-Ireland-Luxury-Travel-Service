"use client";

import { Minus, Plus } from "lucide-react";
import { cn } from "@/lib/utils";
import type { CounterStepperProps } from "./types";

export type { CounterStepperProps };

export function CounterStepper({
  value,
  onChange,
  min = 0,
  max = 99,
  step = 1,
  label = "counter",
  size = "md",
  className,
}: CounterStepperProps) {
  const isMin = value <= min;
  const isMax = value >= max;

  const handleDecrease = () => {
    if (!isMin) onChange(Math.max(min, value - step));
  };

  const handleIncrease = () => {
    if (!isMax) onChange(Math.min(max, value + step));
  };

  const buttonSizeClass = size === "sm" ? "w-6 h-6" : "w-7 h-7";
  const iconSizeClass = size === "sm" ? "w-2.5 h-2.5" : "w-3 h-3";

  return (
    <div className={cn("flex items-center gap-3", className)}>
      <button
        type="button"
        onClick={handleDecrease}
        disabled={isMin}
        aria-label={`Decrease ${label}`}
        className={cn(
          buttonSizeClass,
          "rounded-lg border border-gray-200 flex items-center justify-center text-gray-600 hover:bg-gray-50 disabled:opacity-30 disabled:cursor-not-allowed transition-colors cursor-pointer select-none",
        )}
      >
        <Minus className={iconSizeClass} />
      </button>
      <span className="w-4 text-center font-bold text-gray-900 select-none tabular-nums">
        {value}
      </span>
      <button
        type="button"
        onClick={handleIncrease}
        disabled={isMax}
        aria-label={`Increase ${label}`}
        className={cn(
          buttonSizeClass,
          "rounded-lg border border-gray-200 flex items-center justify-center text-gray-600 hover:bg-gray-50 disabled:opacity-30 disabled:cursor-not-allowed transition-colors cursor-pointer select-none",
        )}
      >
        <Plus className={iconSizeClass} />
      </button>
    </div>
  );
}
