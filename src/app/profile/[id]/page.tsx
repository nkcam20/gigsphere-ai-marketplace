import ProfileClient from './ProfileClient';

export function generateStaticParams() {
  return [
    { id: 'u1' }, { id: 'u2' }, { id: 'u3' },
    { id: 'u4' }, { id: 'u5' }, { id: 'u6' },
  ];
}

export default function ProfilePage({ params }: { params: Promise<{ id: string }> }) {
  return <ProfileClient params={params} />;
}
