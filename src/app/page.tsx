
import { Header } from '@/components/Header';
import { SubjectCard } from '@/components/SubjectCard';
import { getSubjects } from '@/lib/lessons';

export default async function Home() {
  const subjects = await getSubjects();
  return (
    <div className="flex min-h-screen w-full flex-col">
      <Header />
      <main className="flex-1 px-4 py-8 md:px-6 lg:px-8">
        <div className="mx-auto max-w-5xl">
          <section className="text-center">
            <h1 className="font-headline text-4xl font-bold tracking-tight text-primary-foreground md:text-5xl">
              Welcome to LearnSphere!
            </h1>
            <p className="mt-4 text-lg text-muted-foreground md:text-xl">
              Your fun journey into learning starts here.
              <br />
              Choose a subject to begin.
            </p>
          </section>

          <section className="mt-12">
            <div className="grid max-w-md mx-auto grid-cols-1 gap-6 sm:grid-cols-2 lg:max-w-none lg:grid-cols-2">
              {subjects.map((subject) => (
                <SubjectCard key={subject.slug} subject={subject} />
              ))}
            </div>
          </section>
        </div>
      </main>
      <footer className="py-6 text-center text-sm text-muted-foreground">
        <p>&copy; {new Date().getFullYear()} LearnSphere. A CSR Initiative.</p>
      </footer>
    </div>
  );
}
