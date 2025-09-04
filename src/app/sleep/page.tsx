
'use client';

import { useState, useRef, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { Card, CardContent, CardHeader, CardTitle, CardDescription, CardFooter } from "@/components/ui/card";
import { Button } from '@/components/ui/button';
import { Carousel, CarouselContent, CarouselItem, CarouselNext, CarouselPrevious } from "@/components/ui/carousel";
import { Play, Pause, Waves, Wind, CloudRain, Sun, Moon, Leaf, Ear, Loader2, Wand2, BrainCircuit, AlertCircle } from 'lucide-react';
import Image from 'next/image';
import { textToSpeech } from '@/ai/flows/text-to-speech';
import { useActionState } from 'react';
import { createStory, StoryState } from '@/app/actions';
import { Input } from '@/components/ui/input';
import { useFormStatus } from 'react-dom';
import { Alert, AlertDescription, AlertTitle } from '@/components/ui/alert';


const stories = [
  {
    title: 'The Whispering Woods',
    description: 'A tale of a magical forest where trees share ancient secrets with those who listen.',
    text: `Once upon a time, nestled among rolling hills, lay a forest called the Whispering Woods. The trees had leaves of silver, and when the wind blew, they whispered secrets to each other. A little bunny named Pip lived in the woods. Every evening, Pip would hop through the whispering trees, listening to their gentle secrets. The trees whispered tales of fluffy clouds and sparkling stars, of warm sunny days and cool moonlit nights. Pip felt safe and happy surrounded by the whispering sounds. One night, as the stars twinkled brightly, Pip snuggled under a big silver leaf and listened to the trees\' sweet song. He felt so peaceful and sleepy. He drifted off to sleep, dreaming of all the wonderful things the Whispering Woods had whispered to him. And that\'s how Pip, the little bunny, slept soundly under the silver leaves of the whispering woods.`,
    image: 'https://picsum.photos/600/400?random=1',
    hint: 'magical forest',
  },
  {
    title: 'The Star Sailor',
    description: 'Join a young adventurer on a journey across the cosmos in a ship made of starlight.',
    text: `Once upon a time, high above the world, lived a little star sailor named Twinkle. Twinkle wasn\'t like the other stars; he loved to sail across the night sky on his tiny, shimmering sailboat. His sail was made of moonlight, and his boat was a fallen star, smooth and shiny. Every night, Twinkle would set sail, gently gliding past the moon and the planets. He\'d wave hello to the sleepy owls and the twinkling fireflies. Sometimes, he\'d even carry a little bit of stardust, sprinkling it onto the clouds to make them glow softly. One night, he sailed past a little girl\'s window, and she smiled as she saw his shimmering boat. Twinkle smiled back, feeling happy to share his nighttime adventure. He knew that everyone needed a little bit of stardust magic to help them sleep well. With a gentle sigh, he sailed back home, ready for a peaceful night\'s rest among his twinkling friends.`,
    image: 'https://picsum.photos/600/400?random=2',
    hint: 'cosmos space',
  },
  {
    title: 'The Midnight Gardener',
    description: "In a garden that only blooms at night, a mysterious gardener tends to moonlit flowers.",
    text: `In a quiet village, nestled among rolling green hills, lived a kind old woman named Elara. Elara wasn\'t just any woman; she was the Midnight Gardener. Every night, as the moon cast its silvery glow, Elara would tiptoe into her garden. She didn\'t use tools or water; she used gentle whispers and soft songs. She\'d hum to the roses, making their petals blush a deeper pink, and sing to the sunflowers, guiding them to reach for the stars. The sleepy lilies listened to her tales of faraway lands, and the shy violets unfurled their petals in delight. One night, a little firefly, lost and alone, stumbled into Elara\'s garden. Elara, with a warm smile, gently guided the firefly back to its family, its tiny light twinkling happily as it flew away. And as the first rays of sun peeked over the hills, Elara returned to her cottage, her heart full of peace, leaving behind a garden glowing with the soft magic of the night.`,
    image: 'https://picsum.photos/600/400?random=4',
    hint: 'night garden',
  },
];

const initialStoryState: StoryState = {};

function GenerateStoryButton() {
  const { pending } = useFormStatus();
  return (
    <Button type="submit" disabled={pending}>
      {pending ? <Loader2 className="mr-2 h-4 w-4 animate-spin" /> : <Wand2 className="mr-2 h-4 w-4" />}
      {pending ? 'Creating...' : 'Generate Story'}
    </Button>
  );
}

export default function SleepPage() {
    const [currentlyPlaying, setCurrentlyPlaying] = useState<string | null>(null);
    const [generatingStory, setGeneratingStory] = useState<string | null>(null);
    const audioRef = useRef<HTMLAudioElement>(null);
    const [storyState, formAction, isPending] = useActionState(createStory, initialStoryState);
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

    const pauseCurrentAudio = () => {
        if(audioRef.current) {
            audioRef.current.pause();
            setCurrentlyPlaying(null);
        }
    };

    const handlePlayPause = (audioSrc: string, title: string) => {
        if (currentlyPlaying === title) {
            pauseCurrentAudio();
        } else {
            pauseCurrentAudio();
            if (audioRef.current) {
                audioRef.current.src = audioSrc;
                audioRef.current.play();
                setCurrentlyPlaying(title);
            }
        }
    };
    
    const handleListenToStory = async (story: { title: string; text: string; }) => {
        if (currentlyPlaying === story.title) {
            pauseCurrentAudio();
            return;
        }

      if (generatingStory === story.title) return;

      pauseCurrentAudio();
      setGeneratingStory(story.title);

      try {
        const { audio } = await textToSpeech({ text: story.text });
        if(audioRef.current) {
            audioRef.current.src = audio;
            audioRef.current.play();
            setCurrentlyPlaying(story.title);
        }
      } catch (error) {
        console.error("Failed to generate story audio", error);
      } finally {
        setGeneratingStory(null);
      }
    };

    useEffect(() => {
        if (storyState?.audio) {
            handlePlayPause(storyState.audio, storyState.title || 'Generated Story');
            formRef.current?.reset();
        }
    }, [storyState]);

    if (!isClient) {
        return (
          <div className="flex items-center justify-center h-screen bg-background">
            <BrainCircuit className="h-12 w-12 animate-spin text-accent" />
          </div>
        );
      }


  return (
    <div className="w-full py-12 md:py-24 lg:py-32 bg-background text-foreground">
      <audio ref={audioRef} onEnded={() => setCurrentlyPlaying(null)} onPause={() => setCurrentlyPlaying(null)} />
      <div className="container px-4 md:px-6">
        <div className="flex flex-col items-center justify-center space-y-4 text-center mb-12">
            <h1 className="text-3xl font-bold font-headline tracking-tighter sm:text-5xl">Sleep & Relax</h1>
            <p className="max-w-[900px] text-muted-foreground md:text-xl/relaxed lg:text-base/relaxed xl:text-xl/relaxed">
                Calm your mind, relax your body, and drift into a peaceful sleep.
            </p>
        </div>

        {/* Create Your Own Story Section */}
        <section className="mb-16">
            <h2 className="text-2xl font-bold font-headline mb-8 text-center sm:text-3xl">Create Your Own Story</h2>
            <Card className="max-w-2xl mx-auto bg-card/80 backdrop-blur-sm border-white/10 rounded-2xl shadow-lg">
                <CardHeader>
                    <CardTitle>Story Generator</CardTitle>
                    <CardDescription>What kind of story would you like to hear? Type a short idea below.</CardDescription>
                </CardHeader>
                <CardContent>
                    <form ref={formRef} action={formAction} className="flex flex-col sm:flex-row items-center gap-4">
                        <Input name="prompt" placeholder="e.g., a story about a friendly cloud" className="flex-1" disabled={isPending} />
                        <GenerateStoryButton />
                    </form>
                    {storyState?.error && (
                        <Alert variant="destructive" className="mt-4">
                            <AlertCircle className="h-4 w-4" />
                            <AlertTitle>Error</AlertTitle>
                            <AlertDescription>{storyState.error}</AlertDescription>
                        </Alert>
                    )}
                </CardContent>
                {isPending && !storyState?.story &&(
                     <CardFooter className="flex justify-center">
                        <Loader2 className="h-8 w-8 animate-spin text-accent" />
                     </CardFooter>
                )}
                {storyState?.story && (
                     <CardFooter className="flex-col items-start gap-4">
                        <h3 className="text-lg font-bold font-headline">{storyState.title}</h3>
                        <p className="text-muted-foreground text-sm">{storyState.story}</p>
                        <Button variant="outline" className="w-full" onClick={() => handlePlayPause(storyState.audio!, storyState.title!)}>
                            {currentlyPlaying === storyState.title ? <Pause className="mr-2 h-4 w-4" /> : <Ear className="mr-2 h-4 w-4" />}
                           {currentlyPlaying === storyState.title ? 'Pause' : 'Listen Again'}
                        </Button>
                     </CardFooter>
                )}
            </Card>
        </section>

        {/* Bedtime Stories Section */}
        <section className="mb-16">
          <h2 className="text-2xl font-bold font-headline mb-8 text-center sm:text-3xl">Bedtime Stories</h2>
          <Carousel opts={{ align: "start", loop: true, }} className="w-full max-w-4xl mx-auto">
            <CarouselContent>
              {stories.map((story, index) => (
                <CarouselItem key={index} className="md:basis-1/2 lg:basis-1/3">
                  <div className="p-1 h-full">
                    <Card className="bg-card/80 backdrop-blur-sm border-white/10 rounded-2xl shadow-lg h-full overflow-hidden flex flex-col">
                      <CardHeader className="p-0">
                        <Image src={story.image} alt={story.title} width={600} height={400} className="w-full h-48 object-cover" data-ai-hint={story.hint} />
                      </CardHeader>
                      <CardContent className="p-6 flex-grow">
                        <CardTitle className="font-headline text-xl mb-2">{story.title}</CardTitle>
                        <CardDescription>{story.description}</CardDescription>
                      </CardContent>
                      <CardFooter>
                         <Button variant="outline" className="w-full" onClick={() => handleListenToStory(story)} disabled={generatingStory === story.title}>
                            {generatingStory === story.title ? (
                                <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                            ) : currentlyPlaying === story.title ? (
                                <Pause className="mr-2 h-4 w-4" />
                            ) : (
                                <Play className="mr-2 h-4 w-4" />
                            )}
                           {generatingStory === story.title ? 'Generating...' : currentlyPlaying === story.title ? 'Pause' : 'Play'}
                          </Button>
                      </CardFooter>
                    </Card>
                  </div>
                </CarouselItem>
              ))}
            </CarouselContent>
            <CarouselPrevious className="text-foreground" />
            <CarouselNext className="text-foreground" />
          </Carousel>
        </section>

      </div>
    </div>
  );
}
