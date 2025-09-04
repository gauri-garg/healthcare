
'use client';

import { useActionState, useRef, useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import { Card, CardContent, CardHeader, CardTitle, CardDescription, CardFooter } from "@/components/ui/card";
import { Button } from '@/components/ui/button';
import { Phone, AlertTriangle, ShieldCheck, HeartPulse, BrainCircuit, Loader2 } from 'lucide-react';
import { Textarea } from '@/components/ui/textarea';
import { getCalmingResponse, CalmingState } from '@/app/actions';
import { useFormStatus } from 'react-dom';
import { Alert, AlertDescription, AlertTitle } from '@/components/ui/alert';
import { AlertCircle } from 'lucide-react';
const helplines = [
  {
    name: 'National Crisis and Suicide Lifeline',
    number: '988',
    description: 'For anyone experiencing a mental health crisis or emotional distress.',
    icon: <AlertTriangle className="h-8 w-8 text-destructive" />,
  },
  {
    name: 'SAMHSA National Helpline',
    number: '1-800-662-4357',
    description: 'For individuals and families facing mental and/or substance use disorders.',
    icon: <ShieldCheck className="h-8 w-8 text-green-500" />,
  },
  {
    name: 'The Trevor Project',
    number: '1-866-488-7386',
    description: 'Support for LGBTQ young people in crisis, feeling suicidal, or in need of a safe space.',
    icon: <HeartPulse className="h-8 w-8 text-pink-500" />,
  },
];

const initialCalmingState: CalmingState = {};

function GetSupportButton() {
  const { pending } = useFormStatus();
  return (
    <Button type="submit" disabled={pending} className="w-full">
      {pending ? <Loader2 className="mr-2 h-4 w-4 animate-spin" /> : <BrainCircuit className="mr-2 h-4 w-4" />}
      {pending ? 'Getting Help...' : 'Get a Calming Message'}
    </Button>
  );
}

export default function SOSPage() {
    const [calmingState, formAction, isPending] = useActionState(getCalmingResponse, initialCalmingState);
    const formRef = useRef<HTMLFormElement>(null);
    const [isClient, setIsClient] = useState(false);
    const router = useRouter();

    useEffect(() => {
        setIsClient(true);
        const user = localStorage.getItem('user');
        if (!user) {
        router.push('/login');
        }
    }, [router]);

    if (!isClient) {
        return (
        <div className="flex items-center justify-center h-screen bg-background">
            <BrainCircuit className="h-12 w-12 animate-spin text-accent" />
        </div>
        );
    }

  return (
    <div className="w-full py-12 md:py-24 lg:py-32 bg-background text-foreground">
      <div className="container px-4 md:px-6">
        <div className="flex flex-col items-center justify-center space-y-4 text-center mb-12">
          <AlertTriangle className="h-16 w-16 text-destructive" />
          <h1 className="text-3xl font-bold font-headline tracking-tighter sm:text-5xl">SOS & Crisis Support</h1>
          <p className="max-w-[900px] text-muted-foreground md:text-xl/relaxed lg:text-base/relaxed xl:text-xl/relaxed">
            If you are in immediate danger, please call 911. For urgent support, here are resources that can help.
          </p>
        </div>

        <div className="grid gap-12 lg:grid-cols-2">
            <section>
                <h2 className="text-2xl font-bold font-headline mb-8 text-center sm:text-3xl">Crisis Helplines</h2>
                <div className="space-y-6">
                {helplines.map((line) => (
                    <Card key={line.name} className="bg-card/80 backdrop-blur-sm border-white/10 rounded-2xl shadow-lg">
                    <CardContent className="p-6 flex items-start gap-6">
                        <div className="pt-1">{line.icon}</div>
                        <div className="flex-1">
                        <CardTitle className="font-headline text-xl">{line.name}</CardTitle>
                        <CardDescription className="mt-1">{line.description}</CardDescription>
                        <Button asChild variant="outline" className="mt-4">
                            <a href={`tel:${line.number}`}>
                            <Phone className="mr-2 h-4 w-4" />
                            Call {line.number}
                            </a>
                        </Button>
                        </div>
                    </CardContent>
                    </Card>
                ))}
                </div>
            </section>

            <section>
                 <h2 className="text-2xl font-bold font-headline mb-8 text-center sm:text-3xl">AI Calming Companion</h2>
                 <Card className="bg-card/80 backdrop-blur-sm border-white/10 rounded-2xl shadow-lg">
                    <CardHeader>
                        <CardTitle>Feeling Overwhelmed?</CardTitle>
                        <CardDescription>Describe what's on your mind. Our AI will provide a short, grounding message to help you find a moment of calm. This is not a replacement for professional help.</CardDescription>
                    </CardHeader>
                     <form ref={formRef} action={formAction}>
                        <CardContent>
                            <Textarea
                                name="message"
                                placeholder="For example: 'I'm feeling very anxious about my exam tomorrow.'"
                                className="bg-input border-white/20"
                                rows={4}
                                disabled={isPending}
                            />
                             {calmingState?.error && (
                                <Alert variant="destructive" className="mt-4">
                                    <AlertCircle className="h-4 w-4" />
                                    <AlertTitle>Error</AlertTitle>
                                    <AlertDescription>{calmingState.error}</AlertDescription>
                                </Alert>
                            )}
                        </CardContent>
                        <CardFooter className="flex-col gap-4">
                            <GetSupportButton />
                             {calmingState?.response && (
                                <Alert>
                                    <BrainCircuit className="h-4 w-4" />
                                    <AlertTitle>A Moment of Calm</AlertTitle>
                                    <AlertDescription>
                                    {calmingState.response}
                                    </AlertDescription>
                                </Alert>
                            )}
                        </CardFooter>
                    </form>
                 </Card>
            </section>
        </div>
      </div>
    </div>
  );
}
