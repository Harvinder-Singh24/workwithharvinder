import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { SectionHeader, SectionWrapper } from '../shared/section-wrapper';
import { Instagram, Linkedin, Mail } from 'lucide-react';
import Link from 'next/link';

export function Contact() {
  return (
    <SectionWrapper id="contact">
      <div className="relative bg-card rounded-lg shadow-xl p-8 md:p-12 lg:p-16">
        <SectionHeader title="Let's Build Together" subtitle="Have a project in mind or just want to connect? Drop me a line." />
        <div className="grid lg:grid-cols-2 gap-12 max-w-4xl mx-auto">
          <form className="space-y-4">
            <Input type="text" placeholder="Your Name" required aria-label="Your Name" className="bg-background" />
            <Input type="email" placeholder="Your Email" required aria-label="Your Email" className="bg-background" />
            <Textarea placeholder="Your Message" rows={5} required aria-label="Your Message" className="bg-background" />
            <Button type="submit" size="lg" className="w-full">
              Send Message
            </Button>
          </form>
          <div className="flex flex-col justify-center items-center lg:items-start gap-6">
            <h3 className="font-headline text-2xl font-bold">Or reach out directly</h3>
            <div className="space-y-4 text-lg">
              <Link href="mailto:contact@harvinder.ai" className="flex items-center gap-3 group">
                <Mail className="w-6 h-6 text-primary" />
                <span className="text-muted-foreground group-hover:text-foreground transition-colors">contact@harvinder.ai</span>
              </Link>
              <Link href="https://www.linkedin.com/in/harvindersingh-/" target="_blank" rel="noreferrer" className="flex items-center gap-3 group">
                <Linkedin className="w-6 h-6 text-primary" />
                <span className="text-muted-foreground group-hover:text-foreground transition-colors">Harvinder Singh</span>
              </Link>
              <Link href="https://www.instagram.com/workwithharvinder" target="_blank" rel="noreferrer" className="flex items-center gap-3 group">
                <Instagram className="w-6 h-6 text-primary" />
                <span className="text-muted-foreground group-hover:text-foreground transition-colors">@workwithharvinder</span>
              </Link>
            </div>
          </div>
        </div>
      </div>
    </SectionWrapper>
  );
}
