
import { useEffect, useRef, useState } from 'react';

import {
  Menu,
  Search,
  ShoppingBag,
  UserRound,
  X
} from 'lucide-react';

const links = [
  { label: 'Shop', href: '#shop' },
  { label: 'Book of the month', href: '#spotlight' },
  { label: 'Collections', href: '#collections' },
  { label: 'The club', href: '#club' },
];

export function Nav({
  count,
  onOpenCart,
  onOpenProfile,
  searchQuery = '',
  onSearchChange = () => { }
}) {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  const searchRef = useRef(null);
  const navRef = useRef(null);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 24);
    };

    handleScroll();

    window.addEventListener('scroll', handleScroll, {
      passive: true
    });

    return () => {
      window.removeEventListener('scroll', handleScroll);
    };
  }, []);
  

  // Scroll directly to section content,
  // not to the empty padding above the section.
  const navigateToSection = (event, href) => {
    event.preventDefault();
    setMenuOpen(false);

    const section = document.querySelector(href);

    if (!section) return;

    const heading =
      section.querySelector('.section-head .eyebrow') ||
      section.querySelector('.spotlight-copy .eyebrow') ||
      section.querySelector('.eyebrow') ||
      section.querySelector('h2') ||
      section;

    const navHeight =
      navRef.current?.getBoundingClientRect().height || 78;

    const gap = 20;

    const headingPosition =
      heading.getBoundingClientRect().top + window.scrollY;

    const targetPosition = Math.max(
      0,
      headingPosition - navHeight - gap
    );

    const reduceMotion = window.matchMedia(
      '(prefers-reduced-motion: reduce)'
    ).matches;

    // Update the URL without triggering native anchor scrolling.
    window.history.pushState(null, '', href);

    window.scrollTo({
      top: targetPosition,
      behavior: reduceMotion ? 'instant' : 'smooth'
    });
  };

  const focusSearch = () => {
    setMenuOpen(false);
    searchRef.current?.focus();
  };

  return (
    <header
      ref={navRef}
      className={`nav ${scrolled ? 'is-scrolled' : ''}`}
    >
      <div className="container nav-inner">

        {/* Brand */}
        <a
          className="brand"
          href="#top"
          onClick={(event) => {
            event.preventDefault();
            setMenuOpen(false);

            window.history.pushState(null, '', '#top');

            window.scrollTo({
              top: 0,
              behavior: 'smooth'
            });
          }}
        >
          <span className="brand-mark" aria-hidden="true">
            F
          </span>

          <span className="brand-word">
            Folio<span className="brand-dot">.</span>
          </span>
        </a>

        {/* Desktop Navigation */}
        <nav className="nav-links" aria-label="Main">
          {links.map((link) => (
            <a
              key={link.href}
              href={link.href}
              onClick={(event) =>
                navigateToSection(event, link.href)
              }
            >
              {link.label}
            </a>
          ))}
        </nav>

        {/* Navbar Actions */}
        <div className="nav-actions">

          {/* Search */}
          <label className="nav-search-field">
            <Search size={18} strokeWidth={1.7} />

            <input
              ref={searchRef}
              id="nav-shop-search"
              type="search"
              placeholder="Search titles, authors, moods..."
              value={searchQuery}
              onChange={(event) =>
                onSearchChange(event.target.value)
              }
              aria-label="Search books"
            />

            {searchQuery && (
              <button
                type="button"
                onClick={() => {
                  onSearchChange('');
                  focusSearch();
                }}
                aria-label="Clear search"
              >
                <X size={15} />
              </button>
            )}
          </label>

          {/* 2. Shopping Bag */}
          <button
            type="button"
            className="cart-btn"
            onClick={onOpenCart}
            aria-label={`Open bag, ${count} items`}
          >
            <ShoppingBag size={17} strokeWidth={1.7} />
            <span>Bag</span>
            <span className="cart-count">{count}</span>
          </button>

          {/* 3. Profile */}
          <button
            type="button"
            className="icon-btn profile-icon-btn"
            onClick={onOpenProfile}
            aria-label="Open user profile"
            title="My Profile"
          >
            <UserRound size={19} strokeWidth={1.6} />
          </button>

          {/* Mobile Menu */}
          <button
            type="button"
            className="icon-btn menu-btn"
            onClick={() => setMenuOpen((current) => !current)}
            aria-label={menuOpen ? 'Close menu' : 'Open menu'}
            aria-expanded={menuOpen}
          >
            {menuOpen ? <X size={19} /> : <Menu size={19} />}
          </button>

        </div>
      </div>

      {/* Mobile Navigation */}
      <div
        className={`mobile-menu ${menuOpen ? 'is-open' : ''}`}
        inert={!menuOpen}
        aria-hidden={!menuOpen}
      >
        {links.map((link) => (
          <a
            key={link.href}
            href={link.href}
            onClick={(event) =>
              navigateToSection(event, link.href)
            }
          >
            {link.label}
          </a>
        ))}

        <button
          type="button"
          className="mobile-search"
          onClick={focusSearch}
        >
          <Search size={16} />
          Search the shop
        </button>
      </div>
    </header>
  );
}
