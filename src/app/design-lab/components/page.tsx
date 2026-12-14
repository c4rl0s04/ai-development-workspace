import { notFound } from 'next/navigation';
export const metadata = { title: 'Component system · Local design lab' };
export default async function ComponentsPage() {
  if (process.env.NODE_ENV !== 'development') notFound();
  const { ComponentShowcase } = await import(
    '@/components/design-lab/component-showcase'
  );
  return <ComponentShowcase />;
}
