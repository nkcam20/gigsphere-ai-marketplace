import GigDetailClient from './GigDetailClient';

export function generateStaticParams() {
  return [
    { id: 'g1' }, { id: 'g2' }, { id: 'g3' },
    { id: 'g4' }, { id: 'g5' }, { id: 'g6' },
  ];
}

export default function GigDetailPage({ params }: { params: Promise<{ id: string }> }) {
  return <GigDetailClient params={params} />;
}
