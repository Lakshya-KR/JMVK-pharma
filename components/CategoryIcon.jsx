import { Bandage, Bone, Droplet, Ear, Leaf, Pill, ShieldPlus, Sprout, Wind } from 'lucide-react';

// Therapy-area icon on a coloured clay tile.
const MAP = {
  respiratory: [Wind, 'var(--color-sea-soft)', 'var(--color-sea)'],
  'anti-infective': [ShieldPlus, 'var(--color-brand-soft)', 'var(--color-brand)'],
  gastro: [Sprout, '#dff1e4', '#2d7f4f'],
  pain: [Bone, 'var(--color-coral-soft)', 'var(--color-coral)'],
  nutrition: [Pill, 'var(--color-sun-soft)', 'var(--color-sun)'],
  liver: [Leaf, '#e3efd2', '#4d7a1f'],
  urology: [Droplet, '#dcecf6', '#2a6f9c'],
  derma: [Bandage, '#f8e1e6', '#b23a57'],
  ent: [Ear, 'var(--color-lilac-soft)', 'var(--color-lilac)'],
};

export default function CategoryIcon({ id, size = 'md', className = '' }) {
  const [Icon, bg, fg] = MAP[id] || MAP.nutrition;
  const box = size === 'sm' ? 'h-7 w-7 rounded-[0.6rem]' : size === 'lg' ? 'h-14 w-14 rounded-[1.15rem]' : 'h-12 w-12';
  const px = size === 'sm' ? 15 : size === 'lg' ? 28 : 23;
  return (
    <span className={`clay-icon ${box} ${className}`} style={{ '--tile-bg': bg, '--tile-fg': fg }} aria-hidden="true">
      <Icon size={px} strokeWidth={2} />
    </span>
  );
}
