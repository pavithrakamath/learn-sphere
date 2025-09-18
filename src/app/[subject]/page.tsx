
import { notFound } from 'next/navigation';
import { getLessonsBySubject, getSubjectBySlug, getSubjects } from '@/lib/lessons';
import { Header } from '@/components/Header';
import { SubjectLessonCard } from '@/components/SubjectLessonCard';
import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { ArrowLeft } from 'lucide-react';

interface SubjectPageProps {
  params: {
    subject: string;
  };
}

export default async function SubjectPage({ params }: SubjectPageProps) {
  const subject = getSubjectBySlug(params.subject);
  if (!subject) {
    notFound();
  }
  const lessons = await getLessonsBySubject(params.subject);
  const Icon = subject.icon;

  return (
    <div className="flex min-h-screen w-full flex-col">
      <Header />
      <main className="flex-1 px-4 py-8 md:px-6 lg:px-8">
        <div className="mx-auto max-w-5xl">
          <div className="mb-8 flex items-center gap-4">
            <Button asChild variant="outline" size="icon" className="h-12 w-12 flex-shrink-0">
                <Link href="/">
                    <ArrowLeft />
                </Link>
            </Button>
            <div className="rounded-lg bg-primary/10 p-3">
              <Icon className="h-10 w-10 text-primary" />
            </div>
            <div>
              <h1 className="font-headline text-4xl font-bold text-primary-foreground">
                {subject.name}
              </h1>
              <p className="text-muted-foreground">Choose a lesson to begin.</p>
            </div>
          </div>
          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {lessons.map((lesson) => (
              <SubjectLessonCard key={lesson.slug} lesson={lesson} subjectSlug={subject.slug} />
            ))}
          </div>
        </div>
      </main>
    </div>
  );
}

export async function generateStaticParams() {
  const subjects = getSubjects();
  return subjects.map((subject) => ({
    subject: subject.slug,
  }));
}
