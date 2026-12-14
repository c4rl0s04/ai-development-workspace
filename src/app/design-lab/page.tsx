import { Suspense } from 'react';
import { notFound } from 'next/navigation';

export const metadata = { title: 'Liquid Glass · Local design lab' };

export default async function DesignLabPage() {
  // No environment flag, cookie or query string can enable this in production.
  if (process.env.NODE_ENV !== 'development') notFound();
  const { DesignLab } = await import('@/components/design-lab/design-lab');
  return (
    <Suspense fallback={null}>
      <DesignLab />
    </Suspense>
  );
}
