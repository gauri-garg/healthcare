'use client';

import React, { useRef, useEffect, useState } from 'react';
import { continueConversation, transcribeAudio, ConversationState, Message } from '@/app/actions';
import { Input } from './ui/input';
import { Button } from './ui/button';
import { AlertCircle, Loader2, Send, User, Bot, PlayCircle, Mic, StopCircle } from 'lucide-react';
import { Alert, AlertDescription, AlertTitle } from './ui/alert';
import { ScrollArea } from './ui/scroll-area';
import { cn } from '@/lib/utils';
import { useToast } from '@/hooks/use-toast';

const initialState: ConversationState = { messages: [] };

export function ChatInterface() {
  const [state, setState] = useState<ConversationState>(initialState);
  const [isPending, setIsPending] = useState(false);
  const [isTranscribing, setIsTranscribing] = useState(false);
  const formRef = useRef<HTMLFormElement>(null);
  const scrollAreaRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);
  const audioRefs = useRef<Map<number, HTMLAudioElement>>(new Map());
  const [isRecording, setIsRecording] = useState(false);
  const mediaRecorderRef = useRef<MediaRecorder | null>(null);
  const audioChunksRef = useRef<Blob[]>([]);
  const { toast } = useToast();

  // Scroll to bottom when messages change
  useEffect(() => {
    scrollAreaRef.current?.scrollTo({ top: scrollAreaRef.current.scrollHeight, behavior: 'smooth' });
    inputRef.current?.focus();
  }, [state.messages.length]);

  const handleSend = async (formData: FormData) => {
    const message = formData.get('message') as string;
    if (!message) return;

    const userMessage: Message = { role: 'user', content: message };
    setState(prev => ({ ...prev, messages: [...prev.messages, userMessage] }));
    setIsPending(true);

    try {
      const response = await continueConversation({ messages: [...state.messages, userMessage] }, formData);
      setState(response);
      formRef.current?.reset();
    } catch (error) {
      console.error(error);
      toast({ variant: 'destructive', title: 'Error', description: 'Failed to send message' });
    } finally {
      setIsPending(false);
    }
  };

  const handlePlayAudio = (index: number) => {
    const audio = audioRefs.current.get(index);
    if (!audio) return;

    audioRefs.current.forEach((el, key) => { if (key !== index) el.pause(); });
    audio.play();
  };

  const startRecording = async () => {
    try {
      const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
      const recorder = new MediaRecorder(stream, { mimeType: 'audio/webm' });
      mediaRecorderRef.current = recorder;
      audioChunksRef.current = [];

      recorder.ondataavailable = e => audioChunksRef.current.push(e.data);
      recorder.onstop = () => {
        const blob = new Blob(audioChunksRef.current, { type: 'audio/webm' });
        const reader = new FileReader();
        reader.readAsDataURL(blob);
        reader.onloadend = async () => {
          setIsTranscribing(true);
          try {
            const formData = new FormData();
            formData.append('audio', reader.result as string);
            const res = await transcribeAudio({}, formData);
            if (res.text && inputRef.current && formRef.current) {
              inputRef.current.value = res.text;
              await handleSend(new FormData(formRef.current));
            }
            if (res.error) toast({ variant: 'destructive', title: 'Transcription Error', description: res.error });
          } catch (error) {
            console.error(error);
          } finally {
            setIsTranscribing(false);
          }
        };
        stream.getTracks().forEach(track => track.stop());
      };

      recorder.start();
      setIsRecording(true);
    } catch (err) {
      console.error(err);
      toast({ variant: 'destructive', title: 'Microphone Error', description: 'Please check your permissions.' });
    }
  };

  const stopRecording = () => {
    if (mediaRecorderRef.current?.state === 'recording') {
      mediaRecorderRef.current.stop();
      setIsRecording(false);
    }
  };

  const handleMicClick = () => (isRecording ? stopRecording() : startRecording());

  return (
    <div className="space-y-4">
      <ScrollArea className="h-96 w-full pr-4" ref={scrollAreaRef}>
        <div className="space-y-4">
          {state.messages.map((msg, index) => (
            <div key={index} className={cn('flex items-start gap-3', msg.role === 'user' ? 'justify-end' : 'justify-start')}>
              {msg.role === 'assistant' && <div className="bg-primary rounded-full p-2"><Bot className="h-6 w-6 text-primary-foreground" /></div>}
              <div className={cn('rounded-lg p-3 max-w-xs md:max-w-md', msg.role === 'user' ? 'bg-primary text-primary-foreground' : 'bg-muted text-muted-foreground')}>
                <p className="text-sm">{msg.content}</p>
                {msg.audio && (
                  <>
                    <audio ref={el => el ? audioRefs.current.set(index, el) : audioRefs.current.delete(index)} src={msg.audio} className="hidden" />
                    <Button variant="ghost" size="icon" className="mt-2" onClick={() => handlePlayAudio(index)}>
                      <PlayCircle className="w-5 h-5" /><span className="sr-only">Play audio</span>
                    </Button>
                  </>
                )}
              </div>
              {msg.role === 'user' && <div className="bg-secondary rounded-full p-2"><User className="h-6 w-6 text-secondary-foreground" /></div>}
            </div>
          ))}
          {(isPending || isTranscribing) && (
            <div className="flex items-start gap-3 justify-start">
              <div className="bg-primary rounded-full p-2"><Bot className="h-6 w-6 text-primary-foreground" /></div>
              <div className="bg-muted text-muted-foreground rounded-lg p-3 max-w-xs md:max-w-md">
                <Loader2 className="h-5 w-5 animate-spin" />
              </div>
            </div>
          )}
        </div>
      </ScrollArea>

      <form ref={formRef} className="flex items-center gap-2" onSubmit={e => { e.preventDefault(); handleSend(new FormData(e.currentTarget)); }}>
        <Input ref={inputRef} name="message" placeholder="Type your message or use the mic..." className="flex-1" disabled={isPending || isTranscribing || isRecording} autoComplete="off" />
        <Button type="submit" size="icon" disabled={isPending || isTranscribing || isRecording}>
          {isPending ? <Loader2 className="h-4 w-4 animate-spin" /> : <Send className="h-4 w-4" />}
        </Button>
        <Button type="button" size="icon" onClick={handleMicClick} variant={isRecording ? 'destructive' : 'outline'}>
          {isRecording ? <StopCircle className="h-4 w-4" /> : <Mic className="h-4 w-4" />}
        </Button>
      </form>

      {state.error && (
        <Alert variant="destructive">
          <AlertCircle className="h-4 w-4" />
          <AlertTitle>Error</AlertTitle>
          <AlertDescription>{state.error}</AlertDescription>
        </Alert>
      )}
    </div>
  );
}
