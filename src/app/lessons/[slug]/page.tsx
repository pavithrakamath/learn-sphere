
import { notFound } from 'next/navigation';
import { getLessonBySlug, getIconForLesson, getAllLessons } from '@/lib/lessons';
import { Header } from '@/components/Header';
import { LessonView } from './LessonView';
import { SymmetryIntro } from './SymmetryIntro';
import { Button } from '@/components/ui/button';
import Link from 'next/link';
import { ArrowLeft } from 'lucide-react';

interface LessonPageProps {
  params: {
    slug: string;
  };
}

export default async function LessonPage({ params }: LessonPageProps) {
  const lesson = await getLessonBySlug(params.slug);

  if (!lesson) {
    notFound();
  }

  const Icon = getIconForLesson(params.slug);

  return (
    <div className="flex min-h-screen w-full flex-col">
      <Header />
      <main className="flex-1 px-4 py-8 md:px-6 lg:px-8">
        <div className="mx-auto max-w-3xl">
          <div className="mb-4">
            <Button asChild variant="outline" size="sm" className="mb-4">
                <Link href={`/${lesson.subject}`}>
                    <ArrowLeft className="mr-2 h-4 w-4" />
                    Back to Lessons
                </Link>
            </Button>
          </div>
          <div className="mb-8 flex items-center gap-4">
            <div className="rounded-lg bg-primary/10 p-3">
              <Icon className="h-10 w-10 text-primary" />
            </div>
            <div>
              <h1 className="font-headline text-4xl font-bold text-primary-foreground">
                {lesson.title}
              </h1>
              <p className="text-muted-foreground">{lesson.description}</p>
            </div>
          </div>
          
          {params.slug === 'symmetry' && <SymmetryIntro />}

          <LessonView lesson={lesson} subjectSlug={lesson.subject} />

        </div>
      </main>
    </div>
  );
}

export async function generateStaticParams() {
    const lessons = await getAllLessons();
    return lessons.map((lesson) => ({
      slug: lesson.slug,
    }));
}
