
'use client';

import { useState, useEffect } from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Bot, Music, BedDouble, Stethoscope, Smile, BookOpen, Phone, Wind, UserCheck, Ear, Eye } from 'lucide-react';
import Link from 'next/link';

export default function Home() {
    const [isBreathing, setIsBreathing] = useState(false);
    const [breathState, setBreathState] = useState('Breathe In');
    const [breathKey, setBreathKey] = useState(0);

  const features = [
    {
      icon: <Bot className="w-10 h-10 text-accent" />,
      title: 'AI Chat',
      description: 'Your AI buddy for a quick chat, anytime.',
      href: '/chat',
    },
    {
      icon: <BedDouble className="w-10 h-10 text-accent" />,
      title: 'Sleep & Relax',
      description: 'Bedtime stories and calming sounds.',
      href: '/sleep',
    },
    {
      icon: <Music className="w-10 h-10 text-accent" />,
      title: 'Healing Music',
      description: 'Curated playlists to relax and focus.',
      href: '/music',
    },
    {
      icon: <Smile className="w-10 h-10 text-accent" />,
      title: 'Mood Tracker',
      description: 'Log your feelings and track your mood.',
      href: '/mood-tracker',
    },
    {
      icon: <Stethoscope className="w-10 h-10 text-accent" />,
      title: 'Meditation',
      description: 'Guided sessions for mindfulness.',
      href: '/meditation',
    },
    {
      icon: <BookOpen className="w-10 h-10 text-accent" />,
      title: 'Blogs',
      description: 'Read expert articles and wellness tips.',
      href: '/blogs',
    },
    {
      icon: <UserCheck className="w-10 h-10 text-accent" />,
      title: 'Professionals',
      description: 'Connect with licensed therapists.',
      href: '/professionals',
    },
    {
      icon: <Phone className="w-10 h-10 text-destructive" />,
      title: 'SOS',
      description: 'Instant access to emergency helplines.',
      href: '/sos',
    },
  ];

  const handleBreathingToggle = () => {
    setIsBreathing(!isBreathing);
    if (!isBreathing) {
      setBreathKey(prev => prev + 1); // Reset animation
    }
  };

    useEffect(() => {
    let timer: NodeJS.Timeout;
    if (isBreathing) {
      const breathCycle = () => {
        setBreathState('Breathe In');
        timer = setTimeout(() => {
          setBreathState('Hold');
          timer = setTimeout(() => {
            setBreathState('Breathe Out');
          }, 7000); // Hold for 7 seconds
        }, 4000); // Inhale for 4 seconds
      };
      breathCycle();
      const cycleInterval = setInterval(breathCycle, 19000); // 4 + 7 + 8 = 19 seconds total cycle
      return () => {
        clearInterval(cycleInterval);
        clearTimeout(timer);
      };
    }
  }, [isBreathing]);

  const breathAnimationClass = () => {
    if (!isBreathing) return 'scale-100';
    switch (breathState) {
      case 'Breathe In': return 'animate-inhale';
      case 'Hold': return 'animate-hold';
      case 'Breathe Out': return 'animate-exhale';
      default: return 'scale-100';
    }
  };


  return (
    <div className="flex flex-col dark bg-background">
        <style jsx global>{`
            @keyframes inhale {
                0% { transform: scale(1); }
                100% { transform: scale(1.5); }
            }
            @keyframes hold {
                0% { transform: scale(1.5); }
                100% { transform: scale(1.5); }
            }
            @keyframes exhale {
                0% { transform: scale(1.5); }
                100% { transform: scale(1); }
            }
            .animate-inhale { animation: inhale 4s ease-in-out forwards; }
            .animate-hold { animation: hold 7s ease-in-out forwards; }
            .animate-exhale { animation: exhale 8s ease-in-out forwards; }
        `}</style>
      <section className="w-full py-24 md:py-32 lg:py-40 bg-grid-white/[0.05] relative">
         <div className="absolute pointer-events-none inset-0 flex items-center justify-center bg-background [mask-image:radial-gradient(ellipse_at_center,transparent_20%,black)]"></div>
        <div className="container px-4 md:px-6 text-center animate-in fade-in-50 duration-500">
          <div className="flex flex-col items-center space-y-6">
            <h1 className="font-headline text-4xl font-bold tracking-tighter sm:text-5xl md:text-6xl lg:text-7xl/none bg-clip-text text-transparent bg-gradient-to-r from-blue-400 to-teal-400">
              Your AI-powered mental wellness buddy, available 24/7
            </h1>
            <p className="max-w-[700px] text-muted-foreground md:text-xl">
              MindMate is here to help you navigate the ups and downs of life. Chat, track your mood, or just relax with our tools.
            </p>
            <div className="flex flex-col sm:flex-row gap-4">
              <Button asChild size="lg" className="bg-primary hover:bg-primary/90 text-primary-foreground border-2 border-primary-foreground/20 shadow-lg transition-transform duration-300 ease-in-out hover:scale-105">
                <Link href="/chat">Start Chat</Link>
              </Button>
               <Button asChild size="lg" variant="secondary" className="bg-secondary/50 text-secondary-foreground hover:bg-secondary/80 border shadow-lg transition-transform duration-300 ease-in-out hover:scale-105">
                <Link href="/music">Relax Now</Link>
              </Button>
                <Button asChild size="lg" variant="outline" className="bg-transparent hover:bg-white/10 text-foreground border-white/20 shadow-lg transition-transform duration-300 ease-in-out hover:scale-105">
                    <Link href="/professionals">Connect with a Professional</Link>
                </Button>
            </div>
          </div>
        </div>
      </section>

      <section className="w-full pb-12 md:pb-24 lg:pb-32 bg-background">
            <div className="container px-4 md:px-6 animate-in fade-in-50 duration-500">
                 <div className="text-center mb-12">
                    <h2 className="text-3xl font-bold font-headline tracking-tighter sm:text-4xl">Quick Relaxation Exercises</h2>
                    <p className="max-w-2xl mx-auto text-muted-foreground md:text-xl/relaxed">Find a moment of calm with these simple exercises.</p>
                 </div>
                <div className="grid md:grid-cols-3 gap-8">
                    <Card className="bg-card/80 backdrop-blur-sm border-white/10 rounded-2xl shadow-lg">
                        <CardHeader className="text-center">
                             <CardTitle className="text-2xl font-bold font-headline sm:text-3xl">The 3-3-3 Rule</CardTitle>
                            <CardDescription>A simple way to ground yourself when you feel overwhelmed.</CardDescription>
                        </CardHeader>
                        <CardContent className="p-6 flex flex-col items-center justify-center text-center">
                            <div className="w-48 h-48 bg-primary/20 rounded-full flex flex-col items-center justify-center mb-6 p-4">
                                <Eye className="w-12 h-12 text-accent mb-2"/>
                                <p className="text-center text-muted-foreground">
                                Look for 3 things you can see.
                                </p>
                                 <Ear className="w-12 h-12 text-accent my-2"/>
                                <p className="text-center text-muted-foreground">
                                Listen for 3 sounds.
                                </p>
                                <p className="text-center text-muted-foreground mt-2">
                                Move 3 parts of your body.
                                </p>
                            </div>
                        </CardContent>
                    </Card>
                     <Card className="bg-card/80 backdrop-blur-sm border-white/10 rounded-2xl shadow-lg">
                        <CardHeader className="text-center">
                            <CardTitle className="text-2xl font-bold font-headline sm:text-3xl">4-7-8 Breathing</CardTitle>
                            <CardDescription>Follow this breathing pattern to calm your mind.</CardDescription>
                        </CardHeader>
                        <CardContent className="p-6 flex flex-col items-center justify-center text-center">
                            <div className="w-48 h-48 bg-primary/20 rounded-full flex items-center justify-center mb-6">
                                <div
                                    key={breathKey}
                                    className={`w-24 h-24 bg-accent rounded-full flex items-center justify-center transition-transform duration-2000 ease-in-out ${breathAnimationClass()}`}
                                >
                                    <p className="text-accent-foreground font-bold">{breathState}</p>
                                </div>
                            </div>
                            <Button onClick={handleBreathingToggle} variant="outline">
                                {isBreathing ? 'Stop Exercise' : 'Start Exercise'}
                            </Button>
                        </CardContent>
                    </Card>
                     <Card className="bg-card/80 backdrop-blur-sm border-white/10 rounded-2xl shadow-lg">
                        <CardHeader className="text-center">
                            <CardTitle className="text-2xl font-bold font-headline sm:text-3xl">Mindful Observation</CardTitle>
                            <CardDescription>Focus on a single object to anchor yourself in the present.</CardDescription>
                        </CardHeader>
                        <CardContent className="p-6 flex flex-col items-center justify-center text-center">
                           <div className="w-48 h-48 bg-primary/20 rounded-full flex flex-col items-center justify-center mb-6 p-4">
                                <p className="text-center text-muted-foreground">
                                Choose an object in your room.
                                </p>
                                <p className="text-center text-muted-foreground mt-2">
                                Notice its color, texture, and shape.
                                </p>
                                <p className="text-center text-muted-foreground mt-2">
                                Observe it without judgment.
                                </p>
                           </div>
                        </CardContent>
                    </Card>
                </div>
            </div>
        </section>

      <section id="features" className="w-full py-12 md:py-24 lg:py-32 bg-background border-t">
        <div className="container px-4 md:px-6 animate-in fade-in-50 duration-500">
            <div className="flex flex-col items-center justify-center space-y-4 text-center mb-12">
                <h2 className="text-3xl font-bold font-headline tracking-tighter sm:text-5xl">One App, Total Wellness</h2>
                <p className="max-w-[900px] text-muted-foreground md:text-xl/relaxed lg:text-base/relaxed xl:text-xl/relaxed">
                    Everything you need to support your mental and emotional well-being, right at your fingertips.
                </p>
            </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {features.map((feature) => (
              <Link href={feature.href} key={feature.title}>
                <Card className="bg-card/80 backdrop-blur-sm border-white/10 rounded-2xl shadow-lg hover:shadow-accent/20 transition-all duration-300 ease-in-out hover:-translate-y-2 h-full flex flex-col">
                  <CardHeader className="items-start">
                    {feature.icon}
                  </CardHeader>
                  <CardContent className="flex-grow">
                    <CardTitle className="font-headline text-xl mb-2">{feature.title}</CardTitle>
                    <CardDescription>{feature.description}</CardDescription>
                  </CardContent>
                </Card>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
