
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
];

export function MentalHealthProfessionals() {
  return (
    <Card className="w-full max-w-4xl mt-8">
      <CardHeader>
        <CardTitle className="text-2xl text-center">Connect with a Professional</CardTitle>
      </CardHeader>
      <CardContent className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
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
      </CardContent>
    </Card>
  );
}
