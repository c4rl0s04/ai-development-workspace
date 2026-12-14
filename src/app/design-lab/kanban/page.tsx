import { Suspense } from 'react';
import { notFound } from 'next/navigation';
export const metadata = { title: 'Workflow · Local design lab' };
export default async function KanbanLabPage() {
  if (process.env.NODE_ENV !== 'development') notFound();
  const { DesignLab } = await import('@/components/design-lab/design-lab');
  return (
    <Suspense fallback={null}>
      <DesignLab view="board" />
    </Suspense>
  );
}
