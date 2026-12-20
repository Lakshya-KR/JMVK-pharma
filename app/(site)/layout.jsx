import Header from '@/components/Header';
import Footer from '@/components/Footer';
import TabBar from '@/components/TabBar';

export default function SiteLayout({ children }) {
  return (
    <>
      <Header />
      <main id="main">{children}</main>
      <Footer />
      <TabBar />
    </>
  );
}
