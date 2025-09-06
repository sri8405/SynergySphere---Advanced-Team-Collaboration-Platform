
"use client";

import {
  Activity,
  Briefcase,
  PlusCircle,
  Users,
  CreditCard,
  Filter,
} from "lucide-react";
import Link from "next/link";
import Image from "next/image";
import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";


import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
  CardFooter,
} from "@/components/ui/card";

import { Progress } from "@/components/ui/progress";
import { useToast } from "@/hooks/use-toast";

const allProjects = [
  {
    id: "proj-1",
    name: "QuantumLeap AI",
    category: "AI Development",
    progress: 75,
    status: "In Progress",
    statusColor: "bg-yellow-500",
    team: [
      "https://picsum.photos/id/10/32",
      "https://picsum.photos/id/11/32",
      "https://picsum.photos/id/12/32",
    ],
    image: "https://picsum.photos/seed/quantum/600/400",
    dataAiHint: "abstract technology"
  },
  {
    id: "proj-2",
    name: "EcoSustain Dashboard",
    category: "SaaS Platform",
    progress: 45,
    status: "In Progress",
    statusColor: "bg-yellow-500",
    team: [
      "https://picsum.photos/id/13/32",
      "https://picsum.photos/id/14/32",
    ],
    image: "https://picsum.photos/seed/eco/600/400",
    dataAiHint: "nature data"
  },
  {
    id: "proj-3",
    name: "NovaGaze VR",
    category: "Virtual Reality",
    progress: 90,
    status: "Nearing Completion",
    statusColor: "bg-blue-500",
    team: [
      "https://picsum.photos/id/15/32",
      "https://picsum.photos/id/16/32",
      "https://picsum.photos/id/17/32",
      "https://picsum.photos/id/18/32",
    ],
    image: "https://picsum.photos/seed/nova/600/400",
    dataAiHint: "virtual reality"
  },
  {
    id: "proj-4",
    name: "Helios Mobile App",
    category: "Mobile Application",
    progress: 100,
    status: "Completed",
    statusColor: "bg-green-500",
    team: [
      "https://picsum.photos/id/19/32",
      "https://picsum.photos/id/20/32",
    ],
    image: "https://picsum.photos/seed/helios/600/400",
    dataAiHint: "mobile app"
  },
];

const activities = [
    { user: "Alex Ray", avatar: "https://picsum.photos/id/21/32", action: "commented on", task: "Redesign login flow", project: "QuantumLeap AI", time: "2m ago" },
    { user: "Jordan Lee", avatar: "https://picsum.photos/id/22/32", action: "completed task", task: "API integration", project: "EcoSustain Dashboard", time: "1h ago" },
    { user: "Casey Smith", avatar: "https://picsum.photos/id/23/32", action: "added a new file to", task: "User authentication", project: "NovaGaze VR", time: "3h ago" },
    { user: "Taylor Green", avatar: "https://picsum.photos/id/24/32", action: "created a new project", task: "Project Zenith", project: "", time: "8h ago" },
];


export default function DashboardPage() {
  const { toast } = useToast();
  const router = useRouter();
  const [projects, setProjects] = useState(allProjects);
  const [welcomeMessage, setWelcomeMessage] = useState("Welcome Back!");
  
  useEffect(() => {
    const role = localStorage.getItem('onboardingRole');
    if (role) {
      setWelcomeMessage(`Welcome Back, ${role}!`);
      
      const roleToCategoryMap: {[key: string]: string[]} = {
        "Developer": ["AI Development", "Virtual Reality", "Mobile Application"],
        "Designer": ["Virtual Reality", "Mobile Application"],
        "Project Manager": ["SaaS Platform"],
        "Student": [],
      };

      const relevantCategories = roleToCategoryMap[role];
      if (relevantCategories && relevantCategories.length > 0) {
        const filteredProjects = allProjects.filter(p => relevantCategories.includes(p.category));
        setProjects(filteredProjects);
      } else {
        setProjects(allProjects);
      }
    }
  }, []);

  const handleNewProjectClick = () => {
    router.push('/dashboard/projects?new=true');
  };

  return (
    <>
      <div className="flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold font-headline">{welcomeMessage}</h1>
            <p className="text-muted-foreground">Here's what's happening with your projects today.</p>
          </div>
          <div className="flex items-center gap-2">
            <Button variant="outline" onClick={() => toast({ title: "Filter clicked", description: "Dashboard filtering is not yet implemented." })}>
                <Filter className="h-4 w-4 mr-2" />
                Filter
            </Button>
            <Button onClick={handleNewProjectClick}>
                <PlusCircle className="h-4 w-4 mr-2" />
                New Project
            </Button>
          </div>
      </div>
      <div className="grid gap-4 md:grid-cols-2 md:gap-8 lg:grid-cols-4">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">
              Active Projects
            </CardTitle>
            <Briefcase className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{projects.length}</div>
            <p className="text-xs text-muted-foreground">
              Relevant to you
            </p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">
              Tasks Completed
            </CardTitle>
            <Users className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">+2350</div>
            <p className="text-xs text-muted-foreground">
              +180.1% from last month
            </p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Team Members</CardTitle>
            <CreditCard className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">42</div>
            <p className="text-xs text-muted-foreground">
              +5 since last month
            </p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Active Now</CardTitle>
            <Activity className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">+8</div>
            <p className="text-xs text-muted-foreground">
              Online
            </p>
          </CardContent>
        </Card>
      </div>
      <div className="grid gap-4 md:gap-8 lg:grid-cols-2 xl:grid-cols-3">
        <div className="xl:col-span-2">
            <h2 className="text-2xl font-headline font-semibold mb-4">My Projects</h2>
             {projects.length > 0 ? (
              <div className="grid gap-6 sm:grid-cols-2">
                  {projects.map((project) => (
                      <Card key={project.name} className="overflow-hidden hover:shadow-xl transition-shadow duration-300">
                        <CardHeader className="p-0">
                           <Image
                            src={project.image}
                            alt={project.name}
                            width={600}
                            height={400}
                            className="w-full h-40 object-cover"
                            data-ai-hint={project.dataAiHint}
                          />
                        </CardHeader>
                          <CardContent className="p-4">
                              <Badge variant="secondary" className="mb-2">{project.category}</Badge>
                              <CardTitle className="text-lg font-headline">{project.name}</CardTitle>
                               <div className="flex items-center justify-between mt-4">
                                 <div className="flex -space-x-2">
                                  {project.team.map((avatar, i) => (
                                      <Avatar key={i} className="border-2 border-card h-8 w-8">
                                          <AvatarImage src={avatar} />
                                          <AvatarFallback>T{i}</AvatarFallback>
                                      </Avatar>
                                  ))}
                                  </div>
                                  <div className="flex items-center text-sm">
                                    <div className={`w-2 h-2 rounded-full mr-2 ${project.statusColor}`} />
                                    <span>{project.status}</span>
                                  </div>
                              </div>
                              <Progress value={project.progress} className="mt-4 h-2" />
                          </CardContent>
                           <CardFooter className="p-4 pt-0">
                             <Button variant="outline" size="sm" className="w-full" asChild>
                               <Link href={`/dashboard/projects/${project.id}`}>View Project</Link>
                             </Button>
                           </CardFooter>
                      </Card>
                  ))}
              </div>
             ) : (
                <div className="text-center py-12 border-2 border-dashed rounded-lg">
                    <p className="text-muted-foreground">No projects match your profile.</p>
                    <Button variant="link" onClick={() => setProjects(allProjects)}>View all projects</Button>
                </div>
             )}
        </div>
        <div>
           <h2 className="text-2xl font-headline font-semibold mb-4">Recent Activity</h2>
             <Card>
                <CardContent className="pt-6">
                    <div className="space-y-6">
                    {activities.map((activity, i) => (
                       <div key={i} className="flex items-start gap-4">
                            <Avatar className="h-9 w-9">
                                <AvatarImage src={activity.avatar} alt="Avatar" />
                                <AvatarFallback>{activity.user.substring(0,2)}</AvatarFallback>
                            </Avatar>
                            <div className="grid gap-1">
                                <p className="text-sm font-medium leading-none">
                                <span className="font-semibold">{activity.user}</span> {activity.action} <span className="font-semibold text-primary">{activity.task}</span> {activity.project && <> in <span className="font-semibold">{activity.project}</span></>}
                                </p>
                                <p className="text-sm text-muted-foreground">{activity.time}</p>
                            </div>
                        </div>
                    ))}
                    </div>
                </CardContent>
            </Card>
        </div>
      </div>
    </>
  );
}
