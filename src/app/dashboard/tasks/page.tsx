
"use client";

import { useState, useEffect } from "react";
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
  useDroppable,
} from "@dnd-kit/core";
import {
  SortableContext,
  sortableKeyboardCoordinates,
  verticalListSortingStrategy,
  arrayMove,
} from "@dnd-kit/sortable";
import { PlusCircle, MoreHorizontal, Trash2 } from "lucide-react";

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
import { Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from "@/components/ui/dropdown-menu";
import { AlertDialog, AlertDialogAction, AlertDialogCancel, AlertDialogContent, AlertDialogDescription, AlertDialogFooter, AlertDialogHeader, AlertDialogTitle, AlertDialogTrigger } from "@/components/ui/alert-dialog";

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

export type Task = {
  id: string;
  title: string;
  priority: "High" | "Medium" | "Low";
  points: number;
  tags: string[];
  team: { src: string; fallback: string }[];
};
type ColumnId = keyof typeof initialColumns;

function TaskColumn({ 
  title, 
  tasks,
  onAddTask,
  onUpdateTask,
  onDeleteTask
}: { 
  title: ColumnId, 
  tasks: Task[],
  onAddTask: (column: ColumnId, task: Omit<Task, 'id' | 'team'>) => void;
  onUpdateTask: (column: ColumnId, task: Task) => void;
  onDeleteTask: (column: ColumnId, taskId: string) => void;
}) {
    const { setNodeRef } = useDroppable({ id: title });

    return (
        <div ref={setNodeRef} className="flex flex-col gap-4 bg-muted/50 rounded-lg p-4 h-full">
            <div className="flex justify-between items-center">
                <h2 className="font-bold font-headline">
                    {title} <Badge variant="secondary" className="ml-2">{tasks.length}</Badge>
                </h2>
                <TaskDialog 
                  trigger={<Button variant="ghost" size="icon"><PlusCircle className="h-4 w-4" /></Button>}
                  formTitle={`Add Task to "${title}"`}
                  onSave={(taskData) => onAddTask(title, taskData)}
                />
            </div>
            <SortableContext id={title} items={tasks.map(t => t.id)} strategy={verticalListSortingStrategy}>
                <div className="space-y-4 flex-1 overflow-y-auto min-h-[100px]">
                    {tasks.map((task) => (
                        <SortableTaskItem 
                          key={task.id} 
                          task={task} 
                          onUpdateTask={(updatedTask) => onUpdateTask(title, updatedTask)} 
                          onDeleteTask={() => onDeleteTask(title, task.id)}
                        />
                    ))}
                </div>
            </SortableContext>
        </div>
    )
}

function TaskDialog({ trigger, onSave, task, formTitle }: { trigger: React.ReactNode, onSave: (task: Omit<Task, 'id' | 'team'>) => void, task?: Task | null, formTitle: string }) {
    const [isOpen, setIsOpen] = useState(false);
    const [title, setTitle] = useState(task?.title || "");
    const [priority, setPriority] = useState<Task['priority']>(task?.priority || "Medium");
    const [points, setPoints] = useState(task?.points || 0);
    const [tags, setTags] = useState(task?.tags.join(", ") || "");

    useEffect(() => {
        if (task) {
            setTitle(task.title);
            setPriority(task.priority);
            setPoints(task.points);
            setTags(task.tags.join(", "));
        } else {
            setTitle("");
            setPriority("Medium");
            setPoints(0);
            setTags("");
        }
    }, [task, isOpen]);


    const handleSave = () => {
        const taskData = {
            title,
            priority,
            points: Number(points),
            tags: tags.split(",").map(t => t.trim()).filter(Boolean),
        };
        onSave(taskData);
        setIsOpen(false);
    }
    
    return (
        <Dialog open={isOpen} onOpenChange={setIsOpen}>
            <DialogTrigger asChild>{trigger}</DialogTrigger>
            <DialogContent>
                <DialogHeader>
                    <DialogTitle>{formTitle}</DialogTitle>
                </DialogHeader>
                <div className="space-y-4 py-4">
                    <div className="space-y-2">
                        <Label htmlFor="title">Task Title</Label>
                        <Input id="title" value={title} onChange={(e) => setTitle(e.target.value)} placeholder="e.g., Implement dark mode" />
                    </div>
                    <div className="grid grid-cols-2 gap-4">
                        <div className="space-y-2">
                            <Label htmlFor="priority">Priority</Label>
                            <Select value={priority} onValueChange={(value: Task['priority']) => setPriority(value)}>
                                <SelectTrigger>
                                    <SelectValue placeholder="Select priority" />
                                </SelectTrigger>
                                <SelectContent>
                                    <SelectItem value="High">High</SelectItem>
                                    <SelectItem value="Medium">Medium</SelectItem>
                                    <SelectItem value="Low">Low</SelectItem>
                                </SelectContent>
                            </Select>
                        </div>
                        <div className="space-y-2">
                            <Label htmlFor="points">Story Points</Label>
                            <Input id="points" type="number" value={points} onChange={(e) => setPoints(Number(e.target.value))} placeholder="e.g., 5" />
                        </div>
                    </div>
                     <div className="space-y-2">
                        <Label htmlFor="tags">Tags</Label>
                        <Input id="tags" value={tags} onChange={(e) => setTags(e.target.value)} placeholder="e.g., Frontend, UI, Bug" />
                        <p className="text-xs text-muted-foreground">Separate tags with commas.</p>
                    </div>
                </div>
                <DialogFooter>
                    <Button variant="ghost" onClick={() => setIsOpen(false)}>Cancel</Button>
                    <Button onClick={handleSave}>Save Task</Button>
                </DialogFooter>
            </DialogContent>
        </Dialog>
    )
}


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

  const findColumn = (taskId: string): ColumnId | undefined => {
    return (Object.keys(columns) as ColumnId[]).find((key) =>
      columns[key].some((task) => task.id === taskId)
    );
  };

  const handleAddTask = (column: ColumnId, taskData: Omit<Task, 'id' | 'team'>) => {
    const newTask: Task = {
      ...taskData,
      id: `task-${Date.now()}`,
      team: [{ src: `https://picsum.photos/seed/${Date.now()}/32`, fallback: "N" }]
    };
    setColumns(prev => ({
      ...prev,
      [column]: [newTask, ...prev[column]]
    }));
    toast({ title: "Task Added", description: `"${newTask.title}" was added to ${column}.` });
  };
  
  const handleUpdateTask = (column: ColumnId, updatedTask: Task) => {
    setColumns(prev => ({
      ...prev,
      [column]: prev[column].map(t => t.id === updatedTask.id ? updatedTask : t)
    }));
    toast({ title: "Task Updated", description: `"${updatedTask.title}" has been updated.` });
  };
  
  const handleDeleteTask = (column: ColumnId, taskId: string) => {
    const taskTitle = columns[column].find(t => t.id === taskId)?.title;
    setColumns(prev => ({
      ...prev,
      [column]: prev[column].filter(t => t.id !== taskId)
    }));
    toast({ title: "Task Deleted", description: `"${taskTitle}" was deleted.`, variant: "destructive" });
  };

  const handleDragStart = (event: DragStartEvent) => {
    const { active } = event;
    const column = findColumn(active.id as string);
    if (column) {
      const task = columns[column].find(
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
    
    const activeColumn = findColumn(active.id as string);
    const overContainer = over.data.current?.droppableContainer?.id || over.data.current?.sortable?.containerId;

    if (!activeColumn || !overContainer) return;
    
    const activeIndex = columns[activeColumn].findIndex(t => t.id === active.id);
    const overIndex = columns[overContainer as ColumnId].findIndex(t => t.id === over.id);

    if (activeColumn === overContainer) {
        if (activeIndex !== overIndex && overIndex !== -1) {
            setColumns(prev => ({
                ...prev,
                [activeColumn]: arrayMove(prev[activeColumn], activeIndex, overIndex)
            }));
        }
    } else {
        let newColumns = { ...columns };
        const [movedTask] = newColumns[activeColumn].splice(activeIndex, 1);

        const newOverIndex = over.id in newColumns[overContainer as ColumnId].reduce((acc, t) => ({...acc, [t.id]: true}), {})
          ? newColumns[overContainer as ColumnId].findIndex(t => t.id === over.id)
          : newColumns[overContainer as ColumnId].length;

        newColumns[overContainer as ColumnId].splice(newOverIndex, 0, movedTask);
        setColumns(newColumns);
        toast({
            title: "Task Moved",
            description: `Moved "${movedTask.title}" to ${overContainer}.`
        })
    }
  };

  const handleDragOver = (event: any) => {
    const { active, over } = event;
    if (!over) return;

    const activeId = active.id;
    const overId = over.id;

    if (activeId === overId) return;

    const activeColumn = findColumn(activeId);
    let overColumn = findColumn(overId);
    if (!overColumn) {
        overColumn = over.id;
    }


    if (!activeColumn || !overColumn || activeColumn === overColumn) {
      return;
    }

    setColumns((prev) => {
      const activeItems = prev[activeColumn as ColumnId];
      const overItems = prev[overColumn as ColumnId];
      const activeIndex = activeItems.findIndex((t) => t.id === activeId);
      
      const newColumns = { ...prev };
      const [movedItem] = newColumns[activeColumn as ColumnId].splice(activeIndex, 1);
      
      if(over.data.current?.sortable) {
        const overIndex = newColumns[overColumn as ColumnId].findIndex(t => t.id === over.id);
        newColumns[overColumn as ColumnId].splice(overIndex, 0, movedItem);
      } else {
        // Dropping in an empty column
        newColumns[overColumn as ColumnId].push(movedItem);
      }

      return newColumns;
    });
  };


  return (
    <DndContext
      sensors={sensors}
      collisionDetection={closestCenter}
      onDragStart={handleDragStart}
      onDragEnd={handleDragEnd}
      onDragOver={handleDragOver}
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
            {(Object.keys(columns) as ColumnId[]).map((title) => (
              <TaskColumn 
                key={title} 
                title={title} 
                tasks={columns[title]}
                onAddTask={handleAddTask}
                onUpdateTask={handleUpdateTask}
                onDeleteTask={handleDeleteTask}
              />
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


export function TaskCard({ 
  task, 
  isOverlay, 
  onUpdateTask, 
  onDeleteTask 
}: { 
  task: Task, 
  isOverlay?: boolean,
  onUpdateTask?: (updatedTask: Task) => void;
  onDeleteTask?: () => void;
}) {
  const priorityColors: { [key: string]: string } = {
    High: "bg-red-500 text-white",
    Medium: "bg-yellow-500 text-white",
    Low: "bg-green-500 text-white",
  };
  return (
    <Card className={`cursor-grab active:cursor-grabbing ${isOverlay ? 'shadow-lg' : ''}`}>
      <CardHeader className="p-4 flex flex-row justify-between items-start">
        <CardTitle className="text-base font-medium pr-2">{task.title}</CardTitle>
        <DropdownMenu>
            <DropdownMenuTrigger asChild>
                <Button variant="ghost" size="icon" className="h-6 w-6 shrink-0">
                    <MoreHorizontal className="h-4 w-4" />
                </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end">
                <TaskDialog 
                    trigger={<DropdownMenuItem onSelect={(e) => e.preventDefault()}>Edit</DropdownMenuItem>}
                    formTitle="Edit Task"
                    task={task}
                    onSave={(updatedData) => onUpdateTask && onUpdateTask({ ...task, ...updatedData })}
                />
                 <AlertDialog>
                    <AlertDialogTrigger asChild>
                        <DropdownMenuItem onSelect={(e) => e.preventDefault()} className="text-destructive">
                            <Trash2 className="mr-2 h-4 w-4" />
                            Delete
                        </DropdownMenuItem>
                    </AlertDialogTrigger>
                    <AlertDialogContent>
                        <AlertDialogHeader>
                            <AlertDialogTitle>Are you absolutely sure?</AlertDialogTitle>
                            <AlertDialogDescription>
                                This action cannot be undone. This will permanently delete the task "{task.title}".
                            </AlertDialogDescription>
                        </AlertDialogHeader>
                        <AlertDialogFooter>
                            <AlertDialogCancel>Cancel</AlertDialogCancel>
                            <AlertDialogAction onClick={onDeleteTask} className="bg-destructive hover:bg-destructive/90">Yes, delete task</AlertDialogAction>
                        </AlertDialogFooter>
                    </AlertDialogContent>
                </AlertDialog>
            </DropdownMenuContent>
        </DropdownMenu>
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
