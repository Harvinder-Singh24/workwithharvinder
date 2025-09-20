import { Button } from '@/components/ui/button';
import { ArrowDown } from 'lucide-react';
import Link from 'next/link';

export function Hero() {
  return (
    <section
      id="hero"
      className="relative w-full h-screen min-h-[700px] flex items-center justify-center bg-muted/40"
    >
      <div className="container flex flex-col items-center justify-center text-center gap-8">
        <div className="animate-in fade-in slide-in-from-bottom-12 duration-1000">
          <p className="text-lg md:text-xl text-primary font-semibold tracking-wide">
            HARVINDER SINGH
          </p>
          <h1 className="mt-2 font-headline text-5xl md:text-7xl lg:text-8xl font-black tracking-tighter">
            AI & Automation
          </h1>
          <p className="mt-4 max-w-2xl mx-auto text-lg md:text-xl text-muted-foreground">
            I help brands go viral and scale operations with AI-powered marketing and automation solutions.
          </p>
        </div>
        <div className="flex gap-4 animate-in fade-in slide-in-from-bottom-16 duration-1000">
          <Button size="lg" asChild>
            <Link href="#contact">Work With Me</Link>
          </Button>
          <Button size="lg" variant="outline" asChild>
            <Link href="#work">See My Work</Link>
          </Button>
        </div>
      </div>
      <div className="absolute bottom-10 left-1/2 -translate-x-1/2">
        <Link href="#about" aria-label="Scroll to about section">
          <ArrowDown className="h-8 w-8 text-muted-foreground/50 animate-bounce" />
        </Link>
      </div>
    </section>
  );
}
