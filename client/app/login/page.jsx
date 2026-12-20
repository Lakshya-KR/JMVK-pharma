import { LoginForm } from '@/components/Forms';
import { pageMeta } from '@/lib/site';

export const metadata = pageMeta({ title: 'Partner login', description: 'Sign in to your Biovintis Pharma partner account.', path: '/login', noindex: true });

export default function LoginPage() {
  return (
    <div className="wrap grid min-h-[70dvh] place-items-center py-10">
      <div className="w-full max-w-md">
        <p className="kicker text-center">Partners</p>
        <h1 className="display mt-2 text-center text-4xl">Welcome back</h1>
        <div className="card mt-8 p-6 md:p-8"><LoginForm /></div>
      </div>
    </div>
  );
}
