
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
import { Project } from "./projects/data";

const allProjects: Project[] = [];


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
    // This is a placeholder for fetching projects.
    // In a real app, you'd fetch this from a database and it would be empty initially.
    const storedProjects = localStorage.getItem('projects');
    const initialProjects = storedProjects ? JSON.parse(storedProjects) : [];
    setProjects(initialProjects);

    const role = localStorage.getItem('onboardingRole');
    if (role) {
      setWelcomeMessage(`Welcome Back, ${role}!`);
      
      const roleToCategoryMap: {[key: string]: string[]} = {
        "Developer": ["AI Development", "Virtual Reality", "Mobile Application", "SaaS"],
        "Designer": ["Virtual Reality", "Mobile Application", "SaaS"],
        "Project Manager": ["SaaS"],
        "Student": [],
      };

      const relevantCategories = roleToCategoryMap[role];
      if (relevantCategories && relevantCategories.length > 0 && initialProjects.length > 0) {
        const filteredProjects = initialProjects.filter((p: Project) => relevantCategories.includes(p.category));
        setProjects(filteredProjects);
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
             {projects.length > 0 ? "Managed by you" : "Create a project to get started"}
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
            <div className="text-2xl font-bold">+0</div>
            <p className="text-xs text-muted-foreground">
              No tasks completed yet
            </p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Team Members</CardTitle>
            <CreditCard className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">1</div>
            <p className="text-xs text-muted-foreground">
              Just you for now
            </p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Active Now</CardTitle>
            <Activity className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">+1</div>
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
                            src={`https://picsum.photos/seed/${project.id}/600/400`}
                            alt={project.name}
                            width={600}
                            height={400}
                            className="w-full h-40 object-cover"
                            data-ai-hint={project.category}
                          />
                        </CardHeader>
                          <CardContent className="p-4">
                              <Badge variant="secondary" className="mb-2">{project.category}</Badge>
                              <CardTitle className="text-lg font-headline">{project.name}</CardTitle>
                               <div className="flex items-center justify-between mt-4">
                                 <div className="flex -space-x-2">
                                  {project.team.map((member, i) => (
                                      <Avatar key={i} className="border-2 border-card h-8 w-8">
                                          <AvatarImage src={member.src} />
                                          <AvatarFallback>T{i}</AvatarFallback>
                                      </Avatar>
                                  ))}
                                  </div>
                                  <div className="flex items-center text-sm">
                                    <div className={`w-2 h-2 rounded-full mr-2 bg-gray-500`} />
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
                <div className="text-center py-12 border-2 border-dashed rounded-lg flex flex-col items-center">
                    <Briefcase className="h-12 w-12 text-muted-foreground mb-4" />
                    <h3 className="text-xl font-semibold">No Projects Yet</h3>
                    <p className="text-muted-foreground mb-4">Click the button below to create your first project.</p>
                    <Button onClick={handleNewProjectClick}>
                      <PlusCircle className="h-4 w-4 mr-2" />
                      Create a Project
                    </Button>
                </div>
             )}
        </div>
        <div>
           <h2 className="text-2xl font-headline font-semibold mb-4">Recent Activity</h2>
             <Card>
                <CardContent className="pt-6">
                  {activities.length > 0 ? (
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
                  ) : (
                    <div className="text-center text-muted-foreground py-12">
                      <p>No recent activity.</p>
                    </div>
                  )}
                </CardContent>
            </Card>
        </div>
      </div>
    </>
  );
}
