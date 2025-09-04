"use client"

import { useState, useEffect } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Progress } from "@/components/ui/progress"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import {
  Play,
  Pause,
  Square,
  Clock,
  Coffee,
  Target,
  Calendar,
  Timer,
  BookOpen,
  Brain,
  Zap,
  CheckCircle,
  AlertCircle,
  TrendingUp,
} from "lucide-react"

interface StudySession {
  id: string
  topic: string
  duration: number // in minutes
  breakInterval: number // in minutes
  status: "planned" | "active" | "break" | "completed" | "paused"
  startTime?: Date
  endTime?: Date
  timeElapsed: number
  focusScore: number
  agentsUsed: string[]
  notes: string[]
}

export default function StudySessionManager() {
  const [sessions, setSessions] = useState<StudySession[]>([
    {
      id: "1",
      topic: "React Hooks Deep Dive",
      duration: 45,
      breakInterval: 25,
      status: "completed",
      startTime: new Date(Date.now() - 2 * 60 * 60 * 1000),
      endTime: new Date(Date.now() - 1 * 60 * 60 * 1000),
      timeElapsed: 45,
      focusScore: 85,
      agentsUsed: ["instructor", "peer"],
      notes: ["Learned useCallback optimization", "Need to practice custom hooks more"],
    },
  ])

  const [activeSession, setActiveSession] = useState<StudySession | null>(null)
  const [timer, setTimer] = useState(0)
  const [isBreak, setIsBreak] = useState(false)
  const [showCreateDialog, setShowCreateDialog] = useState(false)
  const [newSession, setNewSession] = useState({
    topic: "",
    duration: 25,
    breakInterval: 5,
  })
  const [isClient, setIsClient] = useState(false)

  useEffect(() => {
    setIsClient(true)
  }, [])

  useEffect(() => {
    let interval: NodeJS.Timeout | null = null

    if (activeSession && activeSession.status === "active") {
      interval = setInterval(() => {
        setTimer((prev) => {
          const newTime = prev + 1

          // Check if it's time for a break
          if (!isBreak && newTime >= activeSession.breakInterval * 60) {
            setIsBreak(true)
            // Auto-pause for break
            setSessions((prev) => prev.map((s) => (s.id === activeSession.id ? { ...s, status: "break" as const } : s)))
            return 0 // Reset timer for break
          }

          // Check if session is complete
          if (newTime >= activeSession.duration * 60) {
            completeSession()
            return 0
          }

          return newTime
        })
      }, 1000)
    }

    return () => {
      if (interval) clearInterval(interval)
    }
  }, [activeSession, isBreak])

  const createSession = () => {
    if (!newSession.topic) return

    const session: StudySession = {
      id: Date.now().toString(),
      topic: newSession.topic,
      duration: newSession.duration,
      breakInterval: newSession.breakInterval,
      status: "planned",
      timeElapsed: 0,
      focusScore: 0,
      agentsUsed: [],
      notes: [],
    }

    setSessions((prev) => [...prev, session])
    setNewSession({ topic: "", duration: 25, breakInterval: 5 })
    setShowCreateDialog(false)
  }

  const startSession = (sessionId: string) => {
    const session = sessions.find((s) => s.id === sessionId)
    if (!session) return

    setSessions((prev) =>
      prev.map((s) => (s.id === sessionId ? { ...s, status: "active" as const, startTime: new Date() } : s)),
    )
    setActiveSession({ ...session, status: "active", startTime: new Date() })
    setTimer(0)
    setIsBreak(false)
  }

  const pauseSession = () => {
    if (!activeSession) return

    setSessions((prev) =>
      prev.map((s) =>
        s.id === activeSession.id ? { ...s, status: "paused" as const, timeElapsed: s.timeElapsed + timer } : s,
      ),
    )
    setActiveSession((prev) => (prev ? { ...prev, status: "paused" } : null))
  }

  const resumeSession = () => {
    if (!activeSession) return

    setSessions((prev) => prev.map((s) => (s.id === activeSession.id ? { ...s, status: "active" as const } : s)))
    setActiveSession((prev) => (prev ? { ...prev, status: "active" } : null))
  }

  const completeSession = () => {
    if (!activeSession) return

    setSessions((prev) =>
      prev.map((s) =>
        s.id === activeSession.id
          ? {
              ...s,
              status: "completed" as const,
              endTime: new Date(),
              timeElapsed: s.timeElapsed + timer,
              focusScore: Math.floor(Math.random() * 30) + 70, // Simulated focus score
            }
          : s,
      ),
    )
    setActiveSession(null)
    setTimer(0)
    setIsBreak(false)
  }

  const endBreak = () => {
    setIsBreak(false)
    setTimer(0)
    if (activeSession) {
      setSessions((prev) => prev.map((s) => (s.id === activeSession.id ? { ...s, status: "active" as const } : s)))
      setActiveSession((prev) => (prev ? { ...prev, status: "active" } : null))
    }
  }

  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60)
    const secs = seconds % 60
    return `${mins.toString().padStart(2, "0")}:${secs.toString().padStart(2, "0")}`
  }

  const getSessionStatusColor = (status: StudySession["status"]) => {
    switch (status) {
      case "active":
        return "bg-green-100 text-green-700 border-green-200"
      case "break":
        return "bg-yellow-100 text-yellow-700 border-yellow-200"
      case "paused":
        return "bg-gray-100 text-gray-700 border-gray-200"
      case "completed":
        return "bg-blue-100 text-blue-700 border-blue-200"
      case "planned":
        return "bg-purple-100 text-purple-700 border-purple-200"
    }
  }

  const todaySessions = sessions.filter((s) => {
    if (!s.startTime) return s.status === "planned"
    return s.startTime.toDateString() === new Date().toDateString()
  })

  const completedToday = todaySessions.filter((s) => s.status === "completed")
  const totalFocusTime = completedToday.reduce((acc, s) => acc + s.timeElapsed, 0)

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-bold flex items-center gap-2">
            <Timer className="h-6 w-6 text-primary" />
            Study Session Manager
          </h2>
          <p className="text-muted-foreground">Plan and track your focused learning sessions</p>
        </div>

        <Dialog open={showCreateDialog} onOpenChange={setShowCreateDialog}>
          <DialogTrigger asChild>
            <Button className="flex items-center gap-2">
              <Calendar className="h-4 w-4" />
              Plan Session
            </Button>
          </DialogTrigger>
          <DialogContent>
            <DialogHeader>
              <DialogTitle>Plan New Study Session</DialogTitle>
            </DialogHeader>
            <div className="space-y-4">
              <div>
                <Label htmlFor="topic">Study Topic</Label>
                <Input
                  id="topic"
                  value={newSession.topic}
                  onChange={(e) => setNewSession((prev) => ({ ...prev, topic: e.target.value }))}
                  placeholder="e.g., JavaScript Promises"
                />
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <Label htmlFor="duration">Session Duration (minutes)</Label>
                  <Select
                    value={newSession.duration.toString()}
                    onValueChange={(value) => setNewSession((prev) => ({ ...prev, duration: Number.parseInt(value) }))}
                  >
                    <SelectTrigger>
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="15">15 minutes</SelectItem>
                      <SelectItem value="25">25 minutes (Pomodoro)</SelectItem>
                      <SelectItem value="45">45 minutes</SelectItem>
                      <SelectItem value="60">1 hour</SelectItem>
                      <SelectItem value="90">90 minutes</SelectItem>
                    </SelectContent>
                  </Select>
                </div>

                <div>
                  <Label htmlFor="break">Break Interval (minutes)</Label>
                  <Select
                    value={newSession.breakInterval.toString()}
                    onValueChange={(value) =>
                      setNewSession((prev) => ({ ...prev, breakInterval: Number.parseInt(value) }))
                    }
                  >
                    <SelectTrigger>
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="5">5 minutes</SelectItem>
                      <SelectItem value="10">10 minutes</SelectItem>
                      <SelectItem value="15">15 minutes</SelectItem>
                      <SelectItem value="25">25 minutes</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </div>

              <Button onClick={createSession} className="w-full">
                Create Session
              </Button>
            </div>
          </DialogContent>
        </Dialog>
      </div>

      {/* Today's Stats */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <Card>
          <CardContent className="p-4">
            <div className="flex items-center gap-3">
              <div className="p-2 bg-green-100 rounded-lg">
                <CheckCircle className="h-5 w-5 text-green-600" />
              </div>
              <div>
                <p className="text-2xl font-bold">{completedToday.length}</p>
                <p className="text-sm text-muted-foreground">Sessions Today</p>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-4">
            <div className="flex items-center gap-3">
              <div className="p-2 bg-blue-100 rounded-lg">
                <Clock className="h-5 w-5 text-blue-600" />
              </div>
              <div>
                <p className="text-2xl font-bold">{Math.floor(totalFocusTime / 60)}h</p>
                <p className="text-sm text-muted-foreground">Focus Time</p>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-4">
            <div className="flex items-center gap-3">
              <div className="p-2 bg-purple-100 rounded-lg">
                <Brain className="h-5 w-5 text-purple-600" />
              </div>
              <div>
                <p className="text-2xl font-bold">
                  {completedToday.length > 0
                    ? Math.round(completedToday.reduce((acc, s) => acc + s.focusScore, 0) / completedToday.length)
                    : 0}
                  %
                </p>
                <p className="text-sm text-muted-foreground">Avg Focus</p>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-4">
            <div className="flex items-center gap-3">
              <div className="p-2 bg-yellow-100 rounded-lg">
                <Coffee className="h-5 w-5 text-yellow-600" />
              </div>
              <div>
                <p className="text-2xl font-bold">{sessions.filter((s) => s.status === "planned").length}</p>
                <p className="text-sm text-muted-foreground">Planned</p>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Active Session Timer */}
      {activeSession && (
        <Card className="border-2 border-primary shadow-lg">
          <CardHeader className="bg-primary text-primary-foreground">
            <CardTitle className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                {isBreak ? <Coffee className="h-5 w-5" /> : <BookOpen className="h-5 w-5" />}
                {isBreak ? "Break Time" : activeSession.topic}
              </div>
              <Badge className="bg-primary-foreground text-primary">{activeSession.status}</Badge>
            </CardTitle>
          </CardHeader>
          <CardContent className="p-6">
            <div className="text-center space-y-4">
              <div className="text-6xl font-mono font-bold">{formatTime(timer)}</div>

              <Progress
                value={isBreak ? (timer / (5 * 60)) * 100 : (timer / (activeSession.duration * 60)) * 100}
                className="h-3"
              />

              <div className="flex justify-center gap-3">
                {activeSession.status === "active" ? (
                  <Button onClick={pauseSession} variant="outline">
                    <Pause className="h-4 w-4 mr-2" />
                    Pause
                  </Button>
                ) : (
                  <Button onClick={resumeSession}>
                    <Play className="h-4 w-4 mr-2" />
                    Resume
                  </Button>
                )}

                {isBreak ? (
                  <Button onClick={endBreak}>
                    <Zap className="h-4 w-4 mr-2" />
                    End Break
                  </Button>
                ) : (
                  <Button onClick={completeSession} variant="outline">
                    <Square className="h-4 w-4 mr-2" />
                    End Session
                  </Button>
                )}
              </div>

              {isBreak && (
                <div className="bg-yellow-50 p-3 rounded-lg">
                  <p className="text-sm text-yellow-700 flex items-center gap-2">
                    <AlertCircle className="h-4 w-4" />
                    Take a break! Stretch, hydrate, or take a short walk.
                  </p>
                </div>
              )}
            </div>
          </CardContent>
        </Card>
      )}

      {/* Session List */}
      <div className="space-y-4">
        <h3 className="text-lg font-semibold">Today's Sessions</h3>
        {todaySessions.length === 0 ? (
          <Card>
            <CardContent className="p-8 text-center">
              <Calendar className="h-12 w-12 text-muted-foreground mx-auto mb-4" />
              <p className="text-muted-foreground">No sessions planned for today</p>
              <Button onClick={() => setShowCreateDialog(true)} className="mt-4" variant="outline">
                Plan Your First Session
              </Button>
            </CardContent>
          </Card>
        ) : (
          <div className="space-y-3">
            {todaySessions.map((session) => (
              <Card key={session.id} className="border-l-4 border-l-primary">
                <CardContent className="p-4">
                  <div className="flex items-center justify-between">
                    <div className="flex-1">
                      <div className="flex items-center gap-3 mb-2">
                        <h4 className="font-medium">{session.topic}</h4>
                        <Badge className={getSessionStatusColor(session.status)}>{session.status}</Badge>
                        {session.status === "completed" && (
                          <Badge variant="outline" className="flex items-center gap-1">
                            <TrendingUp className="h-3 w-3" />
                            {session.focusScore}% focus
                          </Badge>
                        )}
                      </div>
                      <div className="flex items-center gap-4 text-sm text-muted-foreground">
                        <span className="flex items-center gap-1">
                          <Clock className="h-3 w-3" />
                          {session.duration} min
                        </span>
                        {session.startTime && (
                          <span className="flex items-center gap-1">
                            <Calendar className="h-3 w-3" />
                            {isClient ? session.startTime.toLocaleTimeString() : "--:--:--"}
                          </span>
                        )}
                        {session.timeElapsed > 0 && (
                          <span className="flex items-center gap-1">
                            <Target className="h-3 w-3" />
                            {Math.floor(session.timeElapsed / 60)}m completed
                          </span>
                        )}
                      </div>
                    </div>

                    <div className="flex gap-2">
                      {session.status === "planned" && (
                        <Button onClick={() => startSession(session.id)} size="sm">
                          <Play className="h-4 w-4 mr-1" />
                          Start
                        </Button>
                      )}
                      {session.status === "completed" && (
                        <Button variant="outline" size="sm">
                          <BookOpen className="h-4 w-4 mr-1" />
                          Review
                        </Button>
                      )}
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        )}
      </div>
    </div>
  )
}
