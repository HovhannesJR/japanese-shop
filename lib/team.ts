// lib/team.ts
export type TeamMember = {
    name: string;
    role: string;
    photo?: string;
    bio?: string;
    description?: string;
  };
  
  export const TEAM: TeamMember[] = [
    { name: "Hovo Hovoyan", role: "CEO", photo: "/images/team/CEO.png" },
    { name: "Bob Bobayan", role: "CTO", photo: "/images/team/CTO.png" },
    { name: "Patrik Patrikyan", role: "Star", photo: "/images/team/STAR.png" }
  ];
  