'use client';
import { useRouter } from 'next/navigation';
import { LogOut } from 'lucide-react';
import { apiPost } from '@/lib/api';

export default function LogoutButton({ className = 'btn btn-line' }) {
  const router = useRouter();
  return (
    <button
      type="button"
      className={className}
      onClick={async () => { await apiPost('/auth/logout', {}); router.replace('/'); router.refresh(); }}
    >
      <LogOut size={18} aria-hidden="true" /> Sign out
    </button>
  );
}
