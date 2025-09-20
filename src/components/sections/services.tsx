import { Card, CardHeader, CardTitle, CardDescription, CardContent } from '@/components/ui/card';
import {
  BrainCircuit,
  Clapperboard,
  Instagram,
  Linkedin,
  Users,
  Megaphone,
} from 'lucide-react';
import { SectionHeader, SectionWrapper } from '../shared/section-wrapper';

const services = [
  {
    icon: <BrainCircuit className="w-8 h-8 text-primary" />,
    title: 'AI Automation',
    description: 'Custom AI agents, automated workflows, and intelligent content systems to boost efficiency and innovation.',
  },
  {
    icon: <Megaphone className="w-8 h-8 text-primary" />,
    title: 'Growth Marketing',
    description: 'Data-driven strategies to skyrocket your online presence, create viral content, and build a loyal community.',
  },
  {
    icon: <Instagram className="w-8 h-8 text-primary" />,
    title: 'Social Media Management',
    description: 'Comprehensive management of your social channels to ensure consistent growth and engagement.',
  },
  {
    icon: <Linkedin className="w-8 h-8 text-primary" />,
    title: 'LinkedIn Outreach',
    description: 'Strategic outreach campaigns on LinkedIn to connect with key decision-makers and generate qualified leads.',
  },
  {
    icon: <Clapperboard className="w-8 h-8 text-primary" />,
    title: 'Video Content',
    description: 'High-impact video content that captures attention and tells your brand\'s story effectively.',
  },
  {
    icon: <Users className="w-8 h-8 text-primary" />,
    title: 'SaaS & E-commerce',
    description: 'Consulting and development for SaaS products and e-commerce platforms, including dropshipping strategies.',
  },
];

export function Services() {
  return (
    <SectionWrapper id="services">
      <SectionHeader title="What I Offer" subtitle="A suite of services to help your brand dominate the digital space." />
      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
        {services.map((service, index) => (
          <Card key={index} className="bg-card shadow-sm hover:shadow-lg transition-all duration-300 flex flex-col">
            <CardHeader className="flex-row items-center gap-4">
              <div>{service.icon}</div>
              <CardTitle className="font-headline text-xl">{service.title}</CardTitle>
            </CardHeader>
            <CardContent>
              <CardDescription className="text-muted-foreground">{service.description}</CardDescription>
            </CardContent>
          </Card>
        ))}
      </div>
    </SectionWrapper>
  );
}
