
"use client";

import { useState, useEffect } from "react";
import { useSearchParams } from "next/navigation";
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
  DropdownMenuRadioGroup,
  DropdownMenuRadioItem,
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
import { Textarea } from "@/components/ui/textarea";
import { Slider } from "@/components/ui/slider";


const initialProjects = [
  {
    id: "proj-1",
    name: "QuantumLeap AI",
    description: "An AI-powered platform for quantum computing simulations.",
    category: "AI Development",
    status: "In Progress",
    progress: 75,
    team: [
      { src: "https://picsum.photos/id/10/32", fallback: "AV" },
      { src: "https://picsum.photos/id/11/32", fallback: "JL" },
      { src: "https://picsum.photos/id/12/32", fallback: "SM" },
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
      { src: "https://picsum.photos/id/13/32", fallback: "CD" },
      { src: "https://picsum.photos/id/14/32", fallback: "EF" },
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
      { src: "https://picsum.photos/id/15/32", fallback: "GH" },
      { src: "https://picsum.photos/id/16/32", fallback: "IJ" },
      { src: "https://picsum.photos/id/17/32", fallback: "KL" },
    ],
    lead: "Casey Smith",
    budget: "$500,000",
    deadline: "2024-06-30"
  },
];

const statusColors: { [key: string]: string } = {
  "In Progress": "bg-blue-500",
  "On Hold": "bg-yellow-500",
  "Completed": "bg-green-500",
  "Planning": "bg-gray-500",
}

type Project = typeof initialProjects[0];

function ProjectsPageContent() {
  const { toast } = useToast();
  const searchParams = useSearchParams();
  const [projects, setProjects] = useState(initialProjects);
  const [statusFilter, setStatusFilter] = useState("All");
  const [isNewProjectDialogOpen, setIsNewProjectDialogOpen] = useState(false);
  const [isEditDialogOpen, setIsEditDialogOpen] = useState(false);
  const [editingProject, setEditingProject] = useState<Project | null>(null);
  const [editingProgress, setEditingProgress] = useState(0);

  useEffect(() => {
    if (searchParams.get('new') === 'true') {
      setIsNewProjectDialogOpen(true);
    }
  }, [searchParams]);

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
    handleAction("Exported", "Project data has been exported as CSV.");
  };

  const handleNewProjectSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const formData = new FormData(event.currentTarget);
    const newProject: Project = {
      id: `proj-${Date.now()}`,
      name: formData.get("name") as string,
      description: formData.get("description") as string,
      category: formData.get("category") as string,
      lead: formData.get("lead") as string,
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
    const updatedProject: Project = {
      ...editingProject,
      name: formData.get("name") as string,
      description: formData.get("description") as string,
      category: formData.get("category") as string,
      lead: formData.get("lead") as string,
      budget: formData.get("budget") as string,
      deadline: formData.get("deadline") as string,
      progress: editingProgress,
    };
    
    setProjects(prev => prev.map(p => p.id === updatedProject.id ? updatedProject : p));
    setIsEditDialogOpen(false);
    setEditingProject(null);
    toast({ title: "Project Updated", description: `Project "${updatedProject.name}" has been successfully updated.` });
  };

  const openEditDialog = (project: Project) => {
    setEditingProject(project);
    setEditingProgress(project.progress);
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
  };

  const filteredProjects = projects.filter(p => statusFilter === "All" || p.status === statusFilter);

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
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <Button variant="outline">
                    <ListFilter className="h-4 w-4 mr-2" />
                    Filter
                </Button>
              </DropdownMenuTrigger>
              <DropdownMenuContent align="end">
                <DropdownMenuLabel>Filter by status</DropdownMenuLabel>
                <DropdownMenuSeparator />
                <DropdownMenuRadioGroup value={statusFilter} onValueChange={setStatusFilter}>
                  <DropdownMenuRadioItem value="All">All</DropdownMenuRadioItem>
                  <DropdownMenuRadioItem value="In Progress">In Progress</DropdownMenuRadioItem>
                  <DropdownMenuRadioItem value="On Hold">On Hold</DropdownMenuRadioItem>
                  <DropdownMenuRadioItem value="Completed">Completed</DropdownMenuRadioItem>
                  <DropdownMenuRadioItem value="Planning">Planning</DropdownMenuRadioItem>
                </DropdownMenuRadioGroup>
              </DropdownMenuContent>
            </DropdownMenu>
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
              <DialogContent className="sm:max-w-[600px]">
                <DialogHeader>
                  <DialogTitle>Create New Project</DialogTitle>
                  <DialogDescription>
                    Fill in the details below to add a new project.
                  </DialogDescription>
                </DialogHeader>
                <form id="new-project-form" onSubmit={handleNewProjectSubmit} className="space-y-4 py-4 max-h-[70vh] overflow-y-auto pr-4">
                  <div className="space-y-2">
                    <Label htmlFor="name">Project Name</Label>
                    <Input id="name" name="name" placeholder="e.g., SynergySphere Redesign" required />
                  </div>
                   <div className="space-y-2">
                    <Label htmlFor="description">Description</Label>
                    <Textarea id="description" name="description" placeholder="Provide a brief summary of the project." required />
                  </div>
                   <div className="grid grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <Label htmlFor="category">Category</Label>
                      <Input id="category" name="category" placeholder="e.g., SaaS" required />
                    </div>
                     <div className="space-y-2">
                        <Label htmlFor="lead">Project Lead</Label>
                        <Input id="lead" name="lead" placeholder="e.g., Jane Doe" required />
                    </div>
                  </div>
                  <div className="grid grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <Label htmlFor="budget">Budget</Label>
                      <Input id="budget" name="budget" placeholder="e.g., $100,000" required />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="deadline">Deadline</Label>
                      <Input id="deadline" name="deadline" type="date" required />
                    </div>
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
                <TableHead className="hidden sm:table-cell">Status</TableHead>
                <TableHead className="hidden lg:table-cell">Lead</TableHead>
                <TableHead className="hidden md:table-cell">Deadline</TableHead>
                <TableHead className="hidden lg:table-cell">Team</TableHead>
                <TableHead>Progress</TableHead>
                 <TableHead>
                  <span className="sr-only">Actions</span>
                </TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {filteredProjects.map((project) => (
                <TableRow key={project.id}>
                  <TableCell className="font-medium">
                    <div className="font-bold">{project.name}</div>
                    <div className="text-sm text-muted-foreground hidden md:inline">{project.category}</div>
                  </TableCell>
                  <TableCell className="hidden sm:table-cell">
                     <Badge variant="secondary" className="flex items-center gap-2 w-fit">
                        <span className={`h-2 w-2 rounded-full ${statusColors[project.status]}`} />
                        {project.status}
                    </Badge>
                  </TableCell>
                  <TableCell className="hidden lg:table-cell">{project.lead}</TableCell>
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
                      <Progress value={project.progress} className="h-2 w-full max-w-24" />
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
                        <DropdownMenuItem onClick={() => handleAction('View Details clicked', 'This would navigate to a detailed project view.')}>View Details</DropdownMenuItem>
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
        <DialogContent className="sm:max-w-[600px]">
          <DialogHeader>
            <DialogTitle>Edit Project</DialogTitle>
            <DialogDescription>
              Update the details for "{editingProject?.name}".
            </DialogDescription>
          </DialogHeader>
          <form id="edit-project-form" onSubmit={handleEditProjectSubmit} className="space-y-4 py-4 max-h-[70vh] overflow-y-auto pr-4">
             <div className="space-y-2">
              <Label htmlFor="edit-name">Project Name</Label>
              <Input id="edit-name" name="name" defaultValue={editingProject?.name} required />
            </div>
             <div className="space-y-2">
                <Label htmlFor="edit-description">Description</Label>
                <Textarea id="edit-description" name="description" defaultValue={editingProject?.description} required />
            </div>
            <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                    <Label htmlFor="edit-category">Category</Label>
                    <Input id="edit-category" name="category" defaultValue={editingProject?.category} required />
                </div>
                <div className="space-y-2">
                    <Label htmlFor="edit-lead">Project Lead</Label>
                    <Input id="edit-lead" name="lead" defaultValue={editingProject?.lead} required />
                </div>
            </div>
            <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                    <Label htmlFor="edit-budget">Budget</Label>
                    <Input id="edit-budget" name="budget" defaultValue={editingProject?.budget} required />
                </div>
                <div className="space-y-2">
                    <Label htmlFor="edit-deadline">Deadline</Label>
                    <Input id="edit-deadline" name="deadline" type="date" defaultValue={editingProject?.deadline} required />
                </div>
            </div>
            <div className="space-y-2">
              <Label htmlFor="edit-progress">Progress ({editingProgress}%)</Label>
              <Slider
                id="edit-progress"
                name="progress"
                defaultValue={[editingProgress]}
                max={100}
                step={1}
                onValueChange={(value) => setEditingProgress(value[0])}
              />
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

export default function ProjectsPage() {
  return (
    <React.Suspense fallback={<div>Loading...</div>}>
      <ProjectsPageContent />
    </React.Suspense>
  )
}
