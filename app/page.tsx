import { getSession } from '@/lib/auth';
import { NotesWorkspace } from '@/components/NotesWorkspace';
import { Landing } from '@/components/marketing/Landing';

export default async function HomePage() {
  const session = await getSession();
  if (session) return <NotesWorkspace initialUser={session} />;
  return <Landing />;
}
