import ProductFormClient from './form';

export default async function ProductPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  return <ProductFormClient id={id} />;
}
