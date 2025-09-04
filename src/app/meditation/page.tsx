
"use client";
import { useState, useRef, useEffect, useActionState } from 'react';
import { useRouter } from 'next/navigation';
import { Card, CardContent, CardHeader, CardTitle, CardDescription, CardFooter } from "@/components/ui/card";
import { Button } from '@/components/ui/button';
import { Play, Pause, Loader2, Wand2, AlertCircle, Ear, BrainCircuit } from 'lucide-react';
import Image from 'next/image';
import { useFormStatus } from 'react-dom';
import { Input } from '@/components/ui/input';
import { Alert, AlertDescription, AlertTitle } from '@/components/ui/alert';
import { generateMeditationAction, MeditationState } from '@/app/actions';


const meditationCategories = [
  {
    category: 'For Beginners',
    description: "If you\'re new to meditation, these simple sessions are the perfect place to start.",
    sessions: [
        {
        title: '5-Minute Mindful Breathing',
        duration: '5 min',
        image: 'https://picsum.photos/600/400?random=11',
        hint: 'calm morning',
        audioSrc:
          'https://d1cy5zxxhbcbkk.cloudfront.net/guided-meditations/01_Breathing_Meditation.mp3',
         },
         {
          title: '10-Minute Body Scan',
          duration: '10 min',
          image: 'https://picsum.photos/600/400?random=14',
           hint: 'peaceful meadow',
          audioSrc:
            'https://med.virginia.edu/mindfulness-center/wp-content/uploads/sites/306/2015/11/CPD-body-scan.mp3',
        },
    ]
  },
  {
    category: 'Focus & Concentration',
    description: 'Sharpen your mind and improve your focus with these guided sessions.',
    sessions: [
      {
        title: 'Mindful Focus',
        duration: '10 min',
        image: 'https://picsum.photos/600/400?random=15',
        hint: 'clear path',
        audioSrc: '/meditation/mind.mp3'
      },
      {
        title: 'Concentration Boost',
        duration: '15 min',
        image: 'https://picsum.photos/600/400?random=16',
        hint: 'mountain peak',
        audioSrc: '/meditation/concentration.mp3'
      },
    ]
  },
  {
    category: 'Sleep Meditations',
    description: 'Gentle meditations to help you unwind and drift off to a restful sleep.',
    sessions: [
      {
        title: 'Deep Sleep Relaxation',
        duration: '15 min',
        image: 'https://picsum.photos/600/400?random=17',
        hint: 'starry night',
        audioSrc: '/meditation/sleep.mp3'
      },
      {
        title: 'Preparing for Rest',
        duration: '10 min',
        image: 'https://picsum.photos/600/400?random=18',
        hint: 'calm moon',
        audioSrc: '/meditation/relax.mp3'
      },
    ]
  }, 
  // {
  //   category: 'Anxiety & Stress Relief',
  //   description: 'Calm your mind and release tension with these soothing meditations.',
  //   sessions: [
  //     {
  //       title: 'Releasing Anxiety',
  //       duration: '10 min',
  //       image: 'https://picsum.photos/600/400?random=13',
  //       hint: 'serene lake',
  //       audioSrc: 'https://med.virginia.edu/mindfulness-center/wp-content/uploads/sites/306/2020/04/10-Min-Anxiety-Reduction.mp3'
  //     },
  //   ]
  // },
  
];

const initialMeditationState: MeditationState = {};

function GenerateMeditationButton() {
  const { pending } = useFormStatus();
  return (
    <Button type="submit" disabled={pending}>
      {pending ? <Loader2 className="mr-2 h-4 w-4 animate-spin" /> : <Wand2 className="mr-2 h-4 w-4" />}
      {pending ? 'Creating...' : 'Generate Meditation'}
    </Button>
  );
}

export default function MeditationPage() {
  const [currentlyPlaying, setCurrentlyPlaying] = useState<string | null>(null);
  const audioRef = useRef<HTMLAudioElement>(null);
  const [meditationState, formAction, isPending] = useActionState(generateMeditationAction, initialMeditationState);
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

  const handlePlayPause = (audioSrc: string, title: string) => {
    if (currentlyPlaying === title) {
      audioRef.current?.pause();
      setCurrentlyPlaying(null);
    } else {
      if (audioRef.current) {
        audioRef.current.src = audioSrc;
        audioRef.current.play();
        setCurrentlyPlaying(title);
      }
    }
  };

  useEffect(() => {
    if (meditationState?.audio) {
      handlePlayPause(meditationState.audio, meditationState.title || 'Generated Meditation');
      formRef.current?.reset();
    }
  }, [meditationState]);

  if (!isClient) {
    return (
      <div className="flex items-center justify-center h-screen bg-background">
        <BrainCircuit className="h-12 w-12 animate-spin text-accent" />
      </div>
    );
  }


  return (
    <div className="w-full py-12 md:py-24 lg:py-32 bg-background text-foreground">
      <audio ref={audioRef} onEnded={() => setCurrentlyPlaying(null)} />
      <div className="container px-4 md:px-6">
        <div className="flex flex-col items-center justify-center space-y-4 text-center mb-12">
          <h1 className="text-3xl font-bold font-headline tracking-tighter sm:text-5xl">Guided Meditations</h1>
          <p className="max-w-[900px] text-muted-foreground md:text-xl/relaxed lg:text-base/relaxed xl:text-xl/relaxed">
            Find your inner peace. Select a meditation below to begin your practice.
          </p>
        </div>

        {/* AI Meditation Generator Section */}
        <section className="mb-16">
            <h2 className="text-2xl font-bold font-headline mb-8 text-center sm:text-3xl">Create Your Own Meditation</h2>
            <Card className="max-w-2xl mx-auto bg-card/80 backdrop-blur-sm border-white/10 rounded-2xl shadow-lg">
                <CardHeader>
                    <CardTitle>AI Meditation Generator</CardTitle>
                    <CardDescription>Describe the kind of meditation you need right now.</CardDescription>
                </CardHeader>
                <CardContent>
                    <form ref={formRef} action={formAction} className="flex flex-col sm:flex-row items-center gap-4">
                        <Input name="prompt" placeholder="e.g., 'a 5 minute meditation for focus'" className="flex-1" disabled={isPending} />
                        <GenerateMeditationButton />
                    </form>
                    {meditationState?.error && (
                        <Alert variant="destructive" className="mt-4">
                            <AlertCircle className="h-4 w-4" />
                            <AlertTitle>Error</AlertTitle>
                            <AlertDescription>{meditationState.error}</AlertDescription>
                        </Alert>
                    )}
                </CardContent>
                {isPending && !meditationState?.script &&(
                     <CardFooter className="flex justify-center">
                        <Loader2 className="h-8 w-8 animate-spin text-accent" />
                     </CardFooter>
                )}
                {meditationState?.script && (
                     <CardFooter className="flex-col items-start gap-4">
                        <h3 className="text-lg font-bold font-headline">{meditationState.title}</h3>
                        <p className="text-muted-foreground text-sm">{meditationState.script}</p>
                        <Button variant="outline" className="w-full" onClick={() => handlePlayPause(meditationState.audio!, meditationState.title!)}>
                            {currentlyPlaying === meditationState.title ? <Pause className="mr-2 h-4 w-4" /> : <Ear className="mr-2 h-4 w-4" />}
                           {currentlyPlaying === meditationState.title ? 'Pause' : 'Listen Again'}
                        </Button>
                     </CardFooter>
                )}
            </Card>
        </section>


        <div className="space-y-16">
          {meditationCategories.map((category) => (
            <section key={category.category}>
              <h2 className="text-2xl font-bold font-headline mb-2 sm:text-3xl">{category.category}</h2>
              <p className="text-muted-foreground mb-8">{category.description}</p>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                {category.sessions.map((session) => (
                  <Card key={session.title} className="bg-card/80 backdrop-blur-sm border-white/10 rounded-2xl shadow-lg overflow-hidden h-full flex flex-col hover:shadow-accent/20 transition-all duration-300 ease-in-out hover:-translate-y-2">
                    <CardHeader className="p-0">
                      <Image src={session.image} alt={session.title} width={600} height={400} className="w-full h-48 object-cover" data-ai-hint={session.hint} />
                    </CardHeader>
                    <CardContent className="p-6 flex-grow flex flex-col justify-between">
                      <div>
                          <CardTitle className="font-headline text-xl mb-2">{session.title}</CardTitle>
                          <CardDescription>{session.duration}</CardDescription>
                      </div>
                      <Button
                        variant="outline"
                        className="w-full mt-4"
                        onClick={() => handlePlayPause(session.audioSrc, session.title)}
                      >
                        {currentlyPlaying === session.title ? <Pause className="mr-2 h-4 w-4" /> : <Play className="mr-2 h-4 w-4" />}
                        {currentlyPlaying === session.title ? 'Pause' : 'Play'}
                      </Button>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </section>
          ))}
        </div>
      </div>
    </div>
  );
}
