'use server';

/**
 * @fileOverview Blog content generation flow for Harvinder.AI.
 *
 * - generateBlogContent - A function that generates blog content based on a topic.
 * - GenerateBlogContentInput - The input type for the generateBlogContent function.
 * - GenerateBlogContentOutput - The return type for the generateBlogContent function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const GenerateBlogContentInputSchema = z.object({
  topic: z.string().describe('The topic of the blog post.'),
});
export type GenerateBlogContentInput = z.infer<
  typeof GenerateBlogContentInputSchema
>;

const GenerateBlogContentOutputSchema = z.object({
  title: z.string().describe('The title of the blog post.'),
  content: z.string().describe('The generated content of the blog post.'),
});
export type GenerateBlogContentOutput = z.infer<
  typeof GenerateBlogContentOutputSchema
>;

export async function generateBlogContent(
  input: GenerateBlogContentInput
): Promise<GenerateBlogContentOutput> {
  return generateBlogContentFlow(input);
}

const prompt = ai.definePrompt({
  name: 'generateBlogContentPrompt',
  input: {schema: GenerateBlogContentInputSchema},
  output: {schema: GenerateBlogContentOutputSchema},
  prompt: `You are Harvinder, an expert in AI, marketing, and automation. Generate a blog post on the following topic:

Topic: {{{topic}}}

Title: (Provide an eye-catching title for the blog post)
Content: (Write the blog post content here. Structure it with proper headings and paragraphs.)`,
});

const generateBlogContentFlow = ai.defineFlow(
  {
    name: 'generateBlogContentFlow',
    inputSchema: GenerateBlogContentInputSchema,
    outputSchema: GenerateBlogContentOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
