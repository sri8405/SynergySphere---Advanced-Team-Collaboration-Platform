
"use client";

import { notFound } from "next/navigation";
import React, { useEffect, useState } from "react";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Separator } from "@/components/ui/separator";
import { Calendar, Clock, DollarSign, User, Users } from "lucide-react";
import { Project } from "../data";
import { Label } from "@/components/ui/label";


const statusColors: { [key: string]: string } = {
  "In Progress": "bg-blue-500 text-blue-50",
  "On Hold": "bg-yellow-500 text-yellow-50",
  "Completed": "bg-green-500 text-green-50",
  "Planning": "bg-gray-500 text-gray-50",
}

export default function ProjectDetailsPage({ params }: { params: { id: string } }) {
  const [project, setProject] = useState<Project | null | undefined>(undefined);
  const { id } = params;

  useEffect(() => {
    // This is a simplified data fetching function. In a real app, you'd fetch this from a database.
    const getProject = (id: string): Project | undefined => {
        const storedProjects = localStorage.getItem('projects');
        if (!storedProjects) return undefined;
        const allProjects: Project[] = JSON.parse(storedProjects);
        return allProjects.find(p => p.id === id);
    }
    const foundProject = getProject(id);
    setProject(foundProject);
  }, [id]);

  if (project === undefined) {
    return <div>Loading...</div>;
  }

  if (!project) {
    notFound();
  }

  return (
    <div className="space-y-6">
      <Card>
          <CardHeader>
              <div className="flex items-center justify-between">
                <div>
                  <Badge variant="secondary" className="mb-2">{project.category}</Badge>
                  <CardTitle className="text-4xl font-headline">{project.name}</CardTitle>
                  <CardDescription className="mt-2 text-lg">{project.description}</CardDescription>
                </div>
                <div className="flex items-center gap-2">
                    <Badge variant="outline" className={`text-sm ${statusColors[project.status]}`}>
                        <Clock className="h-4 w-4 mr-2" />
                        {project.status}
                    </Badge>
                </div>
              </div>
          </CardHeader>
          <CardContent className="space-y-6">
              <Separator />
               <div className="grid grid-cols-2 md:grid-cols-3 gap-6">
                    <div className="flex items-center gap-4">
                        <DollarSign className="h-8 w-8 text-muted-foreground" />
                        <div>
                            <p className="text-sm text-muted-foreground">Budget</p>
                            <p className="text-lg font-semibold">{project.budget}</p>
                        </div>
                    </div>
                     <div className="flex items-center gap-4">
                        <Calendar className="h-8 w-8 text-muted-foreground" />
                        <div>
                            <p className="text-sm text-muted-foreground">Deadline</p>
                            <p className="text-lg font-semibold">{project.deadline}</p>
                        </div>
                    </div>
                     <div className="flex items-center gap-4">
                        <User className="h-8 w-8 text-muted-foreground" />
                        <div>
                            <p className="text-sm text-muted-foreground">Project Lead</p>
                            <p className="text-lg font-semibold">{project.lead}</p>
                        </div>
                    </div>
                </div>
                <div>
                  <Label className="text-sm text-muted-foreground">Progress</Label>
                  <div className="flex items-center gap-4 mt-2">
                    <Progress value={project.progress} className="h-3" />
                    <span className="font-semibold text-lg">{project.progress}%</span>
                  </div>
                </div>
          </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Users className="h-6 w-6" />
            Team Members
          </CardTitle>
           <CardDescription>
            The talented individuals assigned to this project.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            {project.team.map((member) => (
              <div key={member.name} className="flex items-center gap-4 p-2 rounded-md hover:bg-muted/50">
                <Avatar className="h-12 w-12">
                  <AvatarImage src={member.src} alt={member.name} />
                  <AvatarFallback>{member.fallback}</AvatarFallback>
                </Avatar>
                <div>
                  <p className="font-semibold">{member.name}</p>
                  <p className="text-sm text-muted-foreground">{member.role}</p>
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
