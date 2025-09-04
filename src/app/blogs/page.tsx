
'use client';

import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { blogPosts } from '@/lib/blog-posts';
import Image from 'next/image';
import Link from 'next/link';
import { BrainCircuit } from 'lucide-react';

export default function BlogsPage() {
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
          <h1 className="text-3xl font-bold font-headline tracking-tighter sm:text-5xl">Wellness Hub</h1>
          <p className="max-w-[900px] text-muted-foreground md:text-xl/relaxed lg:text-base/relaxed xl:text-xl/relaxed">
            Articles and insights to support your mental wellness journey.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {blogPosts.map((post) => (
            <Link href={`/blogs/${post.slug}`} key={post.slug}>
              <Card className="bg-card/80 backdrop-blur-sm border-white/10 rounded-2xl shadow-lg overflow-hidden h-full flex flex-col hover:shadow-accent/20 transition-all duration-300 ease-in-out hover:-translate-y-2">
                <CardHeader className="p-0">
                  <Image src={post.image} alt={post.title} width={800} height={600} className="w-full h-48 object-cover" data-ai-hint={post.imageHint} />
                </CardHeader>
                <CardContent className="p-6 flex-grow flex flex-col justify-between">
                  <div>
                    <CardTitle className="font-headline text-xl mb-2">{post.title}</CardTitle>
                    <CardDescription className="mb-4">{post.excerpt}</CardDescription>
                    <p className="text-xs text-muted-foreground">{post.author} • {post.date}</p>
                  </div>
                </CardContent>
              </Card>
            </Link>
          ))}
        </div>
      </div>
    </div>
  );
}
