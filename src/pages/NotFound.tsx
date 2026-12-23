import { ArrowLeft } from 'lucide-react';
import { ButtonLink } from '../components/Button';
import { PageTransition } from '../components/MotionPrimitives';
import { PageMeta } from '../components/PageMeta';

export function NotFound() {
  return (
    <PageTransition>
      <PageMeta
        title="Page Not Found — DEVZINITY"
        description="The requested page could not be found."
      />
      <section className="flex min-h-[65vh] items-center justify-center px-5 py-24 text-center">
        <div className="max-w-lg">
          <p className="font-display text-sm font-semibold tracking-[0.3em] gradient-text">
            404 · SIGNAL LOST
          </p>
          <h1 className="mt-4 font-display text-4xl font-semibold text-[#F5F5FA] sm:text-5xl">
            Page not found.
          </h1>
          <p className="mt-4 text-base text-[#969BAE]">
            The route you visited does not exist or may have moved. Head back to the
            DEVZINITY homepage to continue exploring.
          </p>
          <div className="mt-8 flex justify-center">
            <ButtonLink to="/" size="lg">
              <ArrowLeft className="h-4 w-4" aria-hidden="true" />
              <span>Return Home</span>
            </ButtonLink>
          </div>
        </div>
      </section>
    </PageTransition>
  );
}
