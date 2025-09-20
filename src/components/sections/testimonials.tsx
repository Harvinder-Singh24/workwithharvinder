"use client";

import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Card, CardContent } from '@/components/ui/card';
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from '@/components/ui/carousel';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import { SectionHeader, SectionWrapper } from '../shared/section-wrapper';

const testimonials = [
  {
    id: 'testimonial-1',
    name: 'Jane Doe',
    title: 'CEO, Luxury Designs',
    quote: "Harvinder's strategies are pure gold. Our Instagram engagement has never been higher, and we've seen a direct impact on sales. Truly a master of his craft.",
  },
  {
    id: 'testimonial-2',
    name: 'John Smith',
    title: 'Founder, E-com Giant',
    quote: "The AI automation system Harvinder built for us has been a game-changer. It's saved us hundreds of hours and unlocked new levels of efficiency.",
  },
  {
    id: 'testimonial-3',
    name: 'Sarah Lee',
    title: 'Marketing Director, Tech Startup',
    quote: 'Working with Harvinder was a pleasure. He is not only an expert in marketing but also a great communicator who truly understands client needs.',
  },
];

export function Testimonials() {
  return (
    <SectionWrapper id="testimonials">
      <SectionHeader title="What My Clients Say" subtitle="Credibility is earned. Here's what people I've worked with have to say." />
      <Carousel
        opts={{
          align: 'start',
          loop: true,
        }}
        className="w-full max-w-5xl mx-auto"
      >
        <CarouselContent>
          {testimonials.map((testimonial) => {
            const image = PlaceHolderImages.find((img) => img.id === testimonial.id);
            return (
              <CarouselItem key={testimonial.id} className="md:basis-1/2 lg:basis-1/3">
                <div className="p-4">
                  <Card className="h-full bg-card shadow-sm">
                    <CardContent className="flex flex-col items-center text-center p-8 gap-6">
                      <p className="text-lg italic text-foreground">
                        "{testimonial.quote}"
                      </p>
                      <div className="flex items-center gap-4 mt-auto">
                        <Avatar>
                          {image && <AvatarImage src={image.imageUrl} alt={testimonial.name} data-ai-hint={image.imageHint} />}
                          <AvatarFallback>{testimonial.name.charAt(0)}</AvatarFallback>
                        </Avatar>
                        <div>
                          <p className="font-bold">{testimonial.name}</p>
                          <p className="text-sm text-muted-foreground">{testimonial.title}</p>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                </div>
              </CarouselItem>
            );
          })}
        </CarouselContent>
        <CarouselPrevious className="hidden xl:inline-flex" />
        <CarouselNext className="hidden xl:inline-flex" />
      </Carousel>
    </SectionWrapper>
  );
}
