
export type TeamMember = {
    name: string;
    role: string;
    src: string;
    fallback: string;
};

export type Project = {
    id: string;
    name: string;
    description: string;
    category: string;
    status: string;
    progress: number;
    team: TeamMember[];
    lead: string;
    budget: string;
    deadline: string;
};

export const initialProjects: Project[] = [
  {
    id: "proj-1",
    name: "QuantumLeap AI",
    description: "An AI-powered platform for quantum computing simulations.",
    category: "AI Development",
    status: "In Progress",
    progress: 75,
    team: [
      { name: "Alex Ray", role: "Lead", src: "https://picsum.photos/id/10/32", fallback: "AR" },
      { name: "Jordan Lee", role: "Designer", src: "https://picsum.photos/id/11/32", fallback: "JL" },
      { name: "Casey Smith", role: "Developer", src: "https://picsum.photos/id/12/32", fallback: "CS" },
    ],
    lead: "Alex Ray",
    budget: "$250,000",
    deadline: "2024-12-31"
  },
  {
    id: "proj-2",
    name: "EcoSustain Dashboard",
    description: "A SaaS platform for tracking environmental sustainability metrics.",
    category: "SaaS",
    status: "On Hold",
    progress: 30,
    team: [
      { name: "Taylor Green", role: "PM", src: "https://picsum.photos/id/13/32", fallback: "TG" },
      { name: "Morgan Brown", role: "Engineer", src: "https://picsum.photos/id/14/32", fallback: "MB" },
    ],
    lead: "Jordan Lee",
    budget: "$150,000",
    deadline: "2025-03-15"
  },
  {
    id: "proj-3",
    name: "NovaGaze VR",
    description: "A virtual reality experience for exploring distant galaxies.",
    category: "Virtual Reality",
    status: "Completed",
    progress: 100,
    team: [
        { name: "Jamie Johnson", role: "QA", src: "https://picsum.photos/id/15/32", fallback: "JJ" },
    ],
    lead: "Casey Smith",
    budget: "$500,000",
    deadline: "2024-06-30"
  },
];
