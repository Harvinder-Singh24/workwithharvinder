import { Badge } from '@/components/ui/badge';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import Image from 'next/image';
import { SectionHeader, SectionWrapper } from '../shared/section-wrapper';

const caseStudiesData = [
  {
    id: 'case-study-ig',
    title: 'Instagram Growth to 300K+',
    description: 'Scaled an Instagram account from zero to over 300,000 followers through strategic content and viral marketing.',
    tags: ['Social Media', 'Growth Hacking'],
  },
  {
    id: 'case-study-ads',
    title: 'Ad Campaigns for Paul Levine',
    description: 'Managed targeted ad campaigns and content creation for a leading tax and legal documentation service.',
    tags: ['Paid Ads', 'Content Strategy'],
  },
  {
    id: 'case-study-ai',
    title: 'AI Workflows for Gynoveda',
    description: 'Developed and implemented custom AI workflows to automate content generation and streamline operations.',
    tags: ['AI Automation', 'Workflow'],
  },
  {
    id: 'case-study-linkedin',
    title: 'International Client Acquisition',
    description: 'Closed high-ticket international clients using targeted LinkedIn outreach and lead generation strategies.',
    tags: ['LinkedIn', 'Lead Generation'],
  },
];

export function CaseStudies() {
  return (
    <SectionWrapper id="work" className="bg-card">
      <SectionHeader title="My Work" subtitle="Real results for real clients. Here's a glimpse of what I've accomplished." />
      <div className="grid md:grid-cols-2 gap-8">
        {caseStudiesData.map((study) => {
          const image = PlaceHolderImages.find((img) => img.id === study.id);
          return (
            <Card key={study.id} className="group overflow-hidden flex flex-col bg-background/30 hover:border-primary/50 transition-colors duration-300">
              <div className="relative aspect-video overflow-hidden">
                {image && (
                  <Image
                    src={image.imageUrl}
                    alt={image.description}
                    width={600}
                    height={400}
                    className="object-cover group-hover:scale-105 transition-transform duration-500"
                    data-ai-hint={image.imageHint}
                  />
                )}
              </div>
              <CardHeader>
                <CardTitle className="font-headline text-2xl">{study.title}</CardTitle>
              </CardHeader>
              <CardContent className="flex-1 flex flex-col justify-between">
                <p className="text-muted-foreground">{study.description}</p>
                <div className="mt-4 flex flex-wrap gap-2">
                  {study.tags.map((tag) => (
                    <Badge key={tag} variant="secondary">{tag}</Badge>
                  ))}
                </div>
              </CardContent>
            </Card>
          );
        })}
      </div>
    </SectionWrapper>
  );
}
