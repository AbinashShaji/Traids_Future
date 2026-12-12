/**
 * FILE: src/mock/team.ts
 *
 * Verified core members for Triads Future mapped directly from assets in
 * /public/brand/Founders/.
 * Location context: Thiruvananthapuram, Kerala, India.
 * Note: Quotes and contribution summaries are concise studio descriptions
 * avoiding unverified biographical claims, qualifications, or achievements.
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
    id: "abin-g-achankunju",
    name: "Abin G Achankunju",
    role: "Core Member",
    label: "Core Member",
    statement:
      "Clear strategy starts with listening closely to what a business actually needs to solve.",
    bio: [
      "Contributes to brand direction, marketing alignment, and client growth planning at Triads Future.",
      "Works closely with businesses to connect positioning, creative communication, and measurable outreach.",
    ],
    image: "/brand/Founders/Abin G Achankunju.jpeg",
    order: 1,
    featured: true,
    status: "active",
    location: "Thiruvananthapuram, Kerala",
  },
  {
    id: "rizwan-salim",
    name: "Rizwan Salim",
    role: "Core Member",
    label: "Core Member",
    statement:
      "When brand direction, web experience, and campaigns connect smoothly, growth becomes consistent.",
    bio: [
      "Contributes across digital campaign execution, audience communication, and performance planning.",
      "Helps align creative assets and digital channels toward clear customer engagement and enquiries.",
    ],
    image: "/brand/Founders/Rizwan Salim.jpeg",
    order: 2,
    featured: false,
    status: "active",
    location: "Thiruvananthapuram, Kerala",
  },
  {
    id: "sreejil-j-kumar",
    name: "Sreejil J Kumar",
    role: "Core Member",
    label: "Core Member",
    statement:
      "Thoughtful design and practical digital systems remove friction for both brands and customers.",
    bio: [
      "Contributes across visual design, web development, and practical digital workflows.",
      "Helps bring creative craft and connected technical delivery together across client projects.",
    ],
    image: "/brand/Founders/Sreejil J Kumar.jpeg",
    order: 3,
    featured: false,
    status: "active",
    location: "Thiruvananthapuram, Kerala",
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
