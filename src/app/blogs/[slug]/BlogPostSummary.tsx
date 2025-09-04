'use client';

import { useRef } from 'react';
import { useActionState } from 'react';
import { summarizeArticleAction, SummaryState } from '@/app/actions';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Loader2, Sparkles, AlertCircle } from 'lucide-react';
import { useFormStatus } from 'react-dom';
import { Alert, AlertDescription, AlertTitle } from '@/components/ui/alert';

interface Props {
  content: string;
}

const initialSummaryState: SummaryState = {};

function SummarizeButton() {
  const { pending } = useFormStatus();
  return (
    <Button type="submit" disabled={pending} variant="outline" size="sm">
      {pending ? <Loader2 className="mr-2 h-4 w-4 animate-spin" /> : <Sparkles className="mr-2 h-4 w-4" />}
      {pending ? 'Summarizing...' : 'Summarize with AI'}
    </Button>
  );
}

export default function BlogPostSummary({ content }: Props) {
  const [summaryState, formAction, isPending] = useActionState(summarizeArticleAction, initialSummaryState);
  const formRef = useRef<HTMLFormElement>(null);

  return (
    <Card className="bg-card/80 backdrop-blur-sm border-white/10 rounded-2xl shadow-lg">
      <CardHeader className="flex-row items-center justify-between">
        <CardTitle className="text-lg">AI Summary</CardTitle>
        <form ref={formRef} action={formAction}>
          <input type="hidden" name="content" value={content} />
          <SummarizeButton />
        </form>
      </CardHeader>

      {summaryState?.summary && !isPending && (
        <CardContent>
          <p className="text-muted-foreground">{summaryState.summary}</p>
        </CardContent>
      )}

      {isPending && (
        <CardContent className="flex justify-center">
          <Loader2 className="h-8 w-8 animate-spin text-accent" />
        </CardContent>
      )}

      {summaryState?.error && (
        <CardContent>
          <Alert variant="destructive" className="mt-4">
            <AlertCircle className="h-4 w-4" />
            <AlertTitle>Error</AlertTitle>
            <AlertDescription>{summaryState.error}</AlertDescription>
          </Alert>
        </CardContent>
      )}
    </Card>
  );
}
