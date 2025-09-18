
import Link from 'next/link';
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { ArrowRight } from 'lucide-react';
import { getIconForLesson } from '@/lib/lessons';

interface Lesson {
  slug: string;
  title: string;
  description: string;
}

interface SubjectLessonCardProps {
  lesson: Lesson;
  subjectSlug: string;
}

export function SubjectLessonCard({ lesson, subjectSlug }: SubjectLessonCardProps) {
  const Icon = getIconForLesson(lesson.slug);
  return (
    <Card className="flex transform flex-col transition-transform duration-300 hover:scale-105 hover:shadow-xl">
      <CardHeader className="flex-row items-center gap-4">
        <div className="rounded-lg bg-accent/20 p-3">
          <Icon className="h-8 w-8 text-accent" />
        </div>
        <div>
          <CardTitle className="font-headline text-xl">{lesson.title}</CardTitle>
          <CardDescription>{lesson.description}</CardDescription>
        </div>
      </CardHeader>
      <CardContent className="flex-grow"></CardContent>
      <CardFooter>
        <Button asChild className="w-full" variant="outline">
          <Link href={`/lessons/${lesson.slug}`}>
            Start Learning <ArrowRight className="ml-2 h-4 w-4" />
          </Link>
        </Button>
      </CardFooter>
    </Card>
  );
}
