import Link from "next/link";
import { Button } from "~/components/ui/button";

const Homepage = () => {
  return (
    <section className="flex h-full w-full grow flex-col items-center justify-center gap-4 px-6 py-10 md:py-20">
      <div className="bg-150rem bg-hero-pattern dark:bg-hero-pattern-dark absolute inset-0 bottom-10 -z-10 border-b border-border bg-slate-50 bg-bottom bg-no-repeat object-fill opacity-50 dark:bg-[#0B1120]" />
      <h1 className="max-w-5xl text-center text-6xl font-bold tracking-tight text-primary">
        T3 Stack Starter
      </h1>
      <Link href="/login">
        <Button variant="secondary">Login</Button>
      </Link>
    </section>
  );
};

export default Homepage;
