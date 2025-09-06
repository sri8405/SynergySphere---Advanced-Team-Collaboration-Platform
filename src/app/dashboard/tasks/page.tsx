
"use client";
import { PlusCircle, MoreHorizontal } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { useToast } from "@/hooks/use-toast";

const columns = [
  {
    title: "To Do",
    tasks: [
      { id: "task-1", title: "Design homepage mockups", priority: "High", points: 8, tags: ["UI/UX"], team: [{ src: "https://picsum.photos/id/30/32", fallback: "AD" }] },
      { id: "task-2", title: "Setup database schema", priority: "Medium", points: 5, tags: ["Backend", "Database"], team: [{ src: "https://picsum.photos/id/31/32", fallback: "BE" }, { src: "https://picsum.photos/id/32/32", fallback: "CF" }] },
    ],
  },
  {
    title: "In Progress",
    tasks: [
      { id: "task-3", title: "Develop API endpoints for user authentication", priority: "High", points: 8, tags: ["Backend", "API"], team: [{ src: "https://picsum.photos/id/33/32", fallback: "DG" }] },
      { id: "task-4", title: "Implement responsive navigation bar", priority: "Low", points: 3, tags: ["Frontend"], team: [{ src: "https://picsum.photos/id/34/32", fallback: "EH" }] },
    ],
  },
  {
    title: "In Review",
    tasks: [
      { id: "task-5", title: "Fix login page CSS bugs", priority: "Medium", points: 3, tags: ["Frontend", "Bug"], team: [{ src: "https://picsum.photos/id/35/32", fallback: "FI" }] },
    ]
  },
  {
    title: "Done",
    tasks: [
      { id: "task-6", title: "Configure project setup with Next.js", priority: "Low", points: 2, tags: ["Setup"], team: [{ src: "https://picsum.photos/id/36/32", fallback: "GJ" }] },
    ],
  },
];

const priorityColors: { [key: string]: string } = {
  High: "bg-red-500 text-white",
  Medium: "bg-yellow-500 text-white",
  Low: "bg-green-500 text-white",
};

export default function TasksPage() {
  const { toast } = useToast();
  return (
    <div className="space-y-6 h-full flex flex-col">
       <div>
          <h1 className="text-3xl font-bold font-headline">Task Board</h1>
          <p className="text-muted-foreground">
            Drag and drop tasks to change their status.
          </p>
        </div>
      <div className="flex-1 -mx-2">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 h-full">
          {columns.map((column) => (
            <div key={column.title} className="flex flex-col gap-4 bg-muted/50 rounded-lg p-4">
              <div className="flex justify-between items-center">
                <h2 className="font-bold font-headline">{column.title} <Badge variant="secondary" className="ml-2">{column.tasks.length}</Badge></h2>
                <Button variant="ghost" size="icon" onClick={() => toast({ title: "Add Task", description: `Add a new task to ${column.title}`})}>
                  <PlusCircle className="h-4 w-4" />
                </Button>
              </div>
              <div className="space-y-4 flex-1 overflow-y-auto">
                {column.tasks.map((task) => (
                  <Card key={task.id} className="cursor-grab active:cursor-grabbing">
                    <CardHeader className="p-4 flex flex-row justify-between items-start">
                      <CardTitle className="text-base font-medium">{task.title}</CardTitle>
                       <Button variant="ghost" size="icon" className="h-6 w-6">
                          <MoreHorizontal className="h-4 w-4" />
                       </Button>
                    </CardHeader>
                    <CardContent className="p-4 pt-0 space-y-4">
                      <div className="flex items-center justify-between text-sm text-muted-foreground">
                        <div className="flex items-center gap-2">
                          <Badge variant="outline" className={priorityColors[task.priority]}>{task.priority}</Badge>
                          <Badge variant="secondary">{task.points} Points</Badge>
                        </div>
                        <div className="flex -space-x-2">
                          {task.team.map((member, i) => (
                            <Avatar key={i} className="border-2 border-card h-7 w-7">
                              <AvatarImage src={member.src} />
                              <AvatarFallback>{member.fallback}</AvatarFallback>
                            </Avatar>
                          ))}
                        </div>
                      </div>
                       <div className="flex gap-2 flex-wrap">
                        {task.tags.map((tag) => (
                          <Badge key={tag} variant="outline" className="text-xs">{tag}</Badge>
                        ))}
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
