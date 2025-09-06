
"use client";

import { useSortable } from "@dnd-kit/sortable";
import { CSS } from "@dnd-kit/utilities";
import { Task, TaskCard } from "@/app/dashboard/tasks/page";

export function SortableTaskItem({ task, onUpdateTask, onDeleteTask }: { task: Task, onUpdateTask: (task: Task) => void, onDeleteTask: () => void }) {
  const {
    attributes,
    listeners,
    setNodeRef,
    transform,
    transition,
    isDragging,
  } = useSortable({ id: task.id });

  const style = {
    transform: CSS.Transform.toString(transform),
    transition,
    opacity: isDragging ? 0.5 : 1,
  };

  return (
    <div ref={setNodeRef} style={style} {...attributes} {...listeners}>
      <TaskCard task={task} onUpdateTask={onUpdateTask} onDeleteTask={onDeleteTask} />
    </div>
  );
}
