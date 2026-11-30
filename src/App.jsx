
import { useCallback, useEffect, useRef, useState } from 'react';
import { Check } from 'lucide-react';

import { useCart } from './hooks/useCart';

import { Nav } from './components/Nav';
import AnnouncementBar from './components/AnnouncementBar';
import { Hero } from './components/Hero';
import { Shelf } from './components/Shelf';
import { Spotlight } from './components/Spotlight';
import { Categories } from './components/Categories';
import { Testimonials } from './components/Testimonials';
import { Newsletter } from './components/Newsletter';
import { Footer } from './components/Footer';

import { CartDrawer } from './components/CartDrawer';
import { BookModal } from './components/BookModal';
import ProfilePopup from './components/ProfilePopup';
import WhatsAppButton from "./components/WhatsAppButton";

export default function App() {
  const cart = useCart();

  const [activeBook, setActiveBook] = useState(null);
  const [cartOpen, setCartOpen] = useState(false);
  const [profileOpen, setProfileOpen] = useState(false);

  const [category, setCategory] = useState('All');
  const [searchQuery, setSearchQuery] = useState('');

  const [toast, setToast] = useState(null);
  const toastTimer = useRef(undefined);

  const notify = useCallback((message) => {
    setToast(message);

    window.clearTimeout(toastTimer.current);

    toastTimer.current = window.setTimeout(() => {
      setToast(null);
    }, 2800);
  }, []);

  useEffect(() => {
    return () => window.clearTimeout(toastTimer.current);
  }, []);

  const addToCart = useCallback((book, format = 'Hardcover', qty = 1) => {
    cart.add(book.id, format, qty);
    setActiveBook(null);
    notify(`${book.title} added to your bag`);
  }, [cart, notify]);

  const openBook = useCallback((book) => {
    setActiveBook(book);
  }, []);

  useEffect(() => {
    const onKey = (event) => {
      if (event.key === 'Escape') {
        setActiveBook(null);
        setCartOpen(false);
        setProfileOpen(false);
      }
    };

    window.addEventListener('keydown', onKey);

    return () => window.removeEventListener('keydown', onKey);
  }, []);

  useEffect(() => {
    const shouldLockScroll =
      Boolean(activeBook) || cartOpen || profileOpen;

    document.body.classList.toggle('no-scroll', shouldLockScroll);

    return () => document.body.classList.remove('no-scroll');
  }, [activeBook, cartOpen, profileOpen]);

  const pickCategory = (next) => {
    setCategory(next);

    document.getElementById('shop')?.scrollIntoView({
      behavior: 'smooth',
      block: 'start'
    });
  };

  const user = {
    name: 'Book Lover',
    email: 'reader@example.com',
    initials: 'BL'
  };

  return (
    <div className="app">
      <a className="skip-link" href="#shop">
        Skip to the shop
      </a>

      <AnnouncementBar />

      <Nav
        count={cart.count}
        onOpenCart={() => setCartOpen(true)}
        onOpenProfile={() => setProfileOpen(true)}
        searchQuery={searchQuery}
        onSearchChange={setSearchQuery}
      />

      <main>
        <Hero onOpen={openBook} />

        <Shelf
          category={category}
          setCategory={setCategory}
          onOpen={openBook}
          onAdd={addToCart}
          searchQuery={searchQuery}
          onSearchChange={setSearchQuery}
        />

        <Spotlight
          onAdd={addToCart}
          onOpen={openBook}
        />

        <Categories onPick={pickCategory} />

        <Testimonials />
        <WhatsAppButton />

        <Newsletter />
      </main>

      <Footer />

      <CartDrawer
        open={cartOpen}
        onClose={() => setCartOpen(false)}
        cart={cart}
      />

      <BookModal
        book={activeBook}
        onClose={() => setActiveBook(null)}
        onAdd={addToCart}
      />

      <ProfilePopup
        open={profileOpen}
        onClose={() => setProfileOpen(false)}
        user={user}
      />

      <div
        className={`toast ${toast ? 'is-visible' : ''}`}
        role="status"
        aria-live="polite"
      >
        {toast && (
          <>
            <span className="toast-icon">
              <Check size={13} />
            </span>
            {toast}
          </>
        )}
      </div>
    </div>
  );
}
