/**
 * FILE: src/mock/team.ts
 *
 * Leadership and team members for Triads Future.
 * Source of truth: Triads_Future_Website_Content_Development_Brief.pdf (Section 01, 04, 05)
 *
 * Location context: Thiruvananthapuram, Kerala, India.
 * Mandate: Real team profiles only; never publish invented profiles.
 */

export interface TeamSocialLinks {
  linkedin?: string;
  twitter?: string;
  github?: string;
  website?: string;
  email?: string;
}

export interface TeamMember {
  id: string;
  name: string;
  role: string;
  label?: string;
  statement?: string;
  bio: string | string[];
  image?: string;
  socialLinks?: TeamSocialLinks;
  linkedin?: string;
  order?: number;
  featured?: boolean;
  status?: "active" | "inactive";
  location?: string;
  department?: string;
}

export const teamMembers: TeamMember[] = [
  {
    id: "abinash-shaji",
    name: "Abinash Shaji",
    role: "Founder & Growth Director",
    label: "Founder / Strategy",
    statement: "Helping businesses grow through thoughtful strategy, creative communication and practical digital solutions.",
    bio: [
      "Founded Triads Future in Thiruvananthapuram, Kerala, to provide growing businesses with a trusted, connected digital growth partner.",
      "Leads marketing strategy, creative direction, and digital solutions, helping brands reach the right audience and turn digital attention into meaningful business opportunities.",
    ],
    socialLinks: {
      linkedin: "https://linkedin.com/company/triadsfuture",
    },
    linkedin: "https://linkedin.com/company/triadsfuture",
    order: 1,
    featured: true,
    status: "active",
    location: "Thiruvananthapuram, Kerala, India",
    department: "Executive Leadership",
  },
];

export function getActiveTeamMembers(data: TeamMember[] = teamMembers): TeamMember[] {
  return data
    .filter((member) => member.status !== "inactive")
    .sort((a, b) => {
      if (a.featured && !b.featured) return -1;
      if (!a.featured && b.featured) return 1;
      return (a.order ?? 99) - (b.order ?? 99);
    });
}

export const leadershipTeam = teamMembers;
