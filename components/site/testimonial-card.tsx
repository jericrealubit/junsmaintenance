import { Quote, Star } from "lucide-react";

import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Card, CardContent } from "@/components/ui/card";
import { getAccent } from "@/lib/accent-colors";

type TestimonialCardProps = {
  quote: string;
  name: string;
  suburb: string;
  index?: number;
};

export function TestimonialCard({
  quote,
  name,
  suburb,
  index = 0,
}: TestimonialCardProps) {
  const initials = name
    .split(" ")
    .map((part) => part[0])
    .join("");
  const accent = getAccent(index);

  return (
    <Card className={`h-full shadow-md ${accent.surface}`}>
      <CardContent className="flex h-full flex-col gap-4">
        <Quote className="size-9 text-brand-charcoal/15" fill="currentColor" />
        <div className="flex gap-0.5" aria-hidden="true">
          {Array.from({ length: 5 }).map((_, i) => (
            <Star key={i} className="size-4 fill-brand-orange text-brand-orange" />
          ))}
        </div>
        <p className="text-sm text-muted-foreground">&ldquo;{quote}&rdquo;</p>
        <div className="mt-auto flex items-center gap-3">
          <Avatar>
            <AvatarFallback
              className={`${accent.badge} font-bold text-white`}
            >
              {initials}
            </AvatarFallback>
          </Avatar>
          <div>
            <p className="text-sm font-medium">{name}</p>
            <p className="text-xs text-muted-foreground">{suburb}</p>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}
