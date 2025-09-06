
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
    status: "Planning" | "In Progress" | "On Hold" | "Completed";
    progress: number;
    team: TeamMember[];
    lead: string;
    budget: string;
    deadline: string;
};

export const initialProjects: Project[] = [];

export const defaultRoles = [
    "Lead Developer",
    "UX/UI Designer",
    "Project Manager",
    "QA Engineer",
    "Backend Developer",
    "Frontend Developer",
];
