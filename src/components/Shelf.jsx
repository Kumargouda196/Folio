
import { useEffect, useMemo, useRef, useState } from 'react';
import { SlidersHorizontal } from 'lucide-react';

import { books, categories, priceFor } from '../data/books';
import { BookCard } from './BookCard';
import { Reveal } from './Reveal';

const sortLabels = {
  featured: 'Featured',
  'price-asc': 'Price: low to high',
  'price-desc': 'Price: high to low',
  rating: 'Top rated',
};

export function Shelf({
  category,
  setCategory,
  onOpen,
  onAdd,
  searchQuery = '',
  onSearchChange = () => { }
}) {
  const [sort, setSort] = useState('featured');
  const [sortOpen, setSortOpen] = useState(false);

  const sortRef = useRef(null);

  // Close dropdown when clicking outside
  useEffect(() => {
    const handleClickOutside = (event) => {
      if (!sortRef.current?.contains(event.target)) {
        setSortOpen(false);
      }
    };

    document.addEventListener('mousedown', handleClickOutside);

    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, []);

  // Filter and sort books
  const filtered = useMemo(() => {
    const term = searchQuery.trim().toLowerCase();

    const result = books.filter((book) => {
      const matchesCategory =
        category === 'All' || book.category === category;

      const matchesTerm =
        !term ||
        book.title.toLowerCase().includes(term) ||
        book.author.toLowerCase().includes(term) ||
        book.category.toLowerCase().includes(term) ||
        book.tags.some((tag) =>
          tag.toLowerCase().includes(term)
        );

      return matchesCategory && matchesTerm;
    });


    if (sort === 'price-asc') {
      return [...result].sort(
        (a, b) =>
          priceFor(a, 'Paperback') - priceFor(b, 'Paperback')
      );
    }

    if (sort === 'price-desc') {
      return [...result].sort(
        (a, b) =>
          priceFor(b, 'Paperback') - priceFor(a, 'Paperback')
      );
    }


    if (sort === 'rating') {
      return [...result].sort((a, b) => b.rating - a.rating);
    }

    return result;
  }, [category, searchQuery, sort]);

  const reset = () => {
    onSearchChange('');
    setCategory('All');
    setSort('featured');
  };

  return (
    <section className="section shelf" id="shop">
      <div className="container">

        {/* Collection Heading */}
        <Reveal className="section-head">
          <div>
            <span className="eyebrow">The collection</span>

            <h2 className="section-title">
              On the shelf <em className="serif-italic">this week</em>
            </h2>

            <p className="section-sub">
              Twelve titles our booksellers keep pressing into people’s hands.
              Every copy ships in recycled, plastic-free packaging.
            </p>
          </div>
        </Reveal>

        {/* Category Filters and Sort Dropdown */}
        <div className="shelf-filter-row">

          {/* Category Buttons */}
          <div
            className="chips"
            role="tablist"
            aria-label="Filter by category"
          >
            <button
              type="button"
              className={`chip ${category === 'All' ? 'is-active' : ''}`}
              onClick={() => setCategory('All')}
              role="tab"
              aria-selected={category === 'All'}
            >
              All books <span>{books.length}</span>
            </button>

            {categories.map((item) => {
              const total = books.filter(
                (book) => book.category === item
              ).length;

              return (
                <button
                  type="button"
                  key={item}
                  className={`chip ${category === item ? 'is-active' : ''}`}
                  onClick={() => setCategory(item)}
                  role="tab"
                  aria-selected={category === item}
                >
                  {item} <span>{total}</span>
                </button>
              );
            })}
          </div>

          {/* Custom Sort Dropdown */}
          <div className="custom-sort" ref={sortRef}>
            <button
              type="button"
              className={`sort-trigger ${sortOpen ? 'is-open' : ''}`}
              onClick={() => setSortOpen((current) => !current)}
              aria-expanded={sortOpen}
              aria-haspopup="listbox"
            >
              <SlidersHorizontal size={17} />

              <span>{sortLabels[sort]}</span>

              <span className="sort-chevron">⌄</span>
            </button>

            {sortOpen && (
              <div className="sort-dropdown" role="listbox">
                {Object.entries(sortLabels).map(([key, label]) => (
                  <button
                    type="button"
                    key={key}
                    className={`sort-option ${sort === key ? 'active' : ''}`}
                    role="option"
                    aria-selected={sort === key}
                    onClick={() => {
                      setSort(key);
                      setSortOpen(false);
                    }}
                  >
                    <span>{label}</span>

                    {sort === key && (
                      <span className="sort-check">✓</span>
                    )}
                  </button>
                ))}
              </div>
            )}
          </div>

        </div>

        {/* Results Count */}
        <div className="shelf-count">
          Showing {filtered.length}{' '}
          {filtered.length === 1 ? 'title' : 'titles'}

          {category !== 'All' && <> in {category}</>}

          {searchQuery && <> matching "{searchQuery}"</>}
        </div>

        {/* Book Collection */}
        {filtered.length > 0 ? (
          <div className="book-grid">
            {filtered.map((book) => (
              <BookCard
                key={book.id}
                book={book}
                onOpen={onOpen}
                onAdd={onAdd}
              />
            ))}
          </div>
        ) : (
          <div className="empty-shelf">
            <p>No books match that search yet.</p>

            <button
              type="button"
              className="btn btn-ghost"
              onClick={reset}
            >
              Clear filters
            </button>
          </div>
        )}

      </div>
    </section>
  );
}
