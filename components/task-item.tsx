"use client";

import { useState, useRef, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Pencil, Trash2, Check, X, GripVertical } from "lucide-react";
import { cn } from "@/lib/utils";

interface Task {
  _id: string;
  title: string;
}

interface TaskItemProps {
  task: Task;
  index: number;
  onUpdate: (id: string, title: string) => void;
  onDelete: (id: string) => void;
}

export function TaskItem({ task, index, onUpdate, onDelete }: TaskItemProps) {
  const [isEditing, setIsEditing] = useState(false);
  const [editValue, setEditValue] = useState(task.title);
  const [isDeleting, setIsDeleting] = useState(false);
  const [isMounted, setIsMounted] = useState(false);
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    const timer = setTimeout(() => setIsMounted(true), 50 * index);
    return () => clearTimeout(timer);
  }, [index]);

  useEffect(() => {
    if (isEditing && inputRef.current) {
      inputRef.current.focus();
      inputRef.current.select();
    }
  }, [isEditing]);

  const handleSave = () => {
    if (editValue.trim() && editValue !== task.title) {
      onUpdate(task._id, editValue.trim());
    } else {
      setEditValue(task.title);
    }
    setIsEditing(false);
  };

  const handleCancel = () => {
    setEditValue(task.title);
    setIsEditing(false);
  };

  const handleDelete = () => {
    setIsDeleting(true);
    setTimeout(() => onDelete(task._id), 300);
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === "Enter") handleSave();
    if (e.key === "Escape") handleCancel();
  };

  return (
    <li
      className={cn(
        "group relative flex items-center gap-3 rounded-xl border border-border bg-card px-4 py-3.5 transition-all duration-300 ease-out hover:border-primary/30 hover:bg-accent/60 hover:shadow-[0_0_20px_-5px] hover:shadow-primary/10",
        isMounted
          ? "translate-y-0 opacity-100"
          : "translate-y-3 opacity-0",
        isDeleting && "pointer-events-none translate-x-8 scale-95 opacity-0"
      )}
    >
      <GripVertical className="size-4 shrink-0 text-muted-foreground/40 transition-colors group-hover:text-muted-foreground/70" />

      <div className="mr-2 flex size-7 shrink-0 items-center justify-center rounded-lg bg-primary/10 text-xs font-semibold text-primary">
        {index + 1}
      </div>

      {isEditing ? (
        <div className="flex flex-1 items-center gap-2">
          <input
            ref={inputRef}
            value={editValue}
            onChange={(e) => setEditValue(e.target.value)}
            onKeyDown={handleKeyDown}
            className="h-8 flex-1 rounded-lg border border-primary/40 bg-background px-3 text-sm text-foreground outline-none ring-2 ring-primary/20 transition-all placeholder:text-muted-foreground focus:ring-primary/40"
            placeholder="Task title..."
          />
          <Button
            size="icon-sm"
            variant="ghost"
            onClick={handleSave}
            className="text-emerald-400 hover:bg-emerald-400/10 hover:text-emerald-300"
          >
            <Check className="size-4" />
            <span className="sr-only">Save</span>
          </Button>
          <Button
            size="icon-sm"
            variant="ghost"
            onClick={handleCancel}
            className="text-muted-foreground hover:bg-muted hover:text-foreground"
          >
            <X className="size-4" />
            <span className="sr-only">Cancel</span>
          </Button>
        </div>
      ) : (
        <>
          <span className="flex-1 truncate text-sm font-medium text-foreground/90">
            {task.title}
          </span>

          <div className="flex shrink-0 items-center gap-1 opacity-0 transition-opacity duration-200 group-hover:opacity-100">
            <Button
              size="icon-sm"
              variant="ghost"
              onClick={() => setIsEditing(true)}
              className="text-muted-foreground hover:bg-primary/10 hover:text-primary"
            >
              <Pencil className="size-3.5" />
              <span className="sr-only">Edit task</span>
            </Button>
            <Button
              size="icon-sm"
              variant="ghost"
              onClick={handleDelete}
              className="text-muted-foreground hover:bg-destructive/10 hover:text-destructive"
            >
              <Trash2 className="size-3.5" />
              <span className="sr-only">Delete task</span>
            </Button>
          </div>
        </>
      )}
    </li>
  );
}
