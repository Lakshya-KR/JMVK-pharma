export const metadata = {
  title: { default: 'Admin', template: '%s · Admin | Biovintis Pharma' },
  robots: { index: false, follow: false },
};

export default function AdminRoot({ children }) {
  return <div className="min-h-dvh bg-paper">{children}</div>;
}
