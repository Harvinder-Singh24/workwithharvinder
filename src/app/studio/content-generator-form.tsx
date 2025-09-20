'use client';

import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { generateAction } from './actions';
import { Button } from '@/components/ui/button';
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from '@/components/ui/form';
import { Textarea } from '@/components/ui/textarea';
import { Loader2 } from 'lucide-react';
import type { GenerateBlogContentOutput } from '@/ai/flows/generate-blog-content';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Separator } from '@/components/ui/separator';

const FormSchema = z.object({
  topic: z.string().min(10, {
    message: 'Topic must be at least 10 characters.',
  }),
});

export default function ContentGeneratorForm() {
  const [generatedContent, setGeneratedContent] = useState<GenerateBlogContentOutput | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const form = useForm<z.infer<typeof FormSchema>>({
    resolver: zodResolver(FormSchema),
    defaultValues: {
      topic: '',
    },
  });

  async function onSubmit(data: z.infer<typeof FormSchema>) {
    setIsLoading(true);
    setError(null);
    setGeneratedContent(null);

    const result = await generateAction(data.topic);

    if (result.success && result.data) {
      setGeneratedContent(result.data);
    } else {
      setError(result.error || 'An unknown error occurred.');
    }
    setIsLoading(false);
  }

  return (
    <div className="space-y-8">
      <Form {...form}>
        <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
          <FormField
            control={form.control}
            name="topic"
            render={({ field }) => (
              <FormItem>
                <FormLabel className="text-lg">Blog Post Topic</FormLabel>
                <FormControl>
                  <Textarea
                    placeholder="e.g., How AI is changing social media marketing"
                    className="resize-none"
                    rows={3}
                    {...field}
                  />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />
          <Button type="submit" disabled={isLoading}>
            {isLoading && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
            Generate Content
          </Button>
        </form>
      </Form>

      {error && <p className="text-destructive">{error}</p>}

      {generatedContent && (
        <Card className="bg-background/30 border-border/60">
          <CardHeader>
            <CardTitle className="font-headline text-3xl">{generatedContent.title}</CardTitle>
          </CardHeader>
          <Separator className="my-0" />
          <CardContent className="pt-6">
            <div
              className="prose prose-invert max-w-none"
              dangerouslySetInnerHTML={{ __html: generatedContent.content.replace(/\n/g, '<br />') }}
            />
          </CardContent>
        </Card>
      )}
    </div>
  );
}
