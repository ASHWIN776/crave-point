import Image from "next/image";

export interface RestaurantResult {
  id: string;
  name: string;
  cuisine: string;
  location: string;
  rating: number;
  imageUrl: string;
  relevanceScore: number; // 1-3 (number of dots)
  thinking: {
    points: Array<{
      text: string;
      highlights: string[]; // Words/phrases to highlight
    }>;
  };
}

interface RestaurantTableResultProps {
  restaurant: RestaurantResult;
}

function ScoreDots({ score }: { score: number }) {
  return (
    <div className="flex flex-col-reverse items-center gap-1">
      {[1, 2, 3].map((dot) => (
        <div
          key={dot}
          className={`h-2 w-2 rounded-full ${
            dot <= score ? "bg-green-500" : "bg-muted"
          }`}
        />
      ))}
    </div>
  );
}

function ThinkingText({ text, highlights }: { text: string; highlights: string[] }) {
  if (highlights.length === 0) {
    return <span>{text}</span>;
  }

  // Create a regex to match all highlight phrases
  const pattern = new RegExp(`(${highlights.map(h => h.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')).join('|')})`, 'gi');
  const parts = text.split(pattern);

  return (
    <span>
      {parts.map((part, index) => {
        const isHighlight = highlights.some(h => h.toLowerCase() === part.toLowerCase());
        return isHighlight ? (
          <mark key={index} className="bg-green-500/20 text-green-400 px-1 rounded">
            {part}
          </mark>
        ) : (
          <span key={index}>{part}</span>
        );
      })}
    </span>
  );
}

export function RestaurantTableResult({ restaurant }: RestaurantTableResultProps) {
  return (
    <div className="grid grid-cols-[auto_1fr_auto_2fr] gap-6 py-6 border-b border-border items-start">
      {/* Restaurant Image */}
      <div className="w-12 h-12 rounded-full overflow-hidden bg-muted flex-shrink-0">
        <Image
          src={restaurant.imageUrl}
          alt={restaurant.name}
          width={48}
          height={48}
          className="w-full h-full object-cover"
        />
      </div>

      {/* Restaurant Name & Info */}
      <div className="flex flex-col gap-1">
        <div className="font-semibold text-base">{restaurant.name}</div>
        <div className="text-sm text-muted-foreground">
          {restaurant.cuisine}
        </div>
        <div className="text-sm text-muted-foreground">{restaurant.location}</div>
        <div className="flex items-center gap-1 text-sm mt-1">
          <span>⭐</span>
          <span className="font-medium">{restaurant.rating}</span>
        </div>
      </div>

      {/* Score Column */}
      <div className="flex flex-col items-center gap-2 pt-1">
        <div className="text-xs text-muted-foreground">Score</div>
        <ScoreDots score={restaurant.relevanceScore} />
      </div>

      {/* Thinking Column */}
      <div className="flex flex-col gap-2">
        {restaurant.thinking.points.map((point, index) => (
          <div key={index} className="text-sm text-muted-foreground leading-relaxed flex gap-2">
            <span className="flex-shrink-0">•</span>
            <div>
              <ThinkingText text={point.text} highlights={point.highlights} />
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
