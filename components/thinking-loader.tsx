export function ThinkingLoader() {
  return (
    <div className="flex items-start gap-3 animate-pulse">
      <div className="h-8 w-8 rounded-full bg-green-500 flex items-center justify-center flex-shrink-0">
        <span className="text-xl">🍴</span>
      </div>
      <div className="flex flex-col gap-2 flex-1">
        <div className="text-sm text-green-400 font-medium">
          Running search...
        </div>
        <div className="text-muted-foreground">
          Searching through thousands of restaurants to find the perfect match for your query.
        </div>
      </div>
    </div>
  );
}
