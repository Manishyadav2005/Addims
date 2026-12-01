export type TeamMemberStatus = 'Published' | 'Draft';

export interface TeamMember {
  id: string;
  name: string;
  role: string;
  bio: string;
  email?: string;
  photo: string;
  status: TeamMemberStatus;
  featured: boolean;
  displayOrder: number;
  createdAt: string;
  updatedAt: string;
}
