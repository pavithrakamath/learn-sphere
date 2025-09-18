
import Link from 'next/link';
import {
  Card,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { ArrowRight, type LucideIcon } from 'lucide-react';

interface Subject {
  slug: string;
  name: string;
  icon: LucideIcon;
}

interface SubjectCardProps {
  subject: Subject;
}

export function SubjectCard({ subject }: SubjectCardProps) {
  const Icon = subject.icon;
  return (
    <Card className="flex transform flex-col transition-transform duration-300 hover:scale-105 hover:shadow-xl">
      <CardHeader className="flex-row items-center gap-4 p-8">
        <div className="rounded-lg bg-accent/20 p-4">
          <Icon className="h-10 w-10 text-accent" />
        </div>
        <CardTitle className="font-headline text-2xl">{subject.name}</CardTitle>
      </CardHeader>
      <CardFooter className="mt-auto p-4">
        <Button asChild className="w-full" variant="outline">
          <Link href={`/${subject.slug}`}>
            View Lessons <ArrowRight className="ml-2 h-4 w-4" />
          </Link>
        </Button>
      </CardFooter>
    </Card>
  );
}
