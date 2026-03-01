import TaskManager from "@/components/task-manager";

export default function Home() {
  return (
    <main className="flex min-h-screen flex-col items-center bg-background">
      <TaskManager />
    </main>
  );
}
