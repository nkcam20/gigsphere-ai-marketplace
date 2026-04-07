import ChatClient from './ChatClient';

export function generateStaticParams() {
  return [{ contractId: 'c1' }];
}

export default function ChatPage({ params }: { params: Promise<{ contractId: string }> }) {
  return <ChatClient params={params} />;
}
