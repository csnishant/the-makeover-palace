import { useEffect } from 'react';
import { Navbar } from './Navbar';
import { Footer } from './Footer';

/**
 * Standard page shell managing SEO title, meta description, scroll reset, and layout.
 */
export function PageLayout({ title, description, children }) {
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'instant' });
    if (title) {
      document.title = title;
    }
    if (description) {
      const meta = document.querySelector('meta[name="description"]');
      if (meta) {
        meta.setAttribute('content', description);
      }
    }
  }, [title, description]);

  return (
    <div className="flex min-h-screen flex-col bg-[#080706] text-[#F7F3EB]">
      <Navbar />
      <main className="flex-1">{children}</main>
      <Footer />
    </div>
  );
}
