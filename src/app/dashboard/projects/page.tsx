
"use client";

import { useState } from "react";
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
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import { useToast } from "@/hooks/use-toast";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogTrigger,
} from "@/components/ui/alert-dialog"


const initialProjects = [
  {
    id: "proj-1",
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
    id: "proj-2",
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
    id: "proj-3",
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
    id: "proj-4",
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
    id: "proj-5",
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

type Project = typeof initialProjects[0];

export default function ProjectsPage() {
  const { toast } = useToast();
  const [projects, setProjects] = useState(initialProjects);
  const [isNewProjectDialogOpen, setIsNewProjectDialogOpen] = useState(false);
  const [isEditDialogOpen, setIsEditDialogOpen] = useState(false);
  const [editingProject, setEditingProject] = useState<Project | null>(null);

  const handleAction = (action: string, description: string) => {
    toast({
      title: action,
      description: description,
    });
  };

  const handleExport = () => {
    const csvContent = "data:text/csv;charset=utf-8," 
      + ["Project Name", "Status", "Budget", "Deadline"].join(",") + "\n"
      + projects.map(p => [p.name, p.status, p.budget, p.deadline].join(",")).join("\n");
    const encodedUri = encodeURI(csvContent);
    const link = document.createElement("a");
    link.setAttribute("href", encodedUri);
    link.setAttribute("download", "projects.csv");
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    handleAction("Export", "Project data has been exported as CSV.");
  };

  const handleNewProjectSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const formData = new FormData(event.currentTarget);
    const newProject: Project = {
      id: `proj-${Date.now()}`,
      name: formData.get("name") as string,
      budget: formData.get("budget") as string,
      deadline: formData.get("deadline") as string,
      status: "Planning",
      progress: 0,
      team: [],
    };
    setProjects(prev => [newProject, ...prev]);
    setIsNewProjectDialogOpen(false);
    toast({ title: "Project Created", description: `Project "${newProject.name}" has been successfully created.` });
  };
  
  const handleEditProjectSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (!editingProject) return;

    const formData = new FormData(event.currentTarget);
    const updatedProject = {
      ...editingProject,
      name: formData.get("name") as string,
      budget: formData.get("budget") as string,
      deadline: formData.get("deadline") as string,
    };
    
    setProjects(prev => prev.map(p => p.id === updatedProject.id ? updatedProject : p));
    setIsEditDialogOpen(false);
    setEditingProject(null);
    toast({ title: "Project Updated", description: `Project "${updatedProject.name}" has been successfully updated.` });
  };

  const openEditDialog = (project: Project) => {
    setEditingProject(project);
    setIsEditDialogOpen(true);
  };
  
  const handleDeleteProject = (projectId: string) => {
    const projectName = projects.find(p => p.id === projectId)?.name || 'Unknown Project';
    setProjects(prev => prev.filter(p => p.id !== projectId));
    toast({
      title: "Project Deleted",
      description: `Project "${projectName}" has been deleted.`,
      variant: "destructive"
    });
  }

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
            <Button variant="outline" onClick={() => handleAction('Filter', 'Filter functionality is not yet implemented.')}>
                <ListFilter className="h-4 w-4 mr-2" />
                Filter
            </Button>
            <Button variant="outline" onClick={handleExport}>
                <File className="h-4 w-4 mr-2" />
                Export
            </Button>
            <Dialog open={isNewProjectDialogOpen} onOpenChange={setIsNewProjectDialogOpen}>
              <DialogTrigger asChild>
                <Button>
                  <PlusCircle className="h-4 w-4 mr-2" />
                  New Project
                </Button>
              </DialogTrigger>
              <DialogContent>
                <DialogHeader>
                  <DialogTitle>Create New Project</DialogTitle>
                  <DialogDescription>
                    Fill in the details below to add a new project.
                  </DialogDescription>
                </DialogHeader>
                <form id="new-project-form" onSubmit={handleNewProjectSubmit} className="space-y-4 py-4">
                  <div>
                    <Label htmlFor="name">Project Name</Label>
                    <Input id="name" name="name" placeholder="e.g., SynergySphere Redesign" required />
                  </div>
                  <div>
                    <Label htmlFor="budget">Budget</Label>
                    <Input id="budget" name="budget" placeholder="e.g., $100,000" required />
                  </div>
                  <div>
                    <Label htmlFor="deadline">Deadline</Label>
                    <Input id="deadline" name="deadline" type="date" required />
                  </div>
                </form>
                <DialogFooter>
                  <Button variant="ghost" onClick={() => setIsNewProjectDialogOpen(false)}>Cancel</Button>
                  <Button type="submit" form="new-project-form">Create Project</Button>
                </DialogFooter>
              </DialogContent>
            </Dialog>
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
                <TableRow key={project.id}>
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
                        <DropdownMenuItem onClick={() => openEditDialog(project)}>Edit</DropdownMenuItem>
                        <DropdownMenuItem onClick={() => handleAction('View Details', 'View details functionality is not yet implemented.')}>View Details</DropdownMenuItem>
                        <DropdownMenuSeparator />
                        <AlertDialog>
                          <AlertDialogTrigger asChild>
                            <DropdownMenuItem onSelect={(e) => e.preventDefault()} className="text-destructive">Delete</DropdownMenuItem>
                          </AlertDialogTrigger>
                          <AlertDialogContent>
                            <AlertDialogHeader>
                              <AlertDialogTitle>Are you sure?</AlertDialogTitle>
                              <AlertDialogDescription>
                                This action cannot be undone. This will permanently delete the project "{project.name}".
                              </AlertDialogDescription>
                            </AlertDialogHeader>
                            <AlertDialogFooter>
                              <AlertDialogCancel>Cancel</AlertDialogCancel>
                              <AlertDialogAction onClick={() => handleDeleteProject(project.id)} className="bg-destructive hover:bg-destructive/90">
                                Yes, delete project
                              </AlertDialogAction>
                            </AlertDialogFooter>
                          </AlertDialogContent>
                        </AlertDialog>
                      </DropdownMenuContent>
                    </DropdownMenu>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </CardContent>
      </Card>

      {/* Edit Project Dialog */}
      <Dialog open={isEditDialogOpen} onOpenChange={setIsEditDialogOpen}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Edit Project</DialogTitle>
            <DialogDescription>
              Update the details for "{editingProject?.name}".
            </DialogDescription>
          </DialogHeader>
          <form id="edit-project-form" onSubmit={handleEditProjectSubmit} className="space-y-4 py-4">
            <div>
              <Label htmlFor="edit-name">Project Name</Label>
              <Input id="edit-name" name="name" defaultValue={editingProject?.name} required />
            </div>
            <div>
              <Label htmlFor="edit-budget">Budget</Label>
              <Input id="edit-budget" name="budget" defaultValue={editingProject?.budget} required />
            </div>
            <div>
              <Label htmlFor="edit-deadline">Deadline</Label>
              <Input id="edit-deadline" name="deadline" type="date" defaultValue={editingProject?.deadline} required />
            </div>
          </form>
          <DialogFooter>
            <Button variant="ghost" onClick={() => setIsEditDialogOpen(false)}>Cancel</Button>
            <Button type="submit" form="edit-project-form">Save Changes</Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

    </div>
  )
}
