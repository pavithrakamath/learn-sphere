import { Header } from '@/components/Header';
import { LessonCard } from '@/components/LessonCard';
import { getAllLessons } from '@/lib/lessons';

export default async function Home() {
  const lessons = await getAllLessons();
  return (
    <div className="flex min-h-screen w-full flex-col">
      <Header />
      <main className="flex-1 px-4 py-8 md:px-6 lg:px-8">
        <div className="mx-auto max-w-5xl">
          <section className="text-center">
            <h1 className="font-headline text-4xl font-bold tracking-tight text-primary-foreground md:text-5xl">
              Welcome to MathMingle!
            </h1>
            <p className="mt-4 text-lg text-muted-foreground md:text-xl">
              Your fun journey into Grade 6 Math starts here.
              <br />
              Choose a lesson to begin.
            </p>
          </section>

          <section className="mt-12">
            <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {lessons.map((lesson) => (
                <LessonCard key={lesson.slug} lesson={lesson} />
              ))}
            </div>
          </section>
        </div>
      </main>
      <footer className="py-6 text-center text-sm text-muted-foreground">
        <p>&copy; {new Date().getFullYear()} MathMingle. A CSR Initiative.</p>
      </footer>
    </div>
  );
}
