import { RegisterForm } from '@/components/Forms';
import { pageMeta } from '@/lib/site';

export const metadata = pageMeta({ title: 'Partner registration', description: 'Create a Biovintis Pharma partner account for chemists, stockists and distributors.', path: '/register', noindex: true });

export default function RegisterPage() {
  return (
    <div className="wrap py-10">
      <div className="mx-auto w-full max-w-xl">
        <p className="kicker text-center">Partners</p>
        <h1 className="display mt-2 text-center text-4xl">Create an account</h1>
        <div className="card mt-8 p-6 md:p-8"><RegisterForm /></div>
      </div>
    </div>
  );
}
