'use client';
import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Button } from '@/components/ui/button';
import { Textarea } from '@/components/ui/textarea';
import { Laugh, Smile, Meh, Frown, Annoyed, BrainCircuit, Trash2 } from 'lucide-react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts';
import { format, subDays, startOfDay } from 'date-fns';
import { surveyQuestions } from "@/lib/survey-questions";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { Label } from "@/components/ui/label";

type Mood = 'Happy' | 'Calm' | 'Anxious' | 'Sad' | 'Annoyed';

type MoodEntry = {
  id: string;
  mood: Mood;
  note: string;
  date: string;
};

const moodOptions: { mood: Mood; icon: React.ReactNode; label: string, color: string }[] = [
  { mood: 'Happy', icon: <Laugh className="w-10 h-10" />, label: 'Happy', color: 'hsl(var(--chart-2))' },
  { mood: 'Calm', icon: <Smile className="w-10 h-10" />, label: 'Calm', color: 'hsl(var(--chart-1))' },
  { mood: 'Anxious', icon: <Meh className="w-10 h-10" />, label: 'Anxious', color: 'hsl(var(--chart-4))' },
  { mood: 'Sad', icon: <Frown className="w-10 h-10" />, label: 'Sad', color: 'hsl(var(--chart-5))' },
  { mood: 'Annoyed', icon: <Annoyed className="w-10 h-10" />, label: 'Annoyed', color: 'hsl(var(--destructive))' },
];

const moodMessages: { [key in Mood]: string } = {
    Happy: "You're feeling great today!",
    Calm: "You seem to be in a good mood!",
    Anxious: "It looks like you're having a neutral day but need to do something interested.",
    Sad: "You seem to be feeling down. Please consider talking to someone.",
    Annoyed: "You seem to be feeling a bit annoyed."
  };

export default function MoodTrackerPage() {
  const [answers, setAnswers] = useState<Record<number, string>>({});
  const [mood, setMood] = useState<Mood | null>(null);
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
  const [note, setNote] = useState('');
  const [moodHistory, setMoodHistory] = useState<MoodEntry[]>([]);
  const [isClient, setIsClient] = useState(false);
  const router = useRouter();

  useEffect(() => {
    setIsClient(true);
    const user = localStorage.getItem('user');
    if (!user) {
      router.push('/login');
    } else {
        const savedHistory = localStorage.getItem('moodHistory');
        if (savedHistory) {
          setMoodHistory(JSON.parse(savedHistory));
        }
    }
  }, [router]);

  const handleAnswerChange = (questionIndex: number, value: string) => {
    setAnswers((prev) => ({ ...prev, [questionIndex]: value }));
  };

  const handleNext = () => {
    if (currentQuestionIndex < surveyQuestions.length - 1) {
      setCurrentQuestionIndex(currentQuestionIndex + 1);
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    let score = 0;
    for (const questionIndex in answers) {
      const question = surveyQuestions[parseInt(questionIndex)];
      const answer = answers[parseInt(questionIndex)];
      const optionIndex = question.options.indexOf(answer);
      score += optionIndex;
    }

    let currentMood: Mood;
    if (score <= 5) {
        currentMood = "Sad";
      } else if (score <= 10) {
        currentMood = "Anxious";
      } else if (score <= 15) {
        currentMood = "Calm";
      } else if (score <= 20){
        currentMood = "Happy";
      } else {
        currentMood = "Annoyed";
      }
    setMood(currentMood);

    const newEntry: MoodEntry = {
        id: new Date().toISOString(),
        mood: currentMood,
        note,
        date: new Date().toISOString(),
      };
  
      const updatedHistory = [newEntry, ...moodHistory];
      setMoodHistory(updatedHistory);
      localStorage.setItem('moodHistory', JSON.stringify(updatedHistory));
  
      setCurrentQuestionIndex(0);
      setAnswers({});
      setNote('');
  };

  const handleClearHistory = () => {
    setMoodHistory([]);
    localStorage.removeItem('moodHistory');
  };

  const isLastQuestion = currentQuestionIndex === surveyQuestions.length - 1;

  const getChartData = () => {
    const last7Days = Array.from({ length: 7 }).map((_, i) => {
        const day = subDays(new Date(), i);
        return format(startOfDay(day), 'yyyy-MM-dd');
      }).reverse();
    
    const data = last7Days.map(day => {
        const entriesForDay = moodHistory.filter(entry => format(new Date(entry.date), 'yyyy-MM-dd') === day);
        const moodCounts = entriesForDay.reduce((acc, entry) => {
            acc[entry.mood] = (acc[entry.mood] || 0) + 1;
            return acc;
        }, {} as Record<Mood, number>);

        return {
            name: format(new Date(day), 'EEE'),
            ...moodCounts
        };
    });

    return data;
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
      <div className="container px-4 md:px-6">
        <div className="flex flex-col items-center justify-center space-y-4 text-center mb-12">
          <h1 className="text-3xl font-bold font-headline tracking-tighter sm:text-5xl">Mood Tracker</h1>
          <p className="max-w-[900px] text-muted-foreground md:text-xl/relaxed lg:text-base/relaxed xl:text-xl/relaxed">
            Check in with yourself. Log your mood to understand your emotional patterns over time.
          </p>
        </div>

        <div className="grid gap-12 lg:grid-cols-2">
          <div className="container mx-auto px-4 py-8">
            <Card className="bg-card/80 backdrop-blur-sm border-white/10 rounded-2xl shadow-lg">
              <CardHeader>
                <CardTitle>Mood Survey</CardTitle>
              </CardHeader>
              <CardContent>
                {!mood ? (
                  <form onSubmit={handleSubmit}>
                    <div className="mb-4">
                      <p className="font-semibold">{surveyQuestions[currentQuestionIndex].question}</p>
                      <RadioGroup
                        onValueChange={(value) => handleAnswerChange(currentQuestionIndex, value)}
                      >
                        {surveyQuestions[currentQuestionIndex].options.map((option, i) => (
                          <div key={i} className="flex items-center space-x-2">
                            <RadioGroupItem value={option} id={`q${currentQuestionIndex}o${i}`} />
                            <Label htmlFor={`q${currentQuestionIndex}o${i}`}>{option}</Label>
                          </div>
                        ))}
                      </RadioGroup>
                    </div>
                    {isLastQuestion ? (
                      <>
                      <Textarea
                        value={note}
                        onChange={(e) => setNote(e.target.value)}
                        placeholder="Add a note... (optional)"
                        className="mt-4 bg-input border-white/20"
                        />
                      <Button type="submit" className="mt-4 w-full" disabled={!answers[currentQuestionIndex]}>Submit</Button>
                      </>
                    ) : (
                      <Button type="button" onClick={handleNext} className='w-full' disabled={!answers[currentQuestionIndex]}>
                        Next
                      </Button>
                    )}
                  </form>
                ) : (
                    <div>
                        <h3 className='text-lg font-semibold'>Your Mood:</h3>
                        <p className='text-sm text-muted-foreground'>{moodMessages[mood]}</p>
                        <Button onClick={() => setMood(null)} className="mt-4 w-full">Log Another Mood</Button>
                  </div>
                )}
              </CardContent>
            </Card>
          </div>

          <section>
            <h2 className="text-2xl font-bold font-headline mb-8 text-center sm:text-3xl">Your Mood Journey</h2>
            <Card className="bg-card/80 backdrop-blur-sm border-white/10 rounded-2xl shadow-lg">
              <CardHeader>
                <CardTitle>Mood Chart (Last 7 Days)</CardTitle>
                 <CardDescription>A visual summary of your mood check-ins.</CardDescription>
              </CardHeader>
              <CardContent>
                <ResponsiveContainer width="100%" height={300}>
                  <BarChart data={getChartData()}>
                    <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border)/0.5)" />
                    <XAxis dataKey="name" stroke="hsl(var(--muted-foreground))" fontSize={12} />
                    <YAxis stroke="hsl(var(--muted-foreground))" fontSize={12} allowDecimals={false} />
                    <Tooltip
                        contentStyle={{
                            background: "hsl(var(--background))",
                            border: "1px solid hsl(var(--border))",
                            borderRadius: "var(--radius)",
                        }}
                    />
                    <Legend wrapperStyle={{ fontSize: '12px' }} />
                    {moodOptions.map(m => (
                        <Bar key={m.mood} dataKey={m.mood} stackId="a" fill={m.color} name={m.label} />
                    ))}
                  </BarChart>
                </ResponsiveContainer>
              </CardContent>
            </Card>

             <Card className="mt-8 bg-card/80 backdrop-blur-sm border-white/10 rounded-2xl shadow-lg">
                <CardHeader className="flex-row items-center justify-between">
                    <CardTitle>Recent Check-ins</CardTitle>
                    <Button variant="destructive" size="icon" onClick={handleClearHistory}>
                        <Trash2 className="h-4 w-4" />
                        <span className="sr-only">Clear History</span>
                    </Button>
                </CardHeader>
                <CardContent>
                    {moodHistory.length > 0 ? (
                        <ul className="space-y-4 max-h-60 overflow-y-auto pr-2">
                        {moodHistory.slice(0, 10).map(entry => {
                            const moodMeta = moodOptions.find(m => m.mood === entry.mood);
                            return (
                            <li key={entry.id} className="flex items-start gap-4">
                                <span className="p-2 rounded-full" style={{backgroundColor: moodMeta?.color+'33', color: moodMeta?.color}}>
                                    {moodMeta?.icon}
                                </span>
                                <div className="flex-1">
                                <p className="font-semibold">{moodMeta?.label}</p>
                                <p className="text-sm text-muted-foreground">{entry.note}</p>
                                <p className="text-xs text-muted-foreground/70 mt-1">
                                    {format(new Date(entry.date), "PPP p")}
                                </p>
                                </div>
                            </li>
                            );
                        })}
                        </ul>
                    ) : (
                        <div className="text-center text-muted-foreground py-8">
                            <BrainCircuit className="mx-auto h-12 w-12" />
                            <p className="mt-4">Your mood history will appear here once you start logging.</p>
                        </div>
                    )}
                </CardContent>
            </Card>

          </section>
        </div>
      </div>
    </div>
  );
}
