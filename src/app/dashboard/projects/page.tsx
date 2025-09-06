
"use client";

import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"
import { Progress } from "@/components/ui/progress"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { MoreHorizontal, PlusCircle, File, ListFilter } from "lucide-react"
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuLabel, DropdownMenuSeparator, DropdownMenuTrigger } from "@/components/ui/dropdown-menu"
import { useToast } from "@/hooks/use-toast";

const projects = [
  {
    name: "QuantumLeap AI",
    status: "In Progress",
    progress: 75,
    team: [
      { src: "https://picsum.photos/id/10/32", fallback: "AV" },
      { src: "https://picsum.photos/id/11/32", fallback: "JL" },
      { src: "https://picsum.photos/id/12/32", fallback: "SM" },
    ],
    budget: "$250,000",
    deadline: "2024-12-31"
  },
  {
    name: "EcoSustain Dashboard",
    status: "On Hold",
    progress: 30,
    team: [
      { src: "https://picsum.photos/id/13/32", fallback: "CD" },
      { src: "https://picsum.photos/id/14/32", fallback: "EF" },
    ],
    budget: "$150,000",
    deadline: "2025-03-15"
  },
  {
    name: "NovaGaze VR",
    status: "Completed",
    progress: 100,
    team: [
      { src: "https://picsum.photos/id/15/32", fallback: "GH" },
      { src: "https://picsum.photos/id/16/32", fallback: "IJ" },
      { src: "https://picsum.photos/id/17/32", fallback: "KL" },
    ],
    budget: "$500,000",
    deadline: "2024-06-30"
  },
    {
    name: "Helios Mobile App",
    status: "In Progress",
    progress: 90,
    team: [
      { src: "https://picsum.photos/id/18/32", fallback: "MN" },
      { src: "https://picsum.photos/id/19/32", fallback: "OP" },
    ],
    budget: "$80,000",
    deadline: "2024-10-01"
  },
  {
    name: "Project Phoenix",
    status: "Planning",
    progress: 10,
    team: [
      { src: "https://picsum.photos/id/20/32", fallback: "QR" },
      { src: "https://picsum.photos/id/21/32", fallback: "ST" },
    ],
    budget: "$320,000",
    deadline: "2025-08-20"
  },
]

const statusColors: { [key: string]: string } = {
  "In Progress": "bg-blue-500",
  "On Hold": "bg-yellow-500",
  "Completed": "bg-green-500",
  "Planning": "bg-gray-500",
}


export default function ProjectsPage() {
  const { toast } = useToast();
  
  const handleAction = (action: string, projectName: string) => {
    toast({
      title: `${action} clicked`,
      description: `You have triggered the '${action}' action for project: ${projectName}.`,
    });
  };

  return (
    <div className="space-y-6">
       <div className="flex items-center justify-between">
         <div>
          <h1 className="text-3xl font-bold font-headline">Projects</h1>
          <p className="text-muted-foreground">
            An overview of all active and upcoming projects.
          </p>
        </div>
        <div className="flex items-center gap-2">
            <Button variant="outline" onClick={() => handleAction('Filter', 'All Projects')}>
                <ListFilter className="h-4 w-4 mr-2" />
                Filter
            </Button>
            <Button variant="outline" onClick={() => handleAction('Export', 'All Projects')}>
                <File className="h-4 w-4 mr-2" />
                Export
            </Button>
            <Button onClick={() => handleAction('New Project', 'All Projects')}>
                <PlusCircle className="h-4 w-4 mr-2" />
                New Project
            </Button>
          </div>
      </div>
      <Card>
        <CardContent className="pt-6">
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Project Name</TableHead>
                <TableHead>Status</TableHead>
                <TableHead className="hidden md:table-cell">Budget</TableHead>
                <TableHead className="hidden md:table-cell">Deadline</TableHead>
                <TableHead className="hidden lg:table-cell">Team</TableHead>
                <TableHead>Progress</TableHead>
                 <TableHead>
                  <span className="sr-only">Actions</span>
                </TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {projects.map((project) => (
                <TableRow key={project.name}>
                  <TableCell className="font-medium">{project.name}</TableCell>
                  <TableCell>
                     <Badge variant="secondary" className="flex items-center gap-2 w-fit">
                        <span className={`h-2 w-2 rounded-full ${statusColors[project.status]}`} />
                        {project.status}
                    </Badge>
                  </TableCell>
                  <TableCell className="hidden md:table-cell">{project.budget}</TableCell>
                  <TableCell className="hidden md:table-cell">{project.deadline}</TableCell>
                  <TableCell className="hidden lg:table-cell">
                     <div className="flex -space-x-2">
                        {project.team.map((member, i) => (
                            <Avatar key={i} className="border-2 border-card h-8 w-8">
                                <AvatarImage src={member.src} />
                                <AvatarFallback>{member.fallback}</AvatarFallback>
                            </Avatar>
                        ))}
                    </div>
                  </TableCell>
                  <TableCell>
                     <div className="flex items-center gap-2">
                      <Progress value={project.progress} className="h-2 w-24" />
                      <span className="text-sm text-muted-foreground">{project.progress}%</span>
                    </div>
                  </TableCell>
                   <TableCell>
                    <DropdownMenu>
                      <DropdownMenuTrigger asChild>
                        <Button aria-haspopup="true" size="icon" variant="ghost">
                          <MoreHorizontal className="h-4 w-4" />
                          <span className="sr-only">Toggle menu</span>
                        </Button>
                      </DropdownMenuTrigger>
                      <DropdownMenuContent align="end">
                        <DropdownMenuLabel>Actions</DropdownMenuLabel>
                        <DropdownMenuItem onClick={() => handleAction('Edit', project.name)}>Edit</DropdownMenuItem>
                        <DropdownMenuItem onClick={() => handleAction('View Details', project.name)}>View Details</DropdownMenuItem>
                        <DropdownMenuSeparator />
                        <DropdownMenuItem className="text-destructive" onClick={() => handleAction('Archive', project.name)}>Archive</DropdownMenuItem>
                      </DropdownMenuContent>
                    </DropdownMenu>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </CardContent>
      </Card>
    </div>
  )
}
