import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from "@/components/ui/carousel";
import { TestimonialCard } from "@/components/site/testimonial-card";
import { testimonials } from "@/content/testimonials";

// hipages auto-generates this text on reviews where the customer confirmed a
// connection but didn't leave free-text feedback — not a real quote, so it's
// excluded here along with other too-thin responses (e.g. "yes").
const AUTO_GENERATED_QUOTE = "Connected with BOT-OGAN, ROMUALDO JR TOMIS and would recommend them";
const featuredTestimonials = testimonials.filter(
  (t) => t.quote !== AUTO_GENERATED_QUOTE && t.quote.length > 20
);

export function TestimonialsCarousel() {
  return (
    <div className="sm:px-12">
      <Carousel opts={{ align: "start" }} className="w-full">
        <CarouselContent>
          {featuredTestimonials.map((testimonial, i) => (
            <CarouselItem key={i} className="sm:basis-1/2 lg:basis-1/3">
              <TestimonialCard
                name={testimonial.name}
                suburb={testimonial.suburb}
                quote={testimonial.quote}
                index={i}
              />
            </CarouselItem>
          ))}
        </CarouselContent>
        <CarouselPrevious className="hidden sm:flex" />
        <CarouselNext className="hidden sm:flex" />
      </Carousel>
    </div>
  );
}
