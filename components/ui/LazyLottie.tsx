import { lazy, Suspense, useEffect, useRef, useState } from 'react';

const Lottie = lazy(() => import('lottie-react'));

const LazyLottie = ({
  loader,
  className,
  ...props
}: {
  loader: () => Promise<any>;
  className?: string;
  [key: string]: any;
}) => {
  const containerRef = useRef<HTMLDivElement>(null);
  const [data, setData] = useState<any>(null);

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    const el = containerRef.current;
    if (!el) return;

    let cancelled = false;
    const observer = new IntersectionObserver(
      entries => {
        if (!entries[0]?.isIntersecting) return;
        observer.disconnect();
        loader().then(loaded => {
          if (!cancelled) setData(loaded);
        });
      },
      { rootMargin: '200px' }
    );

    observer.observe(el);

    return () => {
      cancelled = true;
      observer.disconnect();
    };
  }, [loader]);

  return (
    <div ref={containerRef} className={className} aria-hidden="true">
      {data && (
        <Suspense fallback={null}>
          <Lottie animationData={data} {...props} />
        </Suspense>
      )}
    </div>
  );
};

export default LazyLottie;
