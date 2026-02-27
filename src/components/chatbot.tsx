'use client';

import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Popover, PopoverContent, PopoverTrigger } from '@/components/ui/popover';
import { ScrollArea } from '@/components/ui/scroll-area';
import { MessageCircle, Send, Bot, User, Loader2 } from 'lucide-react';
import { Card, CardHeader, CardTitle, CardDescription, CardFooter } from '@/components/ui/card';
import { chat } from '@/ai/flows/chat-flow';
import { cn } from '@/lib/utils';

type Message = {
  role: 'user' | 'bot';
  content: string;
};

export function Chatbot() {
  const [isOpen, setIsOpen] = useState(false);
  const [input, setInput] = useState('');
  const [messages, setMessages] = useState<Message[]>([
    { role: 'bot', content: 'Hello! How can I help you today?' },
  ]);
  const [isLoading, setIsLoading] = useState(false);

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setInput(e.target.value);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!input.trim()) return;

    const userMessage: Message = { role: 'user', content: input };
    setMessages((prev) => [...prev, userMessage]);
    setInput('');
    setIsLoading(true);

    try {
      const historyForApi = messages.map(msg => ({
          role: msg.role === 'bot' ? 'model' as const : 'user' as const,
          content: [{text: msg.content}]
      }));

      const botResponse = await chat({
        history: historyForApi,
        message: input,
      });

      const botMessage: Message = { role: 'bot', content: botResponse };
      setMessages((prev) => [...prev, botMessage]);
    } catch (error) {
      console.error('Chatbot error:', error);
      const errorMessage: Message = {
        role: 'bot',
        content: 'Sorry, I seem to be having some trouble. Please try again later.',
      };
      setMessages((prev) => [...prev, errorMessage]);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <Popover open={isOpen} onOpenChange={setIsOpen}>
      <PopoverTrigger asChild>
        <Button
          variant="default"
          size="icon"
          className="fixed bottom-6 right-6 h-14 w-14 rounded-full shadow-lg"
        >
          <MessageCircle className="h-7 w-7" />
        </Button>
      </PopoverTrigger>
      <PopoverContent
        side="top"
        align="end"
        className="w-[350px] sm:w-[400px] p-0 rounded-lg shadow-2xl mr-4 mb-2"
        sideOffset={10}
      >
        <Card className="flex flex-col h-[500px] border-0">
          <CardHeader className="border-b">
            <div className="flex items-center gap-3">
              <Bot className="h-7 w-7 text-primary" />
              <div>
                <CardTitle className="text-xl">HealthLink Assistant</CardTitle>
                <CardDescription>Your friendly AI chatbot</CardDescription>
              </div>
            </div>
          </CardHeader>
          <ScrollArea className="flex-1 p-4">
            <div className="space-y-4">
              {messages.map((message, index) => (
                <div
                  key={index}
                  className={cn(
                    'flex items-start gap-3',
                    message.role === 'user' && 'justify-end'
                  )}
                >
                  {message.role === 'bot' && (
                    <div className="p-1.5 bg-primary rounded-full text-primary-foreground">
                        <Bot className="h-5 w-5" />
                    </div>
                  )}
                  <div
                    className={cn(
                      'p-3 rounded-lg max-w-[80%] text-sm',
                      message.role === 'user'
                        ? 'bg-primary text-primary-foreground'
                        : 'bg-muted'
                    )}
                  >
                    <p>{message.content}</p>
                  </div>
                  {message.role === 'user' && (
                    <div className="p-1.5 bg-muted rounded-full text-muted-foreground">
                        <User className="h-5 w-5" />
                    </div>
                  )}
                </div>
              ))}
               {isLoading && (
                <div className="flex items-start gap-3">
                   <div className="p-1.5 bg-primary rounded-full text-primary-foreground">
                        <Bot className="h-5 w-5" />
                    </div>
                  <div className="bg-muted p-3 rounded-lg">
                    <Loader2 className="h-5 w-5 animate-spin text-primary" />
                  </div>
                </div>
              )}
            </div>
          </ScrollArea>
          <CardFooter className="p-4 border-t">
            <form onSubmit={handleSubmit} className="w-full relative">
              <Input
                placeholder="Ask a question..."
                value={input}
                onChange={handleInputChange}
                disabled={isLoading}
                className="pr-12"
              />
              <Button
                size="icon"
                variant="ghost"
                type="submit"
                disabled={isLoading || !input.trim()}
                className="absolute top-1/2 right-1 -translate-y-1/2 h-8 w-8"
              >
                <Send className="h-4 w-4" />
              </Button>
            </form>
          </CardFooter>
        </Card>
      </PopoverContent>
    </Popover>
  );
}
