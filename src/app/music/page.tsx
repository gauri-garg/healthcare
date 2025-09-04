"use client";

import { useState, useRef, useEffect } from "react";
import { useRouter } from "next/navigation";
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
  CardDescription,
} from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Play, Pause, BrainCircuit } from "lucide-react";
import Image from "next/image";

const musicCategories = [
  {
    title: 'Gentle Rain',
    description: "Timeless rain sounds to soothe the soul.",
    image: "https://picsum.photos/600/400?random=7",
    hint: "classical piano",
    audioSrc: "/sounds/rain.mp3",
  },
  {
    title: 'Ocean Waves',
    description: "A constant, gentle wave of water, perfect to block out distractions and aid sleep.",
    image: "https://picsum.photos/600/400?random=10",
    hint: "white noise",
    audioSrc: "/sounds/wave.mp3",
    },
 {
    title: "Binaural Beats",
    description: "Frequencies to enhance focus, meditation, and sleep.",
    image: "https://picsum.photos/600/400?random=8",
    hint: "binaural meditation",
     audioSrc: "/sounds/binaural.mp3",
  },
  {
    title: "Lofi Focus",
    description: "Chill, instrumental hip-hop beats for work or study.",
    image: "https://picsum.photos/600/400?random=9",
    hint: "lofi study",
    audioSrc: "/sounds/lofi.mp3",
  },
  {
    title: "Ambient Soundscapes",
    description: "Lose yourself in expansive, atmospheric sounds.",
    image: "https://picsum.photos/600/400?random=5",
    hint: "ambient space",
    audioSrc: "/sounds/forest.mp3",
  },
  {
    title: "Nature's Harmony",
    description: "The calming sounds of the natural world.",
    image: "https://picsum.photos/600/400?random=6",
    hint: "forest nature",
    audioSrc: "/sounds/harmony.mp3",
  },

];

export default function MusicPage() {
  const [currentlyPlaying, setCurrentlyPlaying] = useState<string | null>(null);
  const audioRef = useRef<HTMLAudioElement>(null);
  const [isClient, setIsClient] = useState(false);
  const router = useRouter();

  useEffect(() => {
    setIsClient(true);
    const user = localStorage.getItem("user");
    if (!user) {
      router.push("/login");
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
          <h1 className="text-3xl font-bold font-headline tracking-tighter sm:text-5xl">
            Healing Music
          </h1>
          <p className="max-w-[900px] text-muted-foreground md:text-xl/relaxed lg:text-base/relaxed xl:text-xl/relaxed">
            A selection of curated music to help you relax, focus, and find your
            inner peace.
          </p>
        </div>

        <section>
          <h2 className="text-2xl font-bold font-headline mb-8 text-center sm:text-3xl">
            Curated Playlists
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {musicCategories.map((category) => (
              <Card
                key={category.title}
                className="bg-card/80 backdrop-blur-sm border-white/10 rounded-2xl shadow-lg overflow-hidden h-full flex flex-col hover:shadow-accent/20 transition-all duration-300 ease-in-out hover:-translate-y-2"
              >
                <CardHeader className="p-0">
                  <Image
                    src={category.image}
                    alt={category.title}
                    width={600}
                    height={400}
                    className="w-full h-48 object-cover"
                    data-ai-hint={category.hint}
                  />
                </CardHeader>
                <CardContent className="p-6 flex-grow flex flex-col justify-between">
                  <div>
                    <CardTitle className="font-headline text-xl mb-2">
                      {category.title}
                    </CardTitle>
                    <CardDescription>{category.description}</CardDescription>
                  </div>
                  <Button
                    variant="outline"
                    className="w-full mt-4"
                    onClick={() =>
                      handlePlayPause(category.audioSrc, category.title)
                    }
                  >
                    {currentlyPlaying === category.title ? (
                      <Pause className="mr-2 h-4 w-4" />
                    ) : (
                      <Play className="mr-2 h-4 w-4" />
                    )}
                    {currentlyPlaying === category.title ? "Pause" : "Play"}
                  </Button>
                </CardContent>
              </Card>
            ))}
          </div>
        </section>
      </div>
    </div>
  );
}
