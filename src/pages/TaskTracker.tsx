import { useTaskStore } from '@/stores/taskStore';
import { TaskForm } from '@/components/TaskForm';
import { TaskList } from '@/components/TaskList';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Card, CardContent } from '@/components/ui/card';
import { ClipboardList } from 'lucide-react';
import { TaskFilter } from '@/types/task';

export default function TaskTracker() {
  const { tasks, filter, setFilter, clearCompleted } = useTaskStore();

  const activeCount = tasks.filter((task) => !task.completed).length;
  const completedCount = tasks.filter((task) => task.completed).length;

  return (
    <div className="min-h-screen bg-background">
      <div className="container mx-auto px-4 py-8 max-w-4xl">
        {/* Header */}
        <div className="text-center mb-8">
          <div className="flex items-center justify-center gap-3 mb-2">
            <ClipboardList className="h-10 w-10 text-primary" />
            <h1 className="text-4xl font-bold">Task Tracker</h1>
          </div>
          <p className="text-muted-foreground">
            Organize your tasks and boost your productivity
          </p>
        </div>

        {/* Task Form */}
        <div className="mb-8">
          <TaskForm />
        </div>

        {/* Filter Tabs and Stats */}
        <Card className="mb-6">
          <CardContent className="pt-6">
            <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
              <div className="flex gap-2 flex-wrap">
                <Button
                  variant={filter === 'all' ? 'default' : 'outline'}
                  onClick={() => setFilter('all')}
                  className="flex items-center gap-2"
                >
                  All Tasks
                  <Badge variant="secondary">{tasks.length}</Badge>
                </Button>
                <Button
                  variant={filter === 'active' ? 'default' : 'outline'}
                  onClick={() => setFilter('active')}
                  className="flex items-center gap-2"
                >
                  Active
                  <Badge variant="secondary">{activeCount}</Badge>
                </Button>
                <Button
                  variant={filter === 'completed' ? 'default' : 'outline'}
                  onClick={() => setFilter('completed')}
                  className="flex items-center gap-2"
                >
                  Completed
                  <Badge variant="secondary">{completedCount}</Badge>
                </Button>
              </div>
              
              {completedCount > 0 && (
                <Button
                  variant="destructive"
                  size="sm"
                  onClick={clearCompleted}
                >
                  Clear Completed
                </Button>
              )}
            </div>
          </CardContent>
        </Card>

        {/* Task List */}
        <TaskList />
      </div>
    </div>
  );
}
