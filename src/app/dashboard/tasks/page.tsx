
"use client";

import { useState } from "react";
import {
  DndContext,
  closestCenter,
  KeyboardSensor,
  PointerSensor,
  useSensor,
  useSensors,
  DragEndEvent,
  DragStartEvent,
  DragOverlay,
} from "@dnd-kit/core";
import {
  SortableContext,
  sortableKeyboardCoordinates,
  verticalListSortingStrategy,
  arrayMove,
} from "@dnd-kit/sortable";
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
import { SortableTaskItem } from "@/components/sortable-task-item";

const initialColumns = {
  "To Do": [
    { id: "task-1", title: "Design homepage mockups", priority: "High", points: 8, tags: ["UI/UX"], team: [{ src: "https://picsum.photos/id/30/32", fallback: "AD" }] },
    { id: "task-2", title: "Setup database schema", priority: "Medium", points: 5, tags: ["Backend", "Database"], team: [{ src: "https://picsum.photos/id/31/32", fallback: "BE" }, { src: "https://picsum.photos/id/32/32", fallback: "CF" }] },
  ],
  "In Progress": [
    { id: "task-3", title: "Develop API endpoints for user authentication", priority: "High", points: 8, tags: ["Backend", "API"], team: [{ src: "https://picsum.photos/id/33/32", fallback: "DG" }] },
    { id: "task-4", title: "Implement responsive navigation bar", priority: "Low", points: 3, tags: ["Frontend"], team: [{ src: "https://picsum.photos/id/34/32", fallback: "EH" }] },
  ],
  "In Review": [
    { id: "task-5", title: "Fix login page CSS bugs", priority: "Medium", points: 3, tags: ["Frontend", "Bug"], team: [{ src: "https://picsum.photos/id/35/32", fallback: "FI" }] },
  ],
  Done: [
    { id: "task-6", title: "Configure project setup with Next.js", priority: "Low", points: 2, tags: ["Setup"], team: [{ src: "https://picsum.photos/id/36/32", fallback: "GJ" }] },
  ],
};

export type Task = typeof initialColumns[keyof typeof initialColumns][0];

export default function TasksPage() {
  const { toast } = useToast();
  const [columns, setColumns] = useState(initialColumns);
  const [activeTask, setActiveTask] = useState<Task | null>(null);

  const sensors = useSensors(
    useSensor(PointerSensor),
    useSensor(KeyboardSensor, {
      coordinateGetter: sortableKeyboardCoordinates,
    })
  );

  const findColumn = (taskId: string) => {
    return Object.keys(columns).find((key) =>
      columns[key as keyof typeof columns].some((task) => task.id === taskId)
    );
  };

  const handleDragStart = (event: DragStartEvent) => {
    const { active } = event;
    const column = findColumn(active.id as string);
    if (column) {
      const task = columns[column as keyof typeof columns].find(
        (task) => task.id === active.id
      );
      if (task) {
        setActiveTask(task);
      }
    }
  };

  const handleDragEnd = (event: DragEndEvent) => {
    const { active, over } = event;
    setActiveTask(null);

    if (!over) return;

    if (active.id !== over.id) {
      setColumns((prev) => {
        const activeColumn = findColumn(active.id as string);
        const overColumnKey = over.data.current?.sortable.containerId || findColumn(over.id as string);
        
        if (!activeColumn || !overColumnKey) return prev;

        const activeIndex = prev[activeColumn as keyof typeof prev].findIndex(
          (task) => task.id === active.id
        );
        let overIndex = prev[overColumnKey as keyof typeof prev].findIndex(
          (task) => task.id === over.id
        );
        if (overIndex < 0) {
            overIndex = prev[overColumnKey as keyof typeof prev].length;
        }

        let newColumns = { ...prev };
        const [movedTask] = newColumns[activeColumn as keyof typeof newColumns].splice(activeIndex, 1);
        
        if (activeColumn === overColumnKey) {
            newColumns[activeColumn as keyof typeof newColumns] = arrayMove(newColumns[activeColumn as keyof typeof newColumns], activeIndex, overIndex);
        } else {
            newColumns[overColumnKey as keyof typeof newColumns].splice(overIndex, 0, movedTask);
        }

        return newColumns;
      });
    }
  };

  return (
    <DndContext
      sensors={sensors}
      collisionDetection={closestCenter}
      onDragStart={handleDragStart}
      onDragEnd={handleDragEnd}
    >
      <div className="space-y-6 h-full flex flex-col">
        <div>
          <h1 className="text-3xl font-bold font-headline">Task Board</h1>
          <p className="text-muted-foreground">
            Drag and drop tasks to change their status.
          </p>
        </div>
        <div className="flex-1 -mx-2">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 h-full items-start">
            {Object.entries(columns).map(([title, tasks]) => (
              <div key={title} className="flex flex-col gap-4 bg-muted/50 rounded-lg p-4 h-full">
                <div className="flex justify-between items-center">
                  <h2 className="font-bold font-headline">
                    {title} <Badge variant="secondary" className="ml-2">{tasks.length}</Badge>
                  </h2>
                  <Button variant="ghost" size="icon" onClick={() => toast({ title: "Add Task", description: `Add a new task to ${title}` })}>
                    <PlusCircle className="h-4 w-4" />
                  </Button>
                </div>
                <SortableContext id={title} items={tasks.map(t => t.id)} strategy={verticalListSortingStrategy}>
                  <div className="space-y-4 flex-1 overflow-y-auto min-h-[100px]">
                    {tasks.map((task) => (
                      <SortableTaskItem key={task.id} task={task} />
                    ))}
                  </div>
                </SortableContext>
              </div>
            ))}
          </div>
        </div>
      </div>
      <DragOverlay>
        {activeTask ? (
            <TaskCard task={activeTask} isOverlay />
        ) : null}
      </DragOverlay>
    </DndContext>
  );
}


export function TaskCard({ task, isOverlay }: { task: Task, isOverlay?: boolean}) {
  const priorityColors: { [key: string]: string } = {
    High: "bg-red-500 text-white",
    Medium: "bg-yellow-500 text-white",
    Low: "bg-green-500 text-white",
  };
  return (
    <Card className={`cursor-grab active:cursor-grabbing ${isOverlay ? 'shadow-lg' : ''}`}>
      <CardHeader className="p-4 flex flex-row justify-between items-start">
        <CardTitle className="text-base font-medium">{task.title}</CardTitle>
        <Button variant="ghost" size="icon" className="h-6 w-6">
          <MoreHorizontal className="h-4 w-4" />
        </Button>
      </CardHeader>
      <CardContent className="p-4 pt-0 space-y-4">
        <div className="flex items-center justify-between text-sm text-muted-foreground">
          <div className="flex items-center gap-2">
            <Badge variant="outline" className={priorityColors[task.priority]}>
              {task.priority}
            </Badge>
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
            <Badge key={tag} variant="outline" className="text-xs">
              {tag}
            </Badge>
          ))}
        </div>
      </CardContent>
    </Card>
  );
}
