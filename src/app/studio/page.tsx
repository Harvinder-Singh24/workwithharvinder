import ContentGeneratorForm from './content-generator-form';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Header } from '@/components/shared/header';
import { Footer } from '@/components/shared/footer';

export default function StudioPage() {
  return (
    <div className="flex flex-col min-h-screen bg-background">
      <Header />
      <main className="flex-1">
        <div className="container py-16 md:py-24">
          <Card className="max-w-4xl mx-auto bg-card">
            <CardHeader>
              <CardTitle className="font-headline text-4xl">Content Studio</CardTitle>
              <CardDescription className="text-muted-foreground">
                Generate blog posts and insights on AI, marketing, and automation. Just enter a topic to get started.
              </CardDescription>
            </CardHeader>
            <CardContent>
              <ContentGeneratorForm />
            </CardContent>
          </Card>
        </div>
      </main>
      <Footer />
    </div>
  );
}
