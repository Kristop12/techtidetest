import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { X, MessageCircle, Send, Minimize2 } from "lucide-react";

export function LiveChat() {
  const [isOpen, setIsOpen] = useState(false);
  const [isMinimized, setIsMinimized] = useState(false);
  const [message, setMessage] = useState("");
  const [messages, setMessages] = useState([
    { id: 1, text: "Hello! I'm here to help you with any questions about our IT solutions.", sender: "agent", time: "Just now" }
  ]);

  const handleSendMessage = () => {
    if (message.trim()) {
      const newMessage = {
        id: messages.length + 1,
        text: message,
        sender: "user" as const,
        time: "Just now"
      };
      setMessages([...messages, newMessage]);
      setMessage("");

      // Simulate agent response
      setTimeout(() => {
        const agentResponse = {
          id: messages.length + 2,
          text: "Thanks for your message! I'll connect you with one of our IT specialists right away. In the meantime, would you like to schedule a free consultation?",
          sender: "agent" as const,
          time: "Just now"
        };
        setMessages(prev => [...prev, agentResponse]);
      }, 2000);
    }
  };

  if (!isOpen) {
    return (
      <div className="fixed bottom-6 right-6 z-50">
        <Button
          onClick={() => setIsOpen(true)}
          className="bg-tech-blue text-white hover:bg-tech-blue-dark rounded-full w-16 h-16 shadow-lg transition-all duration-300 transform hover:scale-110"
          data-testid="button-open-chat"
        >
          <MessageCircle className="h-6 w-6" />
        </Button>
      </div>
    );
  }

  return (
    <div className="fixed bottom-6 right-6 z-50">
      <Card className={`w-80 shadow-2xl transition-all duration-300 ${isMinimized ? 'h-16' : 'h-96'}`} data-testid="card-chat">
        <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2 bg-tech-blue text-white rounded-t-lg">
          <CardTitle className="text-sm font-medium">TechTide Support</CardTitle>
          <div className="flex space-x-1">
            <Button
              variant="ghost"
              size="sm"
              onClick={() => setIsMinimized(!isMinimized)}
              className="h-6 w-6 p-0 text-white hover:bg-tech-blue-dark"
              data-testid="button-minimize-chat"
            >
              <Minimize2 className="h-3 w-3" />
            </Button>
            <Button
              variant="ghost"
              size="sm"
              onClick={() => setIsOpen(false)}
              className="h-6 w-6 p-0 text-white hover:bg-tech-blue-dark"
              data-testid="button-close-chat"
            >
              <X className="h-3 w-3" />
            </Button>
          </div>
        </CardHeader>
        
        {!isMinimized && (
          <CardContent className="p-0 flex flex-col h-80">
            <div className="flex-1 overflow-y-auto p-4 space-y-4 bg-background dark:bg-background">
              {messages.map((msg) => (
                <div
                  key={msg.id}
                  className={`flex ${msg.sender === 'user' ? 'justify-end' : 'justify-start'}`}
                  data-testid={`message-${msg.id}`}
                >
                  <div
                    className={`max-w-xs px-3 py-2 rounded-lg text-sm ${
                      msg.sender === 'user'
                        ? 'bg-tech-blue text-white'
                        : 'bg-muted text-foreground dark:text-foreground'
                    }`}
                  >
                    <p>{msg.text}</p>
                    <span className="text-xs opacity-70">{msg.time}</span>
                  </div>
                </div>
              ))}
            </div>
            
            <div className="p-4 border-t border-border bg-background dark:bg-background">
              <div className="flex space-x-2">
                <Input
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder="Type your message..."
                  onKeyPress={(e) => e.key === 'Enter' && handleSendMessage()}
                  className="flex-1"
                  data-testid="input-chat-message"
                />
                <Button
                  onClick={handleSendMessage}
                  size="sm"
                  className="bg-tech-blue text-white hover:bg-tech-blue-dark"
                  data-testid="button-send-message"
                >
                  <Send className="h-4 w-4" />
                </Button>
              </div>
              <div className="flex justify-center mt-2">
                <Button
                  variant="ghost"
                  size="sm"
                  className="text-xs text-tech-blue hover:text-tech-blue-dark"
                  onClick={() => window.location.href = '/consultation'}
                  data-testid="button-schedule-consultation"
                >
                  Schedule Free Consultation →
                </Button>
              </div>
            </div>
          </CardContent>
        )}
      </Card>
    </div>
  );
}