"use client";

import { Badge } from "@/components/ui/badge";

export interface FilterOption {
  id: string;
  label: string;
  icon: string;
}

interface FilterChipsProps {
  options: FilterOption[];
  activeFilters: string[];
  onToggle: (filterId: string) => void;
}

export function FilterChips({ options, activeFilters, onToggle }: FilterChipsProps) {
  return (
    <div className="flex items-center justify-center gap-3 flex-wrap">
      {options.map((filter) => {
        const isActive = activeFilters.includes(filter.id);
        return (
          <Badge
            key={filter.id}
            variant={isActive ? "default" : "secondary"}
            className={`cursor-pointer px-4 py-2 text-sm font-medium transition ${
              isActive
                ? "bg-green-500 hover:bg-green-400 text-black"
                : "bg-muted hover:bg-muted/80"
            }`}
            onClick={() => onToggle(filter.id)}
          >
            <span className="mr-2">{filter.icon}</span>
            <span>{filter.label}</span>
          </Badge>
        );
      })}
    </div>
  );
}
