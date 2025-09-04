"use client"

import { useState, useEffect } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Avatar, AvatarFallback } from "@/components/ui/avatar"
import { ScrollArea } from "@/components/ui/scroll-area"
import { Textarea } from "@/components/ui/textarea"
import { MessageCircle, Send, ThumbsUp, ThumbsDown, BookOpen, Lightbulb, Heart, HelpCircle } from "lucide-react"

interface AgentInterfaceProps {
  agentType: "peer" | "instructor" | "advisor" | "manager"
  agentName: string
  themeClass: string
  onSendMessage: (message: string) => void
  messages: Array<{
    id: string
    content: string
    sender: "user" | string
    timestamp: Date
  }>
}

export function AgentInterface({ agentType, agentName, themeClass, onSendMessage, messages }: AgentInterfaceProps) {
  const [inputMessage, setInputMessage] = useState("")
  const [showTools, setShowTools] = useState(false)
  const [isClient, setIsClient] = useState(false)

  useEffect(() => {
    setIsClient(true)
  }, [])

  const handleSend = () => {
    if (!inputMessage.trim()) return
    onSendMessage(inputMessage)
    setInputMessage("")
  }

  const getAgentSpecificTools = () => {
    switch (agentType) {
      case "peer":
        return (
          <div className="grid grid-cols-2 gap-2">
            <Button variant="outline" size="sm" onClick={() => onSendMessage("I'm confused about this...")}>
              <HelpCircle className="h-4 w-4 mr-2" />
              I'm Confused
            </Button>
            <Button variant="outline" size="sm" onClick={() => onSendMessage("Can you explain that differently?")}>
              <MessageCircle className="h-4 w-4 mr-2" />
              Rephrase Please
            </Button>
          </div>
        )
      case "instructor":
        return (
          <div className="grid grid-cols-2 gap-2">
            <Button
              variant="outline"
              size="sm"
              onClick={() => onSendMessage("Can you provide a step-by-step explanation?")}
            >
              <BookOpen className="h-4 w-4 mr-2" />
              Step-by-Step
            </Button>
            <Button
              variant="outline"
              size="sm"
              onClick={() => onSendMessage("I need practice problems for this topic")}
            >
              <Lightbulb className="h-4 w-4 mr-2" />
              Practice Problems
            </Button>
          </div>
        )
      case "advisor":
        return (
          <div className="grid grid-cols-2 gap-2">
            <Button
              variant="outline"
              size="sm"
              onClick={() => onSendMessage("I'm feeling overwhelmed with this topic")}
            >
              <Heart className="h-4 w-4 mr-2" />
              Need Support
            </Button>
            <Button variant="outline" size="sm" onClick={() => onSendMessage("Help me set a study goal")}>
              <Lightbulb className="h-4 w-4 mr-2" />
              Set Goal
            </Button>
          </div>
        )
      default:
        return null
    }
  }

  return (
    <div className={`${themeClass} h-full flex flex-col`}>
      {/* Agent-specific tools */}
      {showTools && (
        <Card className="mb-4">
          <CardHeader className="pb-2">
            <CardTitle className="text-sm">Quick Actions</CardTitle>
          </CardHeader>
          <CardContent>{getAgentSpecificTools()}</CardContent>
        </Card>
      )}

      {/* Messages area */}
      <ScrollArea className="flex-1 p-4 bg-card rounded-lg">
        <div className="space-y-4">
          {messages.map((message) => (
            <div
              key={message.id}
              className={`flex gap-3 ${message.sender === "user" ? "justify-end" : "justify-start"}`}
            >
              {message.sender !== "user" && (
                <Avatar className="h-8 w-8">
                  <AvatarFallback>
                    {agentType === "peer" && "👥"}
                    {agentType === "instructor" && "👨‍🏫"}
                    {agentType === "advisor" && "💝"}
                    {agentType === "manager" && "⚙️"}
                  </AvatarFallback>
                </Avatar>
              )}
              <div
                className={`max-w-[80%] p-3 rounded-lg ${
                  message.sender === "user" ? "bg-primary text-primary-foreground" : "bg-muted"
                }`}
              >
                <p className="text-sm">{message.content}</p>
                <div className="flex items-center justify-between mt-2">
                  <p
                    className={`text-xs ${
                      message.sender === "user" ? "text-primary-foreground/70" : "text-muted-foreground"
                    }`}
                  >
                    {isClient ? message.timestamp.toLocaleTimeString() : "--:--:--"}
                  </p>
                  {message.sender !== "user" && (
                    <div className="flex gap-1">
                      <Button variant="ghost" size="sm" className="h-6 w-6 p-0">
                        <ThumbsUp className="h-3 w-3" />
                      </Button>
                      <Button variant="ghost" size="sm" className="h-6 w-6 p-0">
                        <ThumbsDown className="h-3 w-3" />
                      </Button>
                    </div>
                  )}
                </div>
              </div>
            </div>
          ))}
        </div>
      </ScrollArea>

      {/* Input area */}
      <div className="mt-4 space-y-2">
        <div className="flex gap-2">
          <Button variant="outline" size="sm" onClick={() => setShowTools(!showTools)}>
            Tools
          </Button>
        </div>
        <div className="flex gap-2">
          <Textarea
            placeholder={`Message ${agentName}...`}
            value={inputMessage}
            onChange={(e) => setInputMessage(e.target.value)}
            onKeyPress={(e) => {
              if (e.key === "Enter" && !e.shiftKey) {
                e.preventDefault()
                handleSend()
              }
            }}
            className="flex-1 min-h-[60px] resize-none"
          />
          <Button onClick={handleSend} className="self-end">
            <Send className="h-4 w-4" />
          </Button>
        </div>
      </div>
    </div>
  )
}
