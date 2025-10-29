'use server';

import { z } from 'zod';
import { summarizeStoryForDonors } from '@/ai/flows/summarize-story-for-donors';

const summarizeSchema = z.object({
  storyText: z.string().min(50, 'Story text is too short.'),
});

type FormState = {
  summary?: string;
  error?: string;
};

export async function getStorySummary(
  prevState: FormState,
  formData: FormData
): Promise<FormState> {
  try {
    const validatedFields = summarizeSchema.safeParse({
      storyText: formData.get('storyText'),
    });

    if (!validatedFields.success) {
      return { error: 'Invalid story text provided.' };
    }

    const { summary } = await summarizeStoryForDonors({
      storyText: validatedFields.data.storyText,
    });
    
    return { summary };
  } catch (e) {
    console.error(e);
    return { error: 'Failed to generate summary. Please try again later.' };
  }
}

export async function submitVolunteerForm(prevState: any, formData: FormData) {
  // Mock submission
  await new Promise(resolve => setTimeout(resolve, 1000));
  console.log("Volunteer form submitted:", {
    name: formData.get('name'),
    email: formData.get('email'),
    message: formData.get('message'),
  });

  return { message: "Thank you for your interest! We'll be in touch soon." };
}
