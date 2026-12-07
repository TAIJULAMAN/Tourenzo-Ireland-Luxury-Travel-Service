import { Check, X } from "lucide-react";
import { cn } from "@/lib/utils";
import type { ChecklistItem, FeatureChecklistProps } from "./types";

export type { ChecklistItem, FeatureChecklistProps };

export function FeatureChecklist({
  title = "Good to know",
  items,
  className,
}: FeatureChecklistProps) {
  return (
    <div className={className}>
      {title && (
        <h2 className="text-2xl sm:text-3xl font-extrabold text-gray-900 tracking-tight mb-5">
          {title}
        </h2>
      )}
      <ul className="space-y-3 sm:space-y-3.5">
        {items.map((item, index) => {
          const isIncluded = item.included !== false;
          return (
            <li
              key={index}
              className="flex items-start gap-3 text-sm sm:text-base text-gray-800 leading-snug"
            >
              {isIncluded ? (
                <Check className="w-5 h-5 text-emerald-600 stroke-[2.5] shrink-0 mt-0.5" />
              ) : (
                <X className="w-5 h-5 text-gray-400 stroke-[2.5] shrink-0 mt-0.5" />
              )}
              <span>{item.text}</span>
            </li>
          );
        })}
      </ul>
    </div>
  );
}
