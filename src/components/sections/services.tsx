import { Card, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import {
  BrainCircuit,
  Clapperboard,
  Instagram,
  Linkedin,
  Users,
} from 'lucide-react';
import { SectionHeader, SectionWrapper } from '../shared/section-wrapper';

const services = [
  {
    icon: <Instagram className="w-8 h-8 text-primary" />,
    title: 'Instagram Growth & Viral Strategies',
    description: 'Proven methods to skyrocket your Instagram presence, create viral content, and build a loyal community.',
  },
  {
    icon: <Users className="w-8 h-8 text-primary" />,
    title: 'Social Media Management',
    description: 'Comprehensive management of your social channels to ensure consistent growth and engagement.',
  },
  {
    icon: <BrainCircuit className="w-8 h-8 text-primary" />,
    title: 'AI Automation',
    description: 'Custom AI agents, automated workflows, and intelligent content systems to boost efficiency and innovation.',
  },
  {
    icon: <Clapperboard className="w-8 h-8 text-primary" />,
    title: 'Video Editing & Creative Direction',
    description: 'High-impact video content that captures attention and tells your brand\'s story effectively.',
  },
  {
    icon: <Linkedin className="w-8 h-8 text-primary" />,
    title: 'LinkedIn Outreach & Lead Generation',
    description: 'Strategic outreach campaigns on LinkedIn to connect with key decision-makers and generate qualified leads.',
  },
];

export function Services() {
  return (
    <SectionWrapper id="services">
      <SectionHeader title="What I Offer" subtitle="A suite of services to help your brand dominate the digital space." />
      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
        {services.map((service, index) => (
          <Card key={index} className="bg-card border-border/60 hover:border-primary/50 hover:shadow-lg transition-all duration-300">
            <CardHeader>
              <div className="mb-4">{service.icon}</div>
              <CardTitle className="font-headline text-2xl">{service.title}</CardTitle>
              <CardDescription className="pt-2 text-muted-foreground">{service.description}</CardDescription>
            </CardHeader>
          </Card>
        ))}
      </div>
    </SectionWrapper>
  );
}
