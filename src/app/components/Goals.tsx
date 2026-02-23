import { useState, useEffect } from "react";
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
} from "./ui/card";
import { Button } from "./ui/button";
import { Input } from "./ui/input";
import {
  Trash2,
  Plus,
  Edit2,
  TrendingUp,
  Check,
} from "lucide-react";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogFooter,
} from "./ui/dialog";
import { Label } from "./ui/label";
import { Textarea } from "./ui/textarea";
import { Progress } from "./ui/progress";
import { Badge } from "./ui/badge";

interface Goal {
  id: string;
  title: string;
  description: string;
  targetValue: number;
  currentValue: number;
  unit: string;
  progress: number;
  category: string;
  createdAt: string;
  completedAt?: string;
}

export function Goals() {
  const [goals, setGoals] = useState<Goal[]>([]);
  const [isAddDialogOpen, setIsAddDialogOpen] = useState(false);
  const [editingGoal, setEditingGoal] = useState<Goal | null>(
    null,
  );
  const [updatingProgress, setUpdatingProgress] =
    useState<Goal | null>(null);
  const [newGoal, setNewGoal] = useState({
    title: "",
    description: "",
    targetValue: 100,
    currentValue: 0,
    unit: "",
    category: "Personal",
  });

  useEffect(() => {
    const savedGoals = localStorage.getItem("goals");
    if (savedGoals) {
      setGoals(JSON.parse(savedGoals));
    }
  }, []);

  const saveGoals = (updatedGoals: Goal[]) => {
    setGoals(updatedGoals);
    localStorage.setItem("goals", JSON.stringify(updatedGoals));
  };

  const calculateProgress = (
    current: number,
    target: number,
  ) => {
    return Math.min((current / target) * 100, 100);
  };

  const addGoal = () => {
    if (!newGoal.title.trim()) return;

    const goal: Goal = {
      id: Date.now().toString(),
      title: newGoal.title,
      description: newGoal.description,
      targetValue: newGoal.targetValue,
      currentValue: newGoal.currentValue,
      unit: newGoal.unit,
      progress: calculateProgress(
        newGoal.currentValue,
        newGoal.targetValue,
      ),
      category: newGoal.category,
      createdAt: new Date().toISOString(),
    };

    saveGoals([...goals, goal]);
    setNewGoal({
      title: "",
      description: "",
      targetValue: 100,
      currentValue: 0,
      unit: "",
      category: "Personal",
    });
    setIsAddDialogOpen(false);
  };

  const updateGoal = () => {
    if (!editingGoal || !editingGoal.title.trim()) return;

    const updatedGoals = goals.map((g) =>
      g.id === editingGoal.id
        ? {
            ...editingGoal,
            progress: calculateProgress(
              editingGoal.currentValue,
              editingGoal.targetValue,
            ),
          }
        : g,
    );
    saveGoals(updatedGoals);
    setEditingGoal(null);
  };

  const updateProgress = (value: number) => {
    if (!updatingProgress) return;

    const isCompleting =
      value >= updatingProgress.targetValue &&
      updatingProgress.currentValue <
        updatingProgress.targetValue;

    const updatedGoals = goals.map((g) =>
      g.id === updatingProgress.id
        ? {
            ...g,
            currentValue: value,
            progress: calculateProgress(value, g.targetValue),
            completedAt: isCompleting
              ? new Date().toISOString()
              : g.completedAt,
          }
        : g,
    );
    saveGoals(updatedGoals);
    setUpdatingProgress(null);
  };

  const deleteGoal = (id: string) => {
    saveGoals(goals.filter((goal) => goal.id !== id));
  };

  const activeGoals = goals.filter(
    (g) => g.currentValue < g.targetValue,
  );
  const completedGoals = goals.filter(
    (g) => g.currentValue >= g.targetValue,
  );

  return (
    <div className="max-w-5xl">
      <div className="flex justify-between items-center mb-8">
        <div>
          <h2 className="text-3xl font-bold text-gray-900 mb-2">
            Goals
          </h2>
          <p className="text-gray-600">
            {activeGoals.length} active, {completedGoals.length}{" "}
            completed
          </p>
        </div>
        <Button
          onClick={() => setIsAddDialogOpen(true)}
          className="bg-gradient-to-r from-purple-500 to-blue-500"
        >
          <Plus className="w-4 h-4 mr-2" />
          Add Goal
        </Button>
      </div>

      {/* Active Goals */}
      {activeGoals.length > 0 && (
        <div className="mb-8">
          <h3 className="text-lg font-semibold mb-4 text-gray-700">
            Active Goals
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {activeGoals.map((goal) => (
              <Card
                key={goal.id}
                className="hover:shadow-lg transition-shadow"
              >
                <CardHeader>
                  <div className="flex justify-between items-start">
                    <div className="flex-1">
                      <CardTitle className="text-lg">
                        {goal.title}
                      </CardTitle>
                      {goal.description && (
                        <p className="text-sm text-gray-600 mt-1">
                          {goal.description}
                        </p>
                      )}
                    </div>
                    <Badge variant="outline">
                      {goal.category}
                    </Badge>
                  </div>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    <div>
                      <div className="flex justify-between text-sm mb-2">
                        <span className="text-gray-600">
                          Progress
                        </span>
                        <span className="font-semibold">
                          {goal.currentValue} /{" "}
                          {goal.targetValue} {goal.unit}
                        </span>
                      </div>
                      <Progress
                        value={goal.progress}
                        className="h-2"
                      />
                      <p className="text-xs text-gray-500 mt-1 text-right">
                        {goal.progress.toFixed(1)}% complete
                      </p>
                    </div>

                    <div className="flex gap-2 pt-2">
                      <Button
                        variant="outline"
                        size="sm"
                        className="flex-1"
                        onClick={() =>
                          setUpdatingProgress(goal)
                        }
                      >
                        <TrendingUp className="w-4 h-4 mr-1" />
                        Update
                      </Button>
                      <Button
                        variant="ghost"
                        size="sm"
                        onClick={() => setEditingGoal(goal)}
                      >
                        <Edit2 className="w-4 h-4" />
                      </Button>
                      <Button
                        variant="ghost"
                        size="sm"
                        onClick={() => deleteGoal(goal.id)}
                      >
                        <Trash2 className="w-4 h-4 text-red-500" />
                      </Button>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      )}

      {/* Completed Goals */}
      {completedGoals.length > 0 && (
        <div>
          <h3 className="text-lg font-semibold mb-4 text-gray-700 flex items-center gap-2">
            <Check className="w-5 h-5 text-green-600" />
            Completed Goals
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {completedGoals.map((goal) => (
              <Card
                key={goal.id}
                className="border-green-200 bg-green-50/50"
              >
                <CardHeader>
                  <div className="flex justify-between items-start">
                    <div className="flex-1">
                      <CardTitle className="text-lg flex items-center gap-2">
                        {goal.title}
                        <Check className="w-5 h-5 text-green-600" />
                      </CardTitle>
                      {goal.description && (
                        <p className="text-sm text-gray-600 mt-1">
                          {goal.description}
                        </p>
                      )}
                    </div>
                    <Badge variant="outline">
                      {goal.category}
                    </Badge>
                  </div>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    <div>
                      <div className="flex justify-between text-sm mb-2">
                        <span className="text-gray-600">
                          Achieved
                        </span>
                        <span className="font-semibold text-green-700">
                          {goal.currentValue} /{" "}
                          {goal.targetValue} {goal.unit}
                        </span>
                      </div>
                      <Progress value={100} className="h-2" />
                    </div>

                    <Button
                      variant="ghost"
                      size="sm"
                      onClick={() => deleteGoal(goal.id)}
                      className="w-full"
                    >
                      <Trash2 className="w-4 h-4 mr-2 text-red-500" />
                      Remove
                    </Button>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      )}

      {goals.length === 0 && (
        <Card className="text-center py-12">
          <CardContent>
            <p className="text-gray-500">
              No goals yet. Create your first goal to start
              tracking your progress!
            </p>
          </CardContent>
        </Card>
      )}

      {/* Add Goal Dialog */}
      <Dialog
        open={isAddDialogOpen}
        onOpenChange={setIsAddDialogOpen}
      >
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Add New Goal</DialogTitle>
          </DialogHeader>
          <div className="space-y-4 py-4">
            <div>
              <Label htmlFor="title">Title</Label>
              <Input
                id="title"
                value={newGoal.title}
                onChange={(e) =>
                  setNewGoal({
                    ...newGoal,
                    title: e.target.value,
                  })
                }
                placeholder="e.g., Read 12 books this year"
                className="mt-1"
              />
            </div>
            <div>
              <Label htmlFor="description">Description</Label>
              <Textarea
                id="description"
                value={newGoal.description}
                onChange={(e) =>
                  setNewGoal({
                    ...newGoal,
                    description: e.target.value,
                  })
                }
                placeholder="Enter goal description (optional)"
                className="mt-1"
              />
            </div>
            <div className="grid grid-cols-3 gap-4">
              <div className="col-span-1">
                <Label htmlFor="current">Current</Label>
                <Input
                  id="current"
                  type="number"
                  value={newGoal.currentValue}
                  onChange={(e) =>
                    setNewGoal({
                      ...newGoal,
                      currentValue:
                        parseFloat(e.target.value) || 0,
                    })
                  }
                  className="mt-1"
                />
              </div>
              <div className="col-span-1">
                <Label htmlFor="target">Target</Label>
                <Input
                  id="target"
                  type="number"
                  value={newGoal.targetValue}
                  onChange={(e) =>
                    setNewGoal({
                      ...newGoal,
                      targetValue:
                        parseFloat(e.target.value) || 100,
                    })
                  }
                  className="mt-1"
                />
              </div>
              <div className="col-span-1">
                <Label htmlFor="unit">Unit</Label>
                <Input
                  id="unit"
                  value={newGoal.unit}
                  onChange={(e) =>
                    setNewGoal({
                      ...newGoal,
                      unit: e.target.value,
                    })
                  }
                  placeholder="books"
                  className="mt-1"
                />
              </div>
            </div>
            <div>
              <Label htmlFor="category">Category</Label>
              <Input
                id="category"
                value={newGoal.category}
                onChange={(e) =>
                  setNewGoal({
                    ...newGoal,
                    category: e.target.value,
                  })
                }
                placeholder="Personal, Health, Career, etc."
                className="mt-1"
              />
            </div>
          </div>
          <DialogFooter>
            <Button
              variant="outline"
              onClick={() => setIsAddDialogOpen(false)}
            >
              Cancel
            </Button>
            <Button onClick={addGoal}>Add Goal</Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      {/* Edit Goal Dialog */}
      <Dialog
        open={!!editingGoal}
        onOpenChange={() => setEditingGoal(null)}
      >
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Edit Goal</DialogTitle>
          </DialogHeader>
          {editingGoal && (
            <div className="space-y-4 py-4">
              <div>
                <Label htmlFor="edit-title">Title</Label>
                <Input
                  id="edit-title"
                  value={editingGoal.title}
                  onChange={(e) =>
                    setEditingGoal({
                      ...editingGoal,
                      title: e.target.value,
                    })
                  }
                  className="mt-1"
                />
              </div>
              <div>
                <Label htmlFor="edit-description">
                  Description
                </Label>
                <Textarea
                  id="edit-description"
                  value={editingGoal.description}
                  onChange={(e) =>
                    setEditingGoal({
                      ...editingGoal,
                      description: e.target.value,
                    })
                  }
                  className="mt-1"
                />
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <Label htmlFor="edit-target">
                    Target Value
                  </Label>
                  <Input
                    id="edit-target"
                    type="number"
                    value={editingGoal.targetValue}
                    onChange={(e) =>
                      setEditingGoal({
                        ...editingGoal,
                        targetValue:
                          parseFloat(e.target.value) || 100,
                      })
                    }
                    className="mt-1"
                  />
                </div>
                <div>
                  <Label htmlFor="edit-unit">Unit</Label>
                  <Input
                    id="edit-unit"
                    value={editingGoal.unit}
                    onChange={(e) =>
                      setEditingGoal({
                        ...editingGoal,
                        unit: e.target.value,
                      })
                    }
                    className="mt-1"
                  />
                </div>
              </div>
              <div>
                <Label htmlFor="edit-category">Category</Label>
                <Input
                  id="edit-category"
                  value={editingGoal.category}
                  onChange={(e) =>
                    setEditingGoal({
                      ...editingGoal,
                      category: e.target.value,
                    })
                  }
                  className="mt-1"
                />
              </div>
            </div>
          )}
          <DialogFooter>
            <Button
              variant="outline"
              onClick={() => setEditingGoal(null)}
            >
              Cancel
            </Button>
            <Button onClick={updateGoal}>Save Changes</Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      {/* Update Progress Dialog */}
      <Dialog
        open={!!updatingProgress}
        onOpenChange={() => setUpdatingProgress(null)}
      >
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Update Progress</DialogTitle>
          </DialogHeader>
          {updatingProgress && (
            <div className="space-y-4 py-4">
              <div>
                <p className="text-sm text-gray-600 mb-4">
                  {updatingProgress.title}
                </p>
                <Label htmlFor="progress-value">
                  Current Progress ({updatingProgress.unit})
                </Label>
                <Input
                  id="progress-value"
                  type="number"
                  defaultValue={updatingProgress.currentValue}
                  onChange={(e) => {
                    const value =
                      parseFloat(e.target.value) || 0;
                    const progress = calculateProgress(
                      value,
                      updatingProgress.targetValue,
                    );
                    const preview = document.getElementById(
                      "progress-preview",
                    );
                    if (preview) {
                      preview.textContent = `${progress.toFixed(1)}% complete`;
                    }
                  }}
                  className="mt-1"
                />
                <p
                  id="progress-preview"
                  className="text-xs text-gray-500 mt-1"
                >
                  {updatingProgress.progress.toFixed(1)}%
                  complete
                </p>
              </div>
            </div>
          )}
          <DialogFooter>
            <Button
              variant="outline"
              onClick={() => setUpdatingProgress(null)}
            >
              Cancel
            </Button>
            <Button
              onClick={() => {
                const input = document.getElementById(
                  "progress-value",
                ) as HTMLInputElement;
                if (input) {
                  updateProgress(parseFloat(input.value) || 0);
                }
              }}
            >
              Update Progress
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  );
}