import { z } from 'zod';

export const projectTypes = ['Home', 'Office', 'Shop', 'Other'] as const;
export const projectStages = [
  'Idea',
  'Have a site',
  'Under construction',
] as const;

export const contactFormSchema = z.object({
  name: z
    .string()
    .trim()
    .min(1, { error: 'Your name is required' })
    .max(100, { error: 'Name is too long' }),
  email: z
    .email({ error: 'Enter a valid email address' })
    .max(200, { error: 'Email is too long' }),
  city: z.string().trim().max(100, { error: 'City is too long' }),
  projectType: z.enum(projectTypes, { error: 'Choose a project type' }),
  // Optional: an empty string means the visitor did not pick one.
  stage: z.union([z.enum(projectStages), z.literal('')]),
  area: z.string().trim().max(50, { error: 'Area is too long' }),
  userMessage: z
    .string()
    .trim()
    .min(1, { error: 'A message is required' })
    .max(5000, { error: 'Message is too long' }),
});

export type ContactFormData = z.infer<typeof contactFormSchema>;
