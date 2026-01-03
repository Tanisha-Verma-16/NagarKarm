import { useState, useRef, useEffect } from "react";
import { MessageSquare, X, Send, Mic, Bot, User, IndianRupee, Calendar } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { ScrollArea } from "@/components/ui/scroll-area";
import { cn } from "@/lib/utils";

type Message = {
  id: string;
  text: string;
  sender: "bot" | "user";
  timestamp: Date;
};

const INITIAL_MESSAGES: Message[] = [
  {
    id: "1",
    text: "Namaste! I am NagarSahayak. How can I help you today?",
    sender: "bot",
    timestamp: new Date(),
  },
];

const BOT_RESPONSES: Record<string, string> = {
  salary: "Your salary for October 2023 was processed on 31st Oct. Next pay date is 30th Nov 2023.",
  leave: "You have 18 days of Earned Leave and 4 days of Casual Leave remaining in your balance.",
  attendance: "Your attendance for today is marked as 'Present' at 09:05 AM.",
  default: "I'm sorry, I'm still learning. You can ask me about 'salary date', 'leave balance', or 'attendance status'.",
};

export function NagarSahayakChat() {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState<Message[]>(INITIAL_MESSAGES);
  const [input, setInput] = useState("");
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages]);

  const handleSend = () => {
    if (!input.trim()) return;

    const userMsg: Message = {
      id: Date.now().toString(),
      text: input,
      sender: "user",
      timestamp: new Date(),
    };

    setMessages((prev) => [...prev, userMsg]);
    setInput("");

    // Simulate Bot Response
    setTimeout(() => {
      let botText = BOT_RESPONSES.default;
      const lowerInput = input.toLowerCase();
      
      if (lowerInput.includes("salary") || lowerInput.includes("pay")) {
        botText = BOT_RESPONSES.salary;
      } else if (lowerInput.includes("leave") || lowerInput.includes("balance")) {
        botText = BOT_RESPONSES.leave;
      } else if (lowerInput.includes("attendance")) {
        botText = BOT_RESPONSES.attendance;
      }

      const botMsg: Message = {
        id: (Date.now() + 1).toString(),
        text: botText,
        sender: "bot",
        timestamp: new Date(),
      };
      setMessages((prev) => [...prev, botMsg]);
    }, 600);
  };

  return (
    <div className="fixed bottom-6 right-6 z-50 flex flex-col items-end">
      {isOpen && (
        <Card className="mb-4 w-80 sm:w-96 h-[500px] shadow-2xl border-primary/20 flex flex-col animate-in slide-in-from-bottom-4 duration-300">
          <CardHeader className="bg-primary text-primary-foreground p-4 rounded-t-lg flex flex-row items-center justify-between space-y-0">
            <div className="flex items-center gap-2">
              <div className="bg-white/20 p-1.5 rounded-full">
                <Bot className="h-5 w-5" />
              </div>
              <div>
                <CardTitle className="text-sm font-bold">NagarSahayak</CardTitle>
                <div className="flex items-center gap-1">
                  <span className="h-1.5 w-1.5 rounded-full bg-emerald-400 animate-pulse" />
                  <span className="text-[10px] opacity-80 uppercase tracking-wider">Voice-First Assistant</span>
                </div>
              </div>
            </div>
            <Button
              variant="ghost"
              size="icon"
              className="h-8 w-8 hover:bg-white/10 text-white"
              onClick={() => setIsOpen(false)}
            >
              <X className="h-4 w-4" />
            </Button>
          </CardHeader>
          
          <CardContent className="flex-1 p-4 overflow-hidden flex flex-col">
            <ScrollArea className="flex-1 pr-4" ref={scrollRef}>
              <div className="space-y-4">
                {messages.map((m) => (
                  <div
                    key={m.id}
                    className={cn(
                      "flex gap-2 max-w-[85%]",
                      m.sender === "user" ? "ml-auto flex-row-reverse" : "mr-auto"
                    )}
                  >
                    <div className={cn(
                      "h-6 w-6 rounded-full flex items-center justify-center shrink-0",
                      m.sender === "bot" ? "bg-primary/10 text-primary" : "bg-muted text-muted-foreground"
                    )}>
                      {m.sender === "bot" ? <Bot className="h-3 w-3" /> : <User className="h-3 w-3" />}
                    </div>
                    <div className={cn(
                      "p-3 rounded-2xl text-sm shadow-sm",
                      m.sender === "user" 
                        ? "bg-primary text-primary-foreground rounded-tr-none" 
                        : "bg-muted/50 border rounded-tl-none"
                    )}>
                      {m.text}
                    </div>
                  </div>
                ))}
              </div>
            </ScrollArea>
            
            <div className="mt-4 flex gap-2 overflow-x-auto pb-2 no-scrollbar">
              <Button 
                variant="outline" 
                size="sm" 
                className="text-[10px] h-7 whitespace-nowrap bg-muted/30"
                onClick={() => setInput("What is my leave balance?")}
              >
                <Calendar className="h-3 w-3 mr-1" /> Leave Balance
              </Button>
              <Button 
                variant="outline" 
                size="sm" 
                className="text-[10px] h-7 whitespace-nowrap bg-muted/30"
                onClick={() => setInput("When is my next salary?")}
              >
                <IndianRupee className="h-3 w-3 mr-1" /> Salary Date
              </Button>
            </div>
          </CardContent>

          <CardFooter className="p-4 border-t gap-2">
            <Input
              placeholder="Type or ask..."
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyDown={(e) => e.key === "Enter" && handleSend()}
              className="h-10 text-sm focus-visible:ring-primary"
            />
            <Button size="icon" className="h-10 w-10 shrink-0" onClick={handleSend}>
              <Send className="h-4 w-4" />
            </Button>
            <Button variant="secondary" size="icon" className="h-10 w-10 shrink-0 bg-primary/10 text-primary hover:bg-primary/20 border-primary/20">
              <Mic className="h-4 w-4" />
            </Button>
          </CardFooter>
        </Card>
      )}

      <Button
        size="icon"
        className={cn(
          "h-14 w-14 rounded-full shadow-lg transition-all duration-300",
          isOpen ? "scale-0 rotate-90" : "scale-100 rotate-0"
        )}
        onClick={() => setIsOpen(true)}
      >
        <MessageSquare className="h-6 w-6" />
      </Button>
    </div>
  );
}
