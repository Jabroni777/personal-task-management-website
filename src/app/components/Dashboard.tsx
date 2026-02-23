import { useEffect, useState } from "react";
import { Link } from "react-router";
import { Card, CardContent, CardHeader, CardTitle } from "./ui/card";
import { Button } from "./ui/button";
import { CheckSquare, Target, Sparkles, TrendingUp } from "lucide-react";
import { Progress } from "./ui/progress";

interface Task {
  id: string;
  title: string;
  completed: boolean;
}

interface Goal {
  id: string;
  title: string;
  progress: number;
  targetValue: number;
  currentValue: number;
}

interface Affirmation {
  id: string;
  text: string;
}

export function Dashboard() {
  const [tasks, setTasks] = useState<Task[]>([]);
  const [goals, setGoals] = useState<Goal[]>([]);
  const [affirmations, setAffirmations] = useState<Affirmation[]>([]);
  const [dailyAffirmation, setDailyAffirmation] = useState<string>("");

  useEffect(() => {
    // Load data from localStorage
    const savedTasks = localStorage.getItem("tasks");
    const savedGoals = localStorage.getItem("goals");
    const savedAffirmations = localStorage.getItem("affirmations");

    if (savedTasks) setTasks(JSON.parse(savedTasks));
    if (savedGoals) setGoals(JSON.parse(savedGoals));
    if (savedAffirmations) {
      const affirmationsList = JSON.parse(savedAffirmations);
      setAffirmations(affirmationsList);
      
      // Pick a random daily affirmation
      if (affirmationsList.length > 0) {
        const randomIndex = Math.floor(Math.random() * affirmationsList.length);
        setDailyAffirmation(affirmationsList[randomIndex].text);
      }
    }
  }, []);

  const completedTasks = tasks.filter((t) => t.completed).length;
  const totalTasks = tasks.length;
  const taskCompletionRate = totalTasks > 0 ? (completedTasks / totalTasks) * 100 : 0;

  const activeGoals = goals.filter((g) => g.currentValue < g.targetValue).length;
  const completedGoals = goals.filter((g) => g.currentValue >= g.targetValue).length;

  return (
    <div className="max-w-6xl">
      <div className="mb-8">
        <h2 className="text-3xl font-bold text-gray-900 mb-2">Welcome Back!</h2>
        <p className="text-gray-600">Here's your personal growth overview</p>
      </div>

      {/* Daily Affirmation Banner */}
      {dailyAffirmation && (
        <Card className="mb-8 bg-gradient-to-r from-purple-500 to-blue-500 text-white border-0">
          <CardContent className="pt-6">
            <div className="flex items-start gap-4">
              <Sparkles className="w-8 h-8 flex-shrink-0 mt-1" />
              <div>
                <h3 className="font-semibold mb-2">Today's Affirmation</h3>
                <p className="text-lg italic">{dailyAffirmation}</p>
              </div>
            </div>
          </CardContent>
        </Card>
      )}

      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Tasks</CardTitle>
            <CheckSquare className="w-4 h-4 text-purple-600" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">
              {completedTasks}/{totalTasks}
            </div>
            <p className="text-xs text-gray-500 mt-1">
              {taskCompletionRate.toFixed(0)}% completion rate
            </p>
            <Progress value={taskCompletionRate} className="mt-3" />
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Goals</CardTitle>
            <Target className="w-4 h-4 text-blue-600" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{activeGoals}</div>
            <p className="text-xs text-gray-500 mt-1">
              {completedGoals} completed
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Affirmations</CardTitle>
            <Sparkles className="w-4 h-4 text-indigo-600" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{affirmations.length}</div>
            <p className="text-xs text-gray-500 mt-1">Total affirmations</p>
          </CardContent>
        </Card>
      </div>

      {/* Quick Actions */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <CheckSquare className="w-5 h-5" />
              Recent Tasks
            </CardTitle>
          </CardHeader>
          <CardContent>
            {tasks.length === 0 ? (
              <p className="text-gray-500 text-sm mb-4">No tasks yet</p>
            ) : (
              <div className="space-y-2 mb-4">
                {tasks.slice(0, 3).map((task) => (
                  <div
                    key={task.id}
                    className="flex items-center gap-2 text-sm"
                  >
                    <div
                      className={`w-2 h-2 rounded-full ${
                        task.completed ? "bg-green-500" : "bg-gray-300"
                      }`}
                    />
                    <span
                      className={
                        task.completed ? "line-through text-gray-500" : ""
                      }
                    >
                      {task.title}
                    </span>
                  </div>
                ))}
              </div>
            )}
            <Link to="/tasks">
              <Button variant="outline" className="w-full">
                View All Tasks
              </Button>
            </Link>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Target className="w-5 h-5" />
              Active Goals
            </CardTitle>
          </CardHeader>
          <CardContent>
            {goals.length === 0 ? (
              <p className="text-gray-500 text-sm mb-4">No goals yet</p>
            ) : (
              <div className="space-y-3 mb-4">
                {goals
                  .filter((g) => g.currentValue < g.targetValue)
                  .slice(0, 2)
                  .map((goal) => (
                    <div key={goal.id}>
                      <div className="flex justify-between text-sm mb-1">
                        <span>{goal.title}</span>
                        <span className="text-gray-500">
                          {goal.progress.toFixed(0)}%
                        </span>
                      </div>
                      <Progress value={goal.progress} />
                    </div>
                  ))}
              </div>
            )}
            <Link to="/goals">
              <Button variant="outline" className="w-full">
                View All Goals
              </Button>
            </Link>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
