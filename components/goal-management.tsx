"use client"

import { useState } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { Badge } from "@/components/ui/badge"
import { Progress } from "@/components/ui/progress"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog"
import { Label } from "@/components/ui/label"
import { Target, Plus, Calendar, CheckCircle, Clock, Flag, TrendingUp, Star, Award, Zap } from "lucide-react"

interface Goal {
  id: string
  title: string
  description: string
  category: "academic" | "skill" | "project" | "habit"
  priority: "low" | "medium" | "high"
  deadline: Date
  progress: number
  milestones: Milestone[]
  status: "active" | "completed" | "paused"
  createdAt: Date
}

interface Milestone {
  id: string
  title: string
  completed: boolean
  completedAt?: Date
}

export default function GoalManagement() {
  const [goals, setGoals] = useState<Goal[]>([
    {
      id: "1",
      title: "Master React Hooks",
      description: "Learn and practice all React hooks including custom hooks",
      category: "skill",
      priority: "high",
      deadline: new Date(Date.now() + 30 * 24 * 60 * 60 * 1000),
      progress: 65,
      milestones: [
        { id: "1", title: "Learn useState and useEffect", completed: true, completedAt: new Date() },
        { id: "2", title: "Practice useContext and useReducer", completed: true, completedAt: new Date() },
        { id: "3", title: "Build custom hooks", completed: false },
        { id: "4", title: "Create a project using advanced hooks", completed: false },
      ],
      status: "active",
      createdAt: new Date(Date.now() - 7 * 24 * 60 * 60 * 1000),
    },
    {
      id: "2",
      title: "Complete Data Structures Course",
      description: "Finish the comprehensive data structures and algorithms course",
      category: "academic",
      priority: "medium",
      deadline: new Date(Date.now() + 60 * 24 * 60 * 60 * 1000),
      progress: 30,
      milestones: [
        { id: "1", title: "Arrays and Linked Lists", completed: true, completedAt: new Date() },
        { id: "2", title: "Stacks and Queues", completed: false },
        { id: "3", title: "Trees and Graphs", completed: false },
        { id: "4", title: "Sorting Algorithms", completed: false },
      ],
      status: "active",
      createdAt: new Date(Date.now() - 14 * 24 * 60 * 60 * 1000),
    },
  ])

  const [isCreateDialogOpen, setIsCreateDialogOpen] = useState(false)
  const [newGoal, setNewGoal] = useState({
    title: "",
    description: "",
    category: "academic" as Goal["category"],
    priority: "medium" as Goal["priority"],
    deadline: "",
    milestones: [""],
  })

  const createGoal = () => {
    if (!newGoal.title || !newGoal.deadline) return

    const goal: Goal = {
      id: Date.now().toString(),
      title: newGoal.title,
      description: newGoal.description,
      category: newGoal.category,
      priority: newGoal.priority,
      deadline: new Date(newGoal.deadline),
      progress: 0,
      milestones: newGoal.milestones
        .filter((m) => m.trim())
        .map((title, index) => ({
          id: index.toString(),
          title: title.trim(),
          completed: false,
        })),
      status: "active",
      createdAt: new Date(),
    }

    setGoals((prev) => [...prev, goal])
    setNewGoal({
      title: "",
      description: "",
      category: "academic",
      priority: "medium",
      deadline: "",
      milestones: [""],
    })
    setIsCreateDialogOpen(false)
  }

  const toggleMilestone = (goalId: string, milestoneId: string) => {
    setGoals((prev) =>
      prev.map((goal) => {
        if (goal.id === goalId) {
          const updatedMilestones = goal.milestones.map((milestone) => {
            if (milestone.id === milestoneId) {
              return {
                ...milestone,
                completed: !milestone.completed,
                completedAt: !milestone.completed ? new Date() : undefined,
              }
            }
            return milestone
          })

          const completedCount = updatedMilestones.filter((m) => m.completed).length
          const progress = Math.round((completedCount / updatedMilestones.length) * 100)

          return {
            ...goal,
            milestones: updatedMilestones,
            progress,
            status: progress === 100 ? "completed" : "active",
          }
        }
        return goal
      }),
    )
  }

  const getPriorityColor = (priority: Goal["priority"]) => {
    switch (priority) {
      case "high":
        return "text-red-600 bg-red-50 border-red-200"
      case "medium":
        return "text-yellow-600 bg-yellow-50 border-yellow-200"
      case "low":
        return "text-green-600 bg-green-50 border-green-200"
    }
  }

  const getCategoryIcon = (category: Goal["category"]) => {
    switch (category) {
      case "academic":
        return <Flag className="h-4 w-4" />
      case "skill":
        return <Zap className="h-4 w-4" />
      case "project":
        return <Target className="h-4 w-4" />
      case "habit":
        return <TrendingUp className="h-4 w-4" />
    }
  }

  const activeGoals = goals.filter((g) => g.status === "active")
  const completedGoals = goals.filter((g) => g.status === "completed")

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-bold flex items-center gap-2">
            <Target className="h-6 w-6 text-primary" />
            Goal Management
          </h2>
          <p className="text-muted-foreground">Track your learning objectives and milestones</p>
        </div>

        <Dialog open={isCreateDialogOpen} onOpenChange={setIsCreateDialogOpen}>
          <DialogTrigger asChild>
            <Button className="flex items-center gap-2">
              <Plus className="h-4 w-4" />
              New Goal
            </Button>
          </DialogTrigger>
          <DialogContent className="max-w-md">
            <DialogHeader>
              <DialogTitle>Create New Goal</DialogTitle>
            </DialogHeader>
            <div className="space-y-4">
              <div>
                <Label htmlFor="title">Goal Title</Label>
                <Input
                  id="title"
                  value={newGoal.title}
                  onChange={(e) => setNewGoal((prev) => ({ ...prev, title: e.target.value }))}
                  placeholder="e.g., Master Python Programming"
                />
              </div>

              <div>
                <Label htmlFor="description">Description</Label>
                <Textarea
                  id="description"
                  value={newGoal.description}
                  onChange={(e) => setNewGoal((prev) => ({ ...prev, description: e.target.value }))}
                  placeholder="Describe your goal in detail..."
                />
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <Label htmlFor="category">Category</Label>
                  <Select
                    value={newGoal.category}
                    onValueChange={(value: Goal["category"]) => setNewGoal((prev) => ({ ...prev, category: value }))}
                  >
                    <SelectTrigger>
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="academic">Academic</SelectItem>
                      <SelectItem value="skill">Skill</SelectItem>
                      <SelectItem value="project">Project</SelectItem>
                      <SelectItem value="habit">Habit</SelectItem>
                    </SelectContent>
                  </Select>
                </div>

                <div>
                  <Label htmlFor="priority">Priority</Label>
                  <Select
                    value={newGoal.priority}
                    onValueChange={(value: Goal["priority"]) => setNewGoal((prev) => ({ ...prev, priority: value }))}
                  >
                    <SelectTrigger>
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="low">Low</SelectItem>
                      <SelectItem value="medium">Medium</SelectItem>
                      <SelectItem value="high">High</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </div>

              <div>
                <Label htmlFor="deadline">Deadline</Label>
                <Input
                  id="deadline"
                  type="date"
                  value={newGoal.deadline}
                  onChange={(e) => setNewGoal((prev) => ({ ...prev, deadline: e.target.value }))}
                />
              </div>

              <div>
                <Label>Milestones</Label>
                {newGoal.milestones.map((milestone, index) => (
                  <div key={index} className="flex gap-2 mt-2">
                    <Input
                      value={milestone}
                      onChange={(e) => {
                        const updated = [...newGoal.milestones]
                        updated[index] = e.target.value
                        setNewGoal((prev) => ({ ...prev, milestones: updated }))
                      }}
                      placeholder={`Milestone ${index + 1}`}
                    />
                    {index === newGoal.milestones.length - 1 && (
                      <Button
                        type="button"
                        variant="outline"
                        size="sm"
                        onClick={() =>
                          setNewGoal((prev) => ({
                            ...prev,
                            milestones: [...prev.milestones, ""],
                          }))
                        }
                      >
                        <Plus className="h-4 w-4" />
                      </Button>
                    )}
                  </div>
                ))}
              </div>

              <Button onClick={createGoal} className="w-full">
                Create Goal
              </Button>
            </div>
          </DialogContent>
        </Dialog>
      </div>

      {/* Stats Overview */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <Card>
          <CardContent className="p-4">
            <div className="flex items-center gap-3">
              <div className="p-2 bg-blue-100 rounded-lg">
                <Target className="h-5 w-5 text-blue-600" />
              </div>
              <div>
                <p className="text-2xl font-bold">{activeGoals.length}</p>
                <p className="text-sm text-muted-foreground">Active Goals</p>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-4">
            <div className="flex items-center gap-3">
              <div className="p-2 bg-green-100 rounded-lg">
                <CheckCircle className="h-5 w-5 text-green-600" />
              </div>
              <div>
                <p className="text-2xl font-bold">{completedGoals.length}</p>
                <p className="text-sm text-muted-foreground">Completed</p>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-4">
            <div className="flex items-center gap-3">
              <div className="p-2 bg-yellow-100 rounded-lg">
                <Clock className="h-5 w-5 text-yellow-600" />
              </div>
              <div>
                <p className="text-2xl font-bold">
                  {Math.round(activeGoals.reduce((acc, goal) => acc + goal.progress, 0) / activeGoals.length) || 0}%
                </p>
                <p className="text-sm text-muted-foreground">Avg Progress</p>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-4">
            <div className="flex items-center gap-3">
              <div className="p-2 bg-purple-100 rounded-lg">
                <Award className="h-5 w-5 text-purple-600" />
              </div>
              <div>
                <p className="text-2xl font-bold">
                  {goals.reduce((acc, goal) => acc + goal.milestones.filter((m) => m.completed).length, 0)}
                </p>
                <p className="text-sm text-muted-foreground">Milestones</p>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Active Goals */}
      <div className="space-y-4">
        <h3 className="text-lg font-semibold">Active Goals</h3>
        {activeGoals.map((goal) => (
          <Card key={goal.id} className="border-l-4 border-l-primary">
            <CardHeader>
              <div className="flex items-start justify-between">
                <div className="flex-1">
                  <div className="flex items-center gap-2 mb-2">
                    {getCategoryIcon(goal.category)}
                    <CardTitle className="text-lg">{goal.title}</CardTitle>
                    <Badge className={getPriorityColor(goal.priority)}>{goal.priority}</Badge>
                  </div>
                  <p className="text-muted-foreground text-sm">{goal.description}</p>
                </div>
                <div className="text-right">
                  <div className="text-2xl font-bold text-primary">{goal.progress}%</div>
                  <div className="text-xs text-muted-foreground flex items-center gap-1">
                    <Calendar className="h-3 w-3" />
                    {goal.deadline.toLocaleDateString()}
                  </div>
                </div>
              </div>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                <Progress value={goal.progress} className="h-2" />

                <div className="space-y-2">
                  <h4 className="font-medium text-sm">Milestones</h4>
                  {goal.milestones.map((milestone) => (
                    <div key={milestone.id} className="flex items-center gap-3 p-2 rounded hover:bg-muted/50">
                      <Button
                        variant="ghost"
                        size="sm"
                        className="p-0 h-auto"
                        onClick={() => toggleMilestone(goal.id, milestone.id)}
                      >
                        <CheckCircle
                          className={`h-4 w-4 ${milestone.completed ? "text-green-500" : "text-muted-foreground"}`}
                        />
                      </Button>
                      <span
                        className={`text-sm flex-1 ${milestone.completed ? "line-through text-muted-foreground" : ""}`}
                      >
                        {milestone.title}
                      </span>
                      {milestone.completed && milestone.completedAt && (
                        <span className="text-xs text-green-600">✓ {milestone.completedAt.toLocaleDateString()}</span>
                      )}
                    </div>
                  ))}
                </div>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      {/* Completed Goals */}
      {completedGoals.length > 0 && (
        <div className="space-y-4">
          <h3 className="text-lg font-semibold flex items-center gap-2">
            <Star className="h-5 w-5 text-yellow-500" />
            Completed Goals
          </h3>
          {completedGoals.map((goal) => (
            <Card key={goal.id} className="border-l-4 border-l-green-500 bg-green-50/50">
              <CardContent className="p-4">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <CheckCircle className="h-5 w-5 text-green-500" />
                    <div>
                      <h4 className="font-medium">{goal.title}</h4>
                      <p className="text-sm text-muted-foreground">{goal.description}</p>
                    </div>
                  </div>
                  <Badge className="bg-green-100 text-green-700">Completed</Badge>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      )}
    </div>
  )
}
