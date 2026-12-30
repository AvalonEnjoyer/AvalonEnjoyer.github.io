import content from './profile.json';
export const profile: Omit<typeof content, 'email' | 'resume'> & {
  email: string | null;
  resume: string | null;
} = content;
