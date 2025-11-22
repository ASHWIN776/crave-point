"use client";

import { Textarea } from "@/components/ui/textarea";
import { Button } from "@/components/ui/button";
import { ArrowUp } from "lucide-react";

interface SearchInputProps {
  value: string;
  onChange: (value: string) => void;
  onSubmit?: () => void;
  placeholder?: string;
}

export function SearchInput({
  value,
  onChange,
  onSubmit,
  placeholder = "Italian restaurants in Brooklyn with outdoor seating and good pasta."
}: SearchInputProps) {
  const handleKeyDown = (e: React.KeyboardEvent<HTMLTextAreaElement>) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      if (value.trim() && onSubmit) {
        onSubmit();
      }
    }
  };

  return (
    <div className="relative">
      <Textarea
        value={value}
        onChange={(e) => onChange(e.target.value)}
        onKeyDown={handleKeyDown}
        placeholder={placeholder}
        className="min-h-[120px] resize-none bg-muted border-border text-lg pr-16"
        rows={3}
      />
      <Button
        size="icon"
        onClick={onSubmit}
        disabled={!value.trim()}
        className="absolute bottom-4 right-4 rounded-full bg-green-500 hover:bg-green-400 text-black h-12 w-12 disabled:opacity-50 disabled:cursor-not-allowed"
      >
        <ArrowUp className="h-5 w-5" />
      </Button>
    </div>
  );
}
