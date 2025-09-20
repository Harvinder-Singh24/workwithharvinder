'use server';

import { generateBlogContent } from '@/ai/flows/generate-blog-content';

export async function generateAction(topic: string) {
  try {
    const result = await generateBlogContent({ topic });
    return { success: true, data: result };
  } catch (error) {
    console.error(error);
    return { success: false, error: 'Failed to generate content.' };
  }
}
