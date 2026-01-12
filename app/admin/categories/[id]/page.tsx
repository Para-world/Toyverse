import CategoryFormClient from './form';

export default async function CategoryPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  return <CategoryFormClient id={id} />;
}
