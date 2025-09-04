import { notFound } from 'next/navigation';
import { blogPosts } from '@/lib/blog-posts';
import Image from 'next/image';
import BlogPostSummary from './BlogPostSummary'; // client component
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';

export function generateStaticParams() {
  return blogPosts.map((post) => ({ slug: post.slug }));
}

export default function BlogPostPage({ params }: { params: { slug: string } }) {
  const post = blogPosts.find((p) => p.slug === params.slug);

  if (!post) notFound();

  return (
    <div className="w-full py-12 md:py-24 lg:py-32 bg-background text-foreground">
      <div className="container px-4 md:px-6">
        <article className="prose prose-invert mx-auto max-w-3xl">
          <div className="space-y-4 not-prose">
            <h1 className="text-4xl font-bold font-headline tracking-tighter sm:text-5xl">{post.title}</h1>
            <p className="text-muted-foreground">{post.author} • {post.date}</p>
            <Image src={post.image} alt={post.title} width={800} height={400} className="rounded-xl w-full" data-ai-hint={post.imageHint} />
          </div>

          <div className="mt-8">
            <BlogPostSummary content={post.content} />
          </div>

          <div className="mt-8 text-lg text-foreground/90 whitespace-pre-line" dangerouslySetInnerHTML={{ __html: post.content.replace(/\n/g, '<br />') }} />
        </article>
      </div>
    </div>
  );
}
