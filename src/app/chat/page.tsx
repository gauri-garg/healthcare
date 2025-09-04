'use client';

import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { ChatInterface } from "@/components/chat-interface";
import { BrainCircuit } from 'lucide-react';

export default function ChatPage() {
  const [isClient, setIsClient] = useState(false);
  const router = useRouter();

  useEffect(() => {
    setIsClient(true);
    const user = localStorage.getItem('user');
    if (!user) router.push('/login');
  }, [router]);

  if (!isClient) {
    return (
      <div className="flex items-center justify-center h-screen bg-background">
        <BrainCircuit className="h-12 w-12 animate-spin text-accent" />
      </div>
    );
  }

  return (
    <div className="w-full py-12 md:py-24 lg:py-32 bg-background">
      <div className="container px-4 md:px-6">
        <div className="flex flex-col items-center justify-center space-y-4 text-center">
          <h1 className="text-3xl font-bold font-headline tracking-tighter sm:text-5xl">AI Chat</h1>
          <p className="max-w-[900px] text-muted-foreground md:text-xl/relaxed">
            Chat with your AI buddy for a quick chat, anytime. Now with voice!
          </p>
        </div>

        <div className="mx-auto max-w-2xl mt-12">
          <Card className="bg-card/80 backdrop-blur-sm border-white/10 rounded-2xl shadow-lg">
            <CardHeader>
              <CardTitle>Soulease AI</CardTitle>
              <CardDescription>
                Your personal AI wellness companion. You can start the conversation by telling me how you feel.
              </CardDescription>
            </CardHeader>
            <CardContent>
              <ChatInterface />
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}
