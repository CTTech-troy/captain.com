import type { TeamMember } from '../types/content';

/** Name, profession, LinkedIn and founder relationship confirmed by Korede. */
export const founder = {
  id: 'korede-abdulsalam',
  name: 'Korede Abdulsalam',
  role: 'Founder and Software Engineer',
  bio: 'Korede Abdulsalam is a software engineer and the founder of Ctrotech.com.',
  linkedIn: 'https://www.linkedin.com/in/abdulsalamkorede'
} satisfies TeamMember;

export const teamMembers: TeamMember[] = [founder];
