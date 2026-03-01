"use client";

import { useEffect, useState, useRef, useCallback } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { TaskItem } from "@/components/task-item";
import { Plus, ListChecks, Sparkles, Inbox } from "lucide-react";

import {
  getTasks,
  createTask,
  deleteTask,
  updateTask,
} from "../services/taskService";

export default function TaskManager() {
  const [tasks, setTasks] = useState([]);
  const [title, setTitle] = useState("");
  const [isLoading, setIsLoading] = useState(true);
  const [isAdding, setIsAdding] = useState(false);

  const inputRef = useRef(null);

  // ================= FETCH TASKS =================
  const fetchTasks = useCallback(async () => {
    try {
      setIsLoading(true);
      const res = await getTasks();
      setTasks(res.data);
    } catch (error) {
      console.error("Fetch Error:", error);
    } finally {
      setIsLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchTasks();
  }, [fetchTasks]);

  // ================= CREATE TASK =================
  const handleAdd = async () => {
    if (!title.trim()) return;

    setIsAdding(true);

    try {
      await createTask({ title });
      setTitle("");
      await fetchTasks();
      inputRef.current?.focus();
    } catch (error) {
      console.error("Create Error:", error);
    } finally {
      setIsAdding(false);
    }
  };

  // ================= DELETE TASK =================
  const handleDelete = async (id) => {
    try {
      await deleteTask(id);
      await fetchTasks();
    } catch (error) {
      console.error("Delete Error:", error);
    }
  };

  // ================= UPDATE TASK =================
  const handleUpdate = async (id, newTitle) => {
    try {
      await updateTask(id, { title: newTitle });
      await fetchTasks();
    } catch (error) {
      console.error("Update Error:", error);
    }
  };

  const handleKeyDown = (e) => {
    if (e.key === "Enter") handleAdd();
  };

  return (
    <div className="mx-auto w-full max-w-2xl px-4 py-12 sm:px-6 lg:py-20">
      {/* Header */}
      <header className="mb-10 text-center">
        <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-primary/20 bg-primary/5 px-4 py-1.5 text-xs font-medium text-primary">
          <Sparkles className="size-3.5" />
          Task Manager
        </div>

        <h1 className="text-3xl font-bold tracking-tight">
          Manage Your Tasks
        </h1>

        <p className="mt-2 text-sm text-muted-foreground">
          Add, edit, and organize your tasks with ease.
        </p>
      </header>

      {/* Input */}
      <div className="mb-8 flex items-center gap-3">
        <div className="relative flex-1">
          <ListChecks className="absolute top-1/2 left-3.5 size-4 -translate-y-1/2 text-muted-foreground/60" />

          <Input
            ref={inputRef}
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            onKeyDown={handleKeyDown}
            placeholder="What needs to be done?"
            className="pl-10 border-2 border-gray-600"
          />
        </div>

        <Button
          onClick={handleAdd}
          disabled={!title.trim() || isAdding}
          className="gap-2"
        >
          <Plus className="size-4" />
          Add Task
        </Button>
      </div>

      {/* Task Count */}
      {tasks.length > 0 && !isLoading && (
        <div className="mb-4 flex items-center justify-between">
          <span className="text-xs uppercase text-muted-foreground">
            {tasks.length} {tasks.length === 1 ? "task" : "tasks"}
          </span>
          <div className="h-px flex-1 bg-border ml-4" />
        </div>
      )}

      {/* Tasks */}
      {isLoading ? (
        <p className="text-center text-muted-foreground">Loading tasks...</p>
      ) : tasks.length === 0 ? (
        <div className="flex flex-col items-center py-16">
          <Inbox className="size-10 text-muted-foreground/60 mb-3" />
          <p>No tasks yet</p>
        </div>
      ) : (
        <ul className="space-y-2">
          {tasks.map((task, index) => (
            <TaskItem
              key={task._id}
              task={task}
              index={index}
              onUpdate={handleUpdate}
              onDelete={handleDelete}
            />
          ))}
        </ul>
      )}

      <footer className="mt-10 text-center">
        <p className="text-xs text-muted-foreground/40">
          Hover over a task to edit or delete it
        </p>
      </footer>
    </div>
  );
}