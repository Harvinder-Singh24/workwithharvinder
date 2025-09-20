import { PlaceHolderImages } from '@/lib/placeholder-images';
import Image from 'next/image';
import { SectionHeader, SectionWrapper } from '../shared/section-wrapper';

const harvinderProfile = PlaceHolderImages.find(
  (img) => img.id === 'harvinder-profile'
);

export function About() {
  return (
    <SectionWrapper id="about" className="bg-muted/40">
      <SectionHeader title="My Story" subtitle="From Zero to Viral" />
      <div className="grid md:grid-cols-5 gap-12 md:gap-16 items-center">
        <div className="md:col-span-2">
          <div className="relative aspect-[3/4] rounded-lg overflow-hidden shadow-2xl shadow-primary/20">
            {harvinderProfile && (
              <Image
                src={harvinderProfile.imageUrl}
                alt={harvinderProfile.description}
                fill
                className="object-cover"
                data-ai-hint={harvinderProfile.imageHint}
              />
            )}
          </div>
        </div>
        <div className="md:col-span-3 space-y-6 text-lg text-muted-foreground">
          <p>
            I'm a software developer passionate about building SaaS tools and have extensive experience with e-commerce, including dropshipping and running successful Facebook ad campaigns. My journey started from scratch, fueled by a passion for building things that matter.
          </p>
          <p>
            One of my proudest achievements was growing an Instagram page from <span className="text-primary font-bold">0 to 10,000 followers in just 25 days</span>, discovering the secrets to viral growth and authentic engagement.
          </p>
          <p>
            Along the way, I've had the privilege of working with a diverse range of clients—from luxury design brands to bustling eCommerce stores. Today, I'm focused on the next frontier: AI automation. I help businesses build intelligent agents, streamline workflows, and create AI-powered content systems that drive real results.
          </p>
        </div>
      </div>
    </SectionWrapper>
  );
}
