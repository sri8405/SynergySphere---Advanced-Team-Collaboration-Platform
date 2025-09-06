
"use client";

import { useState, useEffect, Suspense } from "react";
import Link from 'next/link';
import { useSearchParams, useRouter } from "next/navigation";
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
import { MoreHorizontal, PlusCircle, File, ListFilter, UserPlus, Trash2, Briefcase } from "lucide-react"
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
import React from "react";
import { Project, TeamMember as ProjectTeamMember, defaultRoles, TeamMember as AppTeamMember } from "./data";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";


const statusColors: { [key: string]: string } = {
  "In Progress": "bg-blue-500",
  "On Hold": "bg-yellow-500",
  "Completed": "bg-green-500",
  "Planning": "bg-gray-500",
}

function ProjectsPageContent() {
  const { toast } = useToast();
  const searchParams = useSearchParams();
  const router = useRouter();
  const [projects, setProjects] = useState<Project[]>([]);
  const [statusFilter, setStatusFilter] = useState("All");
  const [isNewProjectDialogOpen, setIsNewProjectDialogOpen] = useState(false);
  const [isEditDialogOpen, setIsEditDialogOpen] = useState(false);
  const [editingProject, setEditingProject] = useState<Project | null>(null);
  const [editingProgress, setEditingProgress] = useState(0);
  const [teamMembers, setTeamMembers] = useState<Omit<ProjectTeamMember, 'src' | 'fallback'>[]>([{ name: '', role: '' }]);
  const [allTeamMembers, setAllTeamMembers] = useState<AppTeamMember[]>([]);

  useEffect(() => {
    const storedProjects = localStorage.getItem('projects');
    if (storedProjects) {
        setProjects(JSON.parse(storedProjects));
    }
    if (searchParams.get('new') === 'true') {
      setIsNewProjectDialogOpen(true);
      // Clean up the URL
      router.replace('/dashboard/projects', undefined);
    }

    const storedTeamMembers = localStorage.getItem('teamMembers');
    if(storedTeamMembers){
      setAllTeamMembers(JSON.parse(storedTeamMembers));
    }
  }, [searchParams, router]);

  useEffect(() => {
      localStorage.setItem('projects', JSON.stringify(projects));
  }, [projects]);


  useEffect(() => {
    if (editingProject) {
        setEditingProgress(editingProject.progress);
        setTeamMembers(editingProject.team.map(m => ({name: m.name, role: m.role})));
    } else {
        setTeamMembers([{ name: '', role: defaultRoles[0] }]);
    }
  }, [editingProject]);
  
  const handleTeamMemberChange = (index: number, field: 'name' | 'role', value: string) => {
    const newTeamMembers = [...teamMembers];
    newTeamMembers[index][field] = value;
    setTeamMembers(newTeamMembers);
  };

  const addTeamMember = () => {
    setTeamMembers([...teamMembers, { name: '', role: defaultRoles[0] }]);
  };

  const removeTeamMember = (index: number) => {
    const newTeamMembers = teamMembers.filter((_, i) => i !== index);
    setTeamMembers(newTeamMembers);
  };

  const handleExport = () => {
    if (projects.length === 0) {
      toast({
        title: "No Projects to Export",
        description: "Create a project before exporting.",
        variant: "destructive"
      });
      return;
    }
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
    toast({
      title: "Exported",
      description: "Project data has been exported as CSV.",
    });
  };

  const handleNewProjectSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const formData = new FormData(event.currentTarget);
    
    const filledTeamMembers = teamMembers.filter(m => m.name);
    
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
      team: filledTeamMembers.map((m) => {
          const memberDetails = allTeamMembers.find(atm => atm.name === m.name);
          return {
              ...m, 
              src: memberDetails?.avatar || `https://picsum.photos/seed/${m.name}/32`, 
              fallback: m.name.substring(0,2).toUpperCase()
          }
      }),
    };
    setProjects(prev => [newProject, ...prev]);
    setIsNewProjectDialogOpen(false);
    setTeamMembers([{ name: '', role: '' }]);
    toast({ title: "Project Created", description: `Project "${newProject.name}" has been successfully created.` });
  };
  
  const handleEditProjectSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (!editingProject) return;

    const formData = new FormData(event.currentTarget);
    const filledTeamMembers = teamMembers.filter(m => m.name);

    const updatedProject: Project = {
      ...editingProject,
      name: formData.get("name") as string,
      description: formData.get("description") as string,
      category: formData.get("category") as string,
      lead: formData.get("lead") as string,
      budget: formData.get("budget") as string,
      deadline: formData.get("deadline") as string,
      progress: editingProgress,
      team: filledTeamMembers.map((m) => {
        const memberDetails = allTeamMembers.find(atm => atm.name === m.name);
         return {
            ...m, 
            src: memberDetails?.avatar || `https://picsum.photos/seed/${m.name}/32`, 
            fallback: m.name.substring(0,2).toUpperCase()
          }
      }),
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
  };

  const filteredProjects = projects.filter(p => statusFilter === "All" || p.status === statusFilter);
  const availableTeamMembers = allTeamMembers.filter(atm => !teamMembers.some(tm => tm.name === atm.name));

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
                  <DropdownMenuRadioItem value="Planning">Planning</DropdownMenuRadioItem>
                  <DropdownMenuRadioItem value="In Progress">In Progress</DropdownMenuRadioItem>
                  <DropdownMenuRadioItem value="On Hold">On Hold</DropdownMenuRadioItem>
                  <DropdownMenuRadioItem value="Completed">Completed</DropdownMenuRadioItem>
                </DropdownMenuRadioGroup>
              </DropdownMenuContent>
            </DropdownMenu>
            <Button variant="outline" onClick={handleExport}>
                <File className="h-4 w-4 mr-2" />
                Export
            </Button>
            <Dialog open={isNewProjectDialogOpen} onOpenChange={(isOpen) => { setIsNewProjectDialogOpen(isOpen); if (!isOpen) { setEditingProject(null); setTeamMembers([{ name: '', role: defaultRoles[0] }]); } }}>
              <DialogTrigger asChild>
                <Button onClick={() => setIsNewProjectDialogOpen(true)}>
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
                <form id="project-form" onSubmit={handleNewProjectSubmit} className="space-y-4 py-4 max-h-[70vh] overflow-y-auto pr-4">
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
                  <div className="space-y-4">
                      <Label>Team Members</Label>
                      {teamMembers.map((member, index) => (
                          <div key={index} className="flex items-center gap-2">
                              <Select onValueChange={(value) => handleTeamMemberChange(index, 'name', value)} value={member.name}>
                                <SelectTrigger>
                                  <SelectValue placeholder="Select a team member" />
                                </SelectTrigger>
                                <SelectContent>
                                    {member.name && <SelectItem value={member.name}>{member.name}</SelectItem>}
                                    {availableTeamMembers.map(atm => <SelectItem key={atm.name} value={atm.name}>{atm.name}</SelectItem>)}
                                </SelectContent>
                              </Select>
                               <Select onValueChange={(value) => handleTeamMemberChange(index, 'role', value)} defaultValue={member.role}>
                                <SelectTrigger>
                                  <SelectValue placeholder="Select a role" />
                                </SelectTrigger>
                                <SelectContent>
                                  {defaultRoles.map(role => <SelectItem key={role} value={role}>{role}</SelectItem>)}
                                </SelectContent>
                              </Select>
                              <Button type="button" variant="ghost" size="icon" onClick={() => removeTeamMember(index)}>
                                  <Trash2 className="h-4 w-4 text-destructive" />
                              </Button>
                          </div>
                      ))}
                      <Button type="button" variant="outline" size="sm" onClick={addTeamMember} disabled={availableTeamMembers.length === 0 && teamMembers.length >= allTeamMembers.length}>
                          <UserPlus className="h-4 w-4 mr-2"/>
                          Add Member
                      </Button>
                  </div>
                </form>
                <DialogFooter>
                  <Button variant="ghost" onClick={() => setIsNewProjectDialogOpen(false)}>Cancel</Button>
                  <Button type="submit" form="project-form">Create Project</Button>
                </DialogFooter>
              </DialogContent>
            </Dialog>
        </div>
      </div>
      <Card>
        <CardContent className="pt-6">
           {filteredProjects.length > 0 ? (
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
                        <DropdownMenuItem asChild>
                          <Link href={`/dashboard/projects/${project.id}`}>View Details</Link>
                        </DropdownMenuItem>
                        <DropdownMenuItem onClick={() => openEditDialog(project)}>Edit</DropdownMenuItem>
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
            ) : (
             <div className="text-center py-12 border-2 border-dashed rounded-lg flex flex-col items-center">
                <Briefcase className="h-12 w-12 text-muted-foreground mb-4" />
                <h3 className="text-xl font-semibold">No Projects Found</h3>
                <p className="text-muted-foreground mb-4">Click the button below to create your first project.</p>
                <Button onClick={() => setIsNewProjectDialogOpen(true)}>
                  <PlusCircle className="h-4 w-4 mr-2" />
                  New Project
                </Button>
            </div>
            )}
        </CardContent>
      </Card>

      {/* Edit Project Dialog */}
      <Dialog open={isEditDialogOpen} onOpenChange={(isOpen) => { setIsEditDialogOpen(isOpen); if (!isOpen) setEditingProject(null); }}>
        <DialogContent className="sm:max-w-[600px]">
          <DialogHeader>
            <DialogTitle>Edit Project</DialogTitle>
            <DialogDescription>
              Update the details for "{editingProject?.name}".
            </DialogDescription>
          </DialogHeader>
          {editingProject && (
          <form id="edit-project-form" onSubmit={handleEditProjectSubmit} className="space-y-4 py-4 max-h-[70vh] overflow-y-auto pr-4">
             <div className="space-y-2">
              <Label htmlFor="edit-name">Project Name</Label>
              <Input id="edit-name" name="name" defaultValue={editingProject.name} required />
            </div>
             <div className="space-y-2">
                <Label htmlFor="edit-description">Description</Label>
                <Textarea id="edit-description" name="description" defaultValue={editingProject.description} required />
            </div>
            <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                    <Label htmlFor="edit-category">Category</Label>
                    <Input id="edit-category" name="category" defaultValue={editingProject.category} required />
                </div>
                <div className="space-y-2">
                    <Label htmlFor="edit-lead">Project Lead</Label>
                    <Input id="edit-lead" name="lead" defaultValue={editingProject.lead} required />
                </div>
            </div>
            <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                    <Label htmlFor="edit-budget">Budget</Label>
                    <Input id="edit-budget" name="budget" defaultValue={editingProject.budget} required />
                </div>
                <div className="space-y-2">
                    <Label htmlFor="edit-deadline">Deadline</Label>
                    <Input id="edit-deadline" name="deadline" type="date" defaultValue={editingProject.deadline} required />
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
            <div className="space-y-4">
                <Label>Team Members</Label>
                {teamMembers.map((member, index) => (
                    <div key={index} className="flex items-center gap-2">
                        <Select onValueChange={(value) => handleTeamMemberChange(index, 'name', value)} value={member.name}>
                          <SelectTrigger>
                            <SelectValue placeholder="Select a team member" />
                          </SelectTrigger>
                          <SelectContent>
                              {member.name && <SelectItem value={member.name}>{member.name}</SelectItem>}
                              {availableTeamMembers.map(atm => <SelectItem key={atm.name} value={atm.name}>{atm.name}</SelectItem>)}
                          </SelectContent>
                        </Select>
                         <Select onValueChange={(value) => handleTeamMemberChange(index, 'role', value)} defaultValue={member.role}>
                            <SelectTrigger>
                              <SelectValue placeholder="Select a role" />
                            </SelectTrigger>
                            <SelectContent>
                              {defaultRoles.map(role => <SelectItem key={role} value={role}>{role}</SelectItem>)}
                            </SelectContent>
                          </Select>
                        <Button type="button" variant="ghost" size="icon" onClick={() => removeTeamMember(index)}>
                            <Trash2 className="h-4 w-4 text-destructive" />
                        </Button>
                    </div>
                ))}
                <Button type="button" variant="outline" size="sm" onClick={addTeamMember} disabled={availableTeamMembers.length === 0 && teamMembers.length >= allTeamMembers.length}>
                    <UserPlus className="h-4 w-4 mr-2"/>
                    Add Member
                </Button>
            </div>
          </form>
          )}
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
    <Suspense fallback={<div>Loading...</div>}>
      <ProjectsPageContent />
    </Suspense>
  )
}
