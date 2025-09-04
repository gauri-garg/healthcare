
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import Image from 'next/image';

const professionals = [
  {
    name: 'Dr. Sarah Patel, PhD',
    specialty: 'Clinical Psychologist',
    bio: 'Specializes in cognitive-behavioral therapy (CBT) for anxiety and depression.',
    image: 'https://picsum.photos/200/200?random=1',
  },
  {
    name: 'John Doe, LCSW',
    specialty: 'Licensed Clinical Social Worker',
    bio: 'Focuses on mindfulness-based stress reduction and trauma-informed care.',
    image: 'https://picsum.photos/200/200?random=2',
  },
  {
    name: 'Emily Carter, LMFT',
    specialty: 'Marriage and Family Therapist',
    bio: 'Helps couples and families navigate relationship challenges and improve communication.',
    image: 'https://picsum.photos/200/200?random=3',
  },
  {
    name: 'Dr. Michael Chen, MD',
    specialty: 'Psychiatrist',
    bio: 'Provides medication management and therapy for a wide range of mental health conditions.',
    image: 'https://picsum.photos/200/200?random=4',
  },
    {
    name: 'Jessica Williams, LPC',
    specialty: 'Licensed Professional Counselor',
    bio: 'Specializes in art therapy and helping clients express themselves through creativity.',
    image: 'https://picsum.photos/200/200?random=5',
  },
  {
    name: 'David Rodriguez, PsyD',
    specialty: 'Neuropsychologist',
    bio: 'Conducts assessments for ADHD, learning disabilities, and other neurological conditions.',
    image: 'https://picsum.photos/200/200?random=6',
  },
  {
    name: 'Maria Garcia, MSW',
    specialty: 'Clinical Social Worker',
    bio: 'Works with children and adolescents on issues such as bullying, self-esteem, and family conflict.',
    image: 'https://picsum.photos/200/200?random=7',
  },
];

export default function ProfessionalsPage() {
  return (
    <div className="w-full py-12 md:py-24 lg:py-32 bg-background text-foreground">
        <div className="container px-4 md:px-6">
            <div className="flex flex-col items-center justify-center space-y-4 text-center mb-12">
                <h1 className="text-3xl font-bold font-headline tracking-tighter sm:text-5xl">Connect with a Professional</h1>
                <p className="max-w-[900px] text-muted-foreground md:text-xl/relaxed lg:text-base/relaxed xl:text-xl/relaxed">
                    Find the right mental health professional for your needs. Browse our network of licensed therapists, counselors, and psychologists.
                </p>
            </div>
            <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
                {professionals.map((pro) => (
                <Card key={pro.name}>
                    <CardContent className="flex flex-col items-center p-6">
                    <Image
                        src={pro.image}
                        alt={pro.name}
                        width={100}
                        height={100}
                        className="rounded-full mb-4"
                    />
                    <h3 className="text-lg font-semibold">{pro.name}</h3>
                    <p className="text-sm text-gray-500 dark:text-gray-400">{pro.specialty}</p>
                    <p className="text-center text-sm my-2">{pro.bio}</p>
                    <Button>Book Appointment</Button>
                    </CardContent>
                </Card>
                ))}
            </div>
        </div>
    </div>
  );
}
