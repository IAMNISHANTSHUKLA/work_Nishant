"use client"

import { useState } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Progress } from "@/components/ui/progress"
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group"
import { Label } from "@/components/ui/label"
import { CheckCircle, XCircle, Brain, Clock, Award, Lightbulb } from "lucide-react"

interface Question {
  id: string
  question: string
  options: string[]
  correctAnswer: number
  explanation: string
  difficulty: "easy" | "medium" | "hard"
}

interface AssessmentQuizProps {
  topic: string
  questions: Question[]
  onComplete: (score: number, results: any[]) => void
}

export default function AssessmentQuiz({ topic, questions, onComplete }: AssessmentQuizProps) {
  const [currentQuestion, setCurrentQuestion] = useState(0)
  const [selectedAnswers, setSelectedAnswers] = useState<{ [key: number]: number }>({})
  const [showResults, setShowResults] = useState(false)
  const [timeElapsed, setTimeElapsed] = useState(0)
  const [quizStarted, setQuizStarted] = useState(false)

  const handleAnswerSelect = (questionIndex: number, answerIndex: number) => {
    setSelectedAnswers((prev) => ({
      ...prev,
      [questionIndex]: answerIndex,
    }))
  }

  const handleNext = () => {
    if (currentQuestion < questions.length - 1) {
      setCurrentQuestion((prev) => prev + 1)
    } else {
      finishQuiz()
    }
  }

  const finishQuiz = () => {
    const results = questions.map((question, index) => ({
      question: question.question,
      userAnswer: selectedAnswers[index],
      correctAnswer: question.correctAnswer,
      isCorrect: selectedAnswers[index] === question.correctAnswer,
      explanation: question.explanation,
    }))

    const score = results.filter((r) => r.isCorrect).length
    setShowResults(true)
    onComplete(score, results)
  }

  const startQuiz = () => {
    setQuizStarted(true)
    // Start timer
    const timer = setInterval(() => {
      setTimeElapsed((prev) => prev + 1)
    }, 1000)

    return () => clearInterval(timer)
  }

  if (!quizStarted) {
    return (
      <Card className="max-w-2xl mx-auto">
        <CardHeader className="text-center">
          <div className="mx-auto w-16 h-16 bg-gradient-to-br from-blue-500 to-purple-600 rounded-full flex items-center justify-center mb-4">
            <Brain className="h-8 w-8 text-white" />
          </div>
          <CardTitle className="text-2xl">Assessment Quiz: {topic}</CardTitle>
          <p className="text-muted-foreground">
            Test your understanding with {questions.length} carefully crafted questions
          </p>
        </CardHeader>
        <CardContent className="space-y-6">
          <div className="grid grid-cols-3 gap-4 text-center">
            <div className="p-4 bg-blue-50 rounded-lg">
              <div className="text-2xl font-bold text-blue-600">{questions.length}</div>
              <div className="text-sm text-blue-600">Questions</div>
            </div>
            <div className="p-4 bg-green-50 rounded-lg">
              <div className="text-2xl font-bold text-green-600">~{questions.length * 2}</div>
              <div className="text-sm text-green-600">Minutes</div>
            </div>
            <div className="p-4 bg-purple-50 rounded-lg">
              <div className="text-2xl font-bold text-purple-600">Mixed</div>
              <div className="text-sm text-purple-600">Difficulty</div>
            </div>
          </div>

          <div className="space-y-3">
            <h3 className="font-semibold flex items-center gap-2">
              <Lightbulb className="h-4 w-4 text-yellow-500" />
              Quiz Instructions
            </h3>
            <ul className="space-y-2 text-sm text-muted-foreground">
              <li>• Choose the best answer for each question</li>
              <li>• You can review and change answers before submitting</li>
              <li>• Detailed explanations will be provided after completion</li>
              <li>• Take your time - there's no strict time limit</li>
            </ul>
          </div>

          <Button onClick={startQuiz} className="w-full" size="lg">
            Start Quiz
          </Button>
        </CardContent>
      </Card>
    )
  }

  if (showResults) {
    const score = Object.values(selectedAnswers).filter(
      (answer, index) => answer === questions[index].correctAnswer,
    ).length
    const percentage = Math.round((score / questions.length) * 100)

    return (
      <Card className="max-w-2xl mx-auto">
        <CardHeader className="text-center">
          <div
            className={`mx-auto w-16 h-16 rounded-full flex items-center justify-center mb-4 ${
              percentage >= 80 ? "bg-green-100" : percentage >= 60 ? "bg-yellow-100" : "bg-red-100"
            }`}
          >
            <Award
              className={`h-8 w-8 ${
                percentage >= 80 ? "text-green-600" : percentage >= 60 ? "text-yellow-600" : "text-red-600"
              }`}
            />
          </div>
          <CardTitle className="text-2xl">Quiz Complete!</CardTitle>
          <div className="text-3xl font-bold mt-2">
            {score}/{questions.length} ({percentage}%)
          </div>
        </CardHeader>
        <CardContent className="space-y-6">
          <div className="space-y-4">
            {questions.map((question, index) => {
              const userAnswer = selectedAnswers[index]
              const isCorrect = userAnswer === question.correctAnswer

              return (
                <div key={question.id} className="p-4 border rounded-lg">
                  <div className="flex items-start gap-3">
                    {isCorrect ? (
                      <CheckCircle className="h-5 w-5 text-green-500 mt-0.5" />
                    ) : (
                      <XCircle className="h-5 w-5 text-red-500 mt-0.5" />
                    )}
                    <div className="flex-1">
                      <p className="font-medium mb-2">{question.question}</p>
                      <p className="text-sm text-muted-foreground mb-2">
                        Your answer: {question.options[userAnswer]}
                        {!isCorrect && (
                          <span className="text-green-600 ml-2">
                            (Correct: {question.options[question.correctAnswer]})
                          </span>
                        )}
                      </p>
                      <p className="text-sm bg-blue-50 p-2 rounded">
                        <strong>Explanation:</strong> {question.explanation}
                      </p>
                    </div>
                  </div>
                </div>
              )
            })}
          </div>

          <div className="flex gap-3">
            <Button variant="outline" className="flex-1 bg-transparent">
              Review Material
            </Button>
            <Button className="flex-1">Continue Learning</Button>
          </div>
        </CardContent>
      </Card>
    )
  }

  const question = questions[currentQuestion]
  const progress = ((currentQuestion + 1) / questions.length) * 100

  return (
    <Card className="max-w-2xl mx-auto">
      <CardHeader>
        <div className="flex items-center justify-between mb-4">
          <Badge variant="outline">
            Question {currentQuestion + 1} of {questions.length}
          </Badge>
          <div className="flex items-center gap-2 text-sm text-muted-foreground">
            <Clock className="h-4 w-4" />
            {Math.floor(timeElapsed / 60)}:{(timeElapsed % 60).toString().padStart(2, "0")}
          </div>
        </div>
        <Progress value={progress} className="mb-4" />
        <CardTitle className="text-lg leading-relaxed">{question.question}</CardTitle>
      </CardHeader>
      <CardContent className="space-y-6">
        <RadioGroup
          value={selectedAnswers[currentQuestion]?.toString()}
          onValueChange={(value) => handleAnswerSelect(currentQuestion, Number.parseInt(value))}
        >
          {question.options.map((option, index) => (
            <div
              key={index}
              className="flex items-center space-x-2 p-3 border rounded-lg hover:bg-muted/50 cursor-pointer"
            >
              <RadioGroupItem value={index.toString()} id={`option-${index}`} />
              <Label htmlFor={`option-${index}`} className="flex-1 cursor-pointer">
                {option}
              </Label>
            </div>
          ))}
        </RadioGroup>

        <div className="flex justify-between">
          <Button
            variant="outline"
            onClick={() => setCurrentQuestion((prev) => Math.max(0, prev - 1))}
            disabled={currentQuestion === 0}
          >
            Previous
          </Button>
          <Button onClick={handleNext} disabled={selectedAnswers[currentQuestion] === undefined}>
            {currentQuestion === questions.length - 1 ? "Finish Quiz" : "Next"}
          </Button>
        </div>
      </CardContent>
    </Card>
  )
}
